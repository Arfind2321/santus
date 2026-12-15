using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using santusApi.Middlewares;
using santusApi.Models;
using santusApi.Service;

namespace santusApi.Controllers
{
    [ApiController]
    [Route("gifting")]
    [ServiceFilter(typeof(TokenAuth))]
    public class GiftingController : ControllerBase
    {
        private readonly GiftingService _giftingService;
        private readonly UserService _userService;
        private readonly ApplicationDbContext _applicationDbContext;
        public GiftingController(GiftingService giftingService, UserService userService, ApplicationDbContext applicationDbContext)
        {
            _giftingService = giftingService;
            _userService = userService;
            _applicationDbContext = applicationDbContext;
        }

        [HttpPost("uploadAvatar")]
        public async Task<IActionResult> UploadAvatar(IFormFile uploadedFile)
        {
            if (uploadedFile != null)
            {
                UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

                if (user == null) return Unauthorized();

                if (uploadedFile.Length > 10485760)
                {
                    return BadRequest("Файл весит больше 10МБ");
                }

                using (var fileStream = new FileStream($"/static/static-img/{user.Id}.png", FileMode.Create))
                {
                    await uploadedFile.CopyToAsync(fileStream);
                }

                return Ok(new
                {
                    ok = true
                });
            }

            return BadRequest();
        }


        [HttpGet("getMe")]
        public async Task<IActionResult> GetMe()
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            return Ok(new
            {
                adminLevel = user.AdminLevel,
                id = user.Id,
                name = $"{user.Name} {user.SurName}",
                wish = user.Wish,
                unwish = user.UnWish
            });
        }

        [HttpPost("setMe")]
        public async Task<IActionResult> SetMe([FromBody]SetMeRequest me)
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            if (!await _userService.SetMe(user, me))
            {
                return BadRequest();
            }

            return Ok(new
            {
                ok = true
            });
        }

        [HttpGet("setStatus")]
        public async Task<IActionResult> SetStatus([FromQuery] GiftStatus status)
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            if (status == GiftStatus.Unknown || status == GiftStatus.Known || status == GiftStatus.Gifted)
            {
                return BadRequest(":p");
            }

            GiftingInfo? info = _giftingService.GetGiftingByGifter(user);

            if (info == null) return NotFound();

            bool ok = await _giftingService.SetStatus(info, status);

            if (!ok)
            {
                return BadRequest();
            }

            return Ok(new
            {
                ok = true
            });
        }

        [HttpPost("setNote")]
        public async Task<IActionResult> SetNote([FromBody] SetNoteRequest request)
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            GiftingInfo? info = _giftingService.GetGiftingByGifter(user);

            if (info == null) return NotFound();

            if (info.Status == GiftStatus.Gifted) return BadRequest();

            bool ok = await _giftingService.SetNote(info, request);

            if (!ok)
            {
                return BadRequest();
            }

            return Ok(new
            {
                ok = true
            });
        }

        [HttpGet("get")]
        public async Task<IActionResult> GetGiftingAsGifter()
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            GiftingInfo? info = _giftingService.GetGiftingByGifter(user);

            if (info == null) return NotFound();

            UserModel? giftingTo = _userService.GetUserById(info.To);

            if (giftingTo == null) return NotFound();

            if (info.Status == GiftStatus.Unknown)
            {
                info.Status = GiftStatus.Known;

                await _applicationDbContext.SaveChangesAsync();
            }

            return Ok(new
            {
                id = giftingTo.Id,
                name = $"{giftingTo.Name} {giftingTo.SurName}",
                wish = giftingTo.Wish, 
                unwish = giftingTo.UnWish,
                note = info.Note,
                annonceNote = info.AnnonceNote,
                status = info.Status,
                uid = info.uId
            });
        }

        [HttpGet("gift")]
        public async Task<IActionResult> GetGiftingAsTarget()
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            GiftingInfo? info = _giftingService.GetGiftingByWanted(user);

            if (info == null) return NotFound();

            return Ok(new
            {
                status = info.Status,
                note = info.Status == GiftStatus.Gifted ? info.Note : null
            });
        }
    }
}

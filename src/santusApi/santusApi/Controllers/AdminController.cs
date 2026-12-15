using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using santusApi.Middlewares;
using santusApi.Models;
using santusApi.Service;
using System.Runtime;

namespace santusApi.Controllers
{
    [ApiController]
    [Route("admin")]
    [ServiceFilter(typeof(TokenAuth))]
    public class AdminController : ControllerBase
    {
        private readonly GiftingService _giftingService;
        private readonly UserService _userService;
        private readonly ApplicationDbContext _applicationDbContext;
        public AdminController(GiftingService giftingService, UserService userService, ApplicationDbContext applicationDbContext)
        {
            _giftingService = giftingService;
            _userService = userService;
            _applicationDbContext = applicationDbContext;
        }

        [HttpGet("getAllUngifted")]
        public async Task<IActionResult> GetAllUngifted()
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            List<GiftingInfo> players = _giftingService.GetGiftings();

            return Ok(new
            {
                players = players.Where(x => x.Status != GiftStatus.Gifted).Select(x => x.To).Select(x => _userService.GetMinimalUserById(x.ToString()))
            });
        }

        [HttpGet("getUIDByGifterId")]
        public async Task<IActionResult> GetUIDByGifterId([FromQuery] string id)
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            if (user.AdminLevel == AdminLevel.None) return BadRequest();

            UserModel? gifter = _userService.GetUserById(id);

            if (gifter == null) return NotFound();

            GiftingInfo? info = _giftingService.GetGiftingByGifter(gifter);

            if (info == null) return NotFound();

            return Ok(new
            {
                uid = info.uId
            });
        }

        [HttpGet("getGifts")]
        public async Task<IActionResult> GetGift()
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            if (user.AdminLevel == AdminLevel.None) return BadRequest();

            List<GiftingInfo> giftingInfos = _giftingService.GetGiftings();

            List<object> giftings = [];

            foreach (var item in giftingInfos)
            {
                UserModel from = _userService.GetUserById(item.From) ?? new();
                UserModel to = _userService.GetUserById(item.To) ?? new();
                giftings.Add(new
                {
                    from = from.GetFullName(),
                    to = to.GetFullName(),
                    status = item.Status,
                    uid = item.uId
                });
            }

            return Ok(giftings);
        }

        [HttpGet("giftByUID")]
        public async Task<IActionResult> GiftByUID([FromQuery]string uid)
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            if (user.AdminLevel == AdminLevel.None) return BadRequest();

            GiftingInfo? info = _giftingService.GetGiftingById(uid);

            if (info == null) return NotFound();

            if (info.Status == GiftStatus.Gifted) return BadRequest();

            bool ok = await _giftingService.Gift(info);

            if (ok)
            {
                return Ok(new { 
                    to = _userService.GetUserById(info.To)!.GetFullName(),
                    note = info.AnnonceNote ? info.Note : null
                });
            }
            else
            {
                return BadRequest();
            }
        }

        [HttpGet("giftByTargetID")]
        public async Task<IActionResult> GiftByTarget([FromQuery] string id)
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            if (user.AdminLevel == AdminLevel.None) return BadRequest();

            UserModel? giftingTo = _userService.GetUserById(id);

            if (giftingTo == null) return NotFound();

            GiftingInfo? info = _giftingService.GetGiftingByWanted(giftingTo);

            if (info == null) return NotFound();

            if (info.Status == GiftStatus.Gifted) return BadRequest();

            bool ok = await _giftingService.Gift(info);

            if (ok)
            {
                return Ok(new
                {
                    to = giftingTo.GetFullName(),
                    note = info.AnnonceNote ? info.Note : null
                });
            }
            else
            {
                return BadRequest();
            }
        }

        [HttpGet("setAdmin")]
        public async Task<IActionResult> SetAdmin([FromQuery] string id, [FromQuery] bool isadmin)
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            if (user.AdminLevel != AdminLevel.Full) return BadRequest();

            UserModel? target = _userService.GetUserById(id);

            if (target == null) return NotFound();

            target.AdminLevel = isadmin ? AdminLevel.Partial : AdminLevel.None;

            await _applicationDbContext.SaveChangesAsync();

            return Ok(new
            {
                ok = true
            });
        }
    }
}

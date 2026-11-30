using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using santusApi.Middlewares;
using santusApi.Models;
using santusApi.Service;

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

        [HttpGet("getGifts")]
        public async Task<IActionResult> GetGift()
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            if (user.Id != 1 && user.Id != 11) return BadRequest();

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
    }
}

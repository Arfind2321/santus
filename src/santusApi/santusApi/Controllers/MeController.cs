using Microsoft.AspNetCore.Mvc;
using santusApi.Middlewares;
using santusApi.Models;
using santusApi.Service;
using santusApi.Services;

namespace santusApi.Controllers
{
    [ApiController]
    [Route("me")]
    public class MeController : ControllerBase
    {
        private readonly SettingsService _settings;
        private readonly UserService _userService;
        public MeController(SettingsService settings, UserService userService)
        {
            _settings = settings;
            _userService = userService;
        }

        [HttpPost("create")]
        public async Task<IActionResult> Auth([FromBody]SetMeRequest me)
        {
            UserModel? you = await _userService.CreateMe(me);

            if (you == null)
            {
                return BadRequest(":(");
            }

            return Ok(new
            {
                token = you.Token
            });
        }
    }
}

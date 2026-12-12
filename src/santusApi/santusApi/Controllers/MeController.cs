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
        private readonly ApplicationDbContext _applicationDbContext;
        public MeController(SettingsService settings, UserService userService, ApplicationDbContext applicationDbContext)
        {
            _settings = settings;
            _userService = userService;
            _applicationDbContext = applicationDbContext;
        }

        [HttpPost("create")]
        public async Task<IActionResult> Auth([FromBody]SetMeRequest me)
        {
            UserModel? you = await _userService.CreateMe(me);

            if (you == null)
            {
                return BadRequest(":(");
            }

            // Делаем первого участника главным администратором
            if (you.Id == 1)
            {
                you.AdminLevel = AdminLevel.Full;
                await _applicationDbContext.SaveChangesAsync();
            }

            return Ok(new
            {
                token = you.Token
            });
        }
    }
}

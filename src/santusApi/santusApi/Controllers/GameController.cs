using Microsoft.AspNetCore.Mvc;
using santusApi.Middlewares;
using santusApi.Models;
using santusApi.Service;
using santusApi.Services;

namespace santusApi.Controllers
{
    [ApiController]
    [Route("game")]
    [ServiceFilter(typeof(TokenAuth))]
    public class GameController : ControllerBase
    {
        private readonly SettingsService _settings;
        private readonly UserService _userService;
        private readonly GiftingService _giftingService;
        public GameController(SettingsService settings, UserService userService, GiftingService giftingService)
        {
            _settings = settings;
            _userService = userService;
            _giftingService = giftingService;
        }

        [HttpGet("get")]
        public async Task<IActionResult> GetGame()
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            GameStatus game = await _settings.LoadDataAsync();

            List<MinimalUserModel> players = _userService.GetMinimalUsers();

            return Ok(new
            {
                started = game.HasStarted,
                players = players
            });
        }

        [HttpGet("start")]
        public async Task<IActionResult> StartGame()
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            if (user.Id != 1) return BadRequest();

            GameStatus game = await _settings.LoadDataAsync();

            if (game.HasStarted) return BadRequest(":|");

            bool ok = await _giftingService.Shuffle();

            if (!ok)
            {
                return BadRequest(":(");
            }

            game.HasStarted = true;

            await _settings.SaveDataAsync(game);

            return Ok(new
            {
                started = ok
            });
        }

        [HttpGet("stop")]
        public async Task<IActionResult> StopGame()
        {
            UserModel? user = _userService.GetUserById(User.FindFirst("id").Value);

            if (user == null) return Unauthorized();

            if (user.Id != 1) return BadRequest();

            GameStatus game = await _settings.LoadDataAsync();

            if (!game.HasStarted) return BadRequest(":|");

            await _giftingService.Clear();

            game.HasStarted = false;

            await _settings.SaveDataAsync(game);

            return Ok(new
            {
                started = false
            });
        }
    }
}

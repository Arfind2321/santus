using santusApi.Models;
using santusApi.Service;
using santusApi.Utils;

namespace santusApi.Service
{
    public class UserService
    {
        private readonly ApplicationDbContext _applicationDbContext;
        private readonly ILogger<UserService> _logger;
        public UserService(ApplicationDbContext applicationDbContext, ILogger<UserService> logger)
        {
            _applicationDbContext = applicationDbContext;
            _logger = logger;
        }

        public async Task<bool> SetMe(UserModel user, SetMeRequest request)
        {
            try
            {
                user.Name = request.Name;
                user.SurName = request.SurName;
                user.Wish = request.Wish;
                user.UnWish = request.UnWish;

                await _applicationDbContext.SaveChangesAsync();

                return true;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex.ToString());
                return false;
            }
        }

        public async Task<UserModel?> CreateMe(SetMeRequest request)
        {
            try
            {
                UserModel user = new()
                {
                    Token = StringUtils.GenString(20),
                    Name = request.Name,
                    SurName = request.SurName,
                    Wish = request.Wish,
                    UnWish = request.UnWish
                };

                _applicationDbContext.Users.Add(user);
                await _applicationDbContext.SaveChangesAsync();

                return user;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex.ToString());
                return null;
            }
        }

        public List<MinimalUserModel> GetMinimalUsers() => _applicationDbContext.Users.Select(x => new MinimalUserModel() { Id = x.Id, Name = x.Name, SurName = x.SurName, AdminLevel = x.AdminLevel }).ToList();
        public MinimalUserModel? GetMinimalUserById(string id) => _applicationDbContext.Users.Where(x => x.Id == int.Parse(id)).Select(x => new MinimalUserModel() { Id = x.Id, Name = x.Name, SurName = x.SurName, AdminLevel = x.AdminLevel }).FirstOrDefault();
        public UserModel? GetUserById(string id) => GetUserById(int.Parse(id));
        public UserModel? GetUserById(int id)
        {
            return _applicationDbContext.Users.FirstOrDefault(x => x.Id == id);
        }
    }
}

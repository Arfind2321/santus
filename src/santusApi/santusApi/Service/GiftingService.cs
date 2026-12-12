using santusApi.Models;

namespace santusApi.Service
{
    public class GiftingService
    {
        private readonly ApplicationDbContext _applicationDbContext;
        private readonly UserService _userService;
        private readonly ILogger<GiftingService> _logger;
        public GiftingService(ApplicationDbContext applicationDbContext, UserService userService, ILogger<GiftingService> logger)
        {
            _applicationDbContext = applicationDbContext;
            _userService = userService;
            _logger = logger;
        }

        public async Task<bool> Shuffle()
        {
            List<MinimalUserModel> users = _userService.GetMinimalUsers();

            if (users == null || users.Count < 2)
            {
                return false;
            }

            MinimalUserModel[] shuffled = new MinimalUserModel[users.Count];
            users.CopyTo(shuffled);

            Random.Shared.Shuffle(shuffled);

            for (int i = 0; i < shuffled.Length; i++)
            {
                var giver = shuffled[i];
                var receiver = shuffled[(i + 1) % shuffled.Length];

                _applicationDbContext.Gifts.Add(new GiftingInfo
                {
                    From = giver.Id,
                    To = receiver.Id
                });
            }

            await _applicationDbContext.SaveChangesAsync();

            return true;
        }

        public async Task<bool> SetStatus(GiftingInfo info, GiftStatus status)
        {
            try
            {
                info.Status = status;

                await _applicationDbContext.SaveChangesAsync();

                return true;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex.ToString());

                return false;
            }
        }

        public async Task<bool> Gift(GiftingInfo info)
        {
            try
            {
                info.Status = GiftStatus.Gifted;

                await _applicationDbContext.SaveChangesAsync();

                return true;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex.ToString());

                return false;
            }
        }

        public async Task<bool> SetNote(GiftingInfo info, SetNoteRequest noteRequest)
        {
            try
            {
                info.Note = noteRequest.Note;
                info.AnnonceNote = noteRequest.AnnonceNote;

                await _applicationDbContext.SaveChangesAsync();

                return true;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex.ToString());

                return false;
            }
        }

        public async Task Clear()
        {
            foreach (var item in _applicationDbContext.Gifts)
            {
                _applicationDbContext.Gifts.Remove(item);
            }

            await _applicationDbContext.SaveChangesAsync();
        }

        public bool IsGiftOwner(UserModel user, GiftingInfo info)
        {
            return user.Id == info.From;
        }

        public GiftingInfo? GetGiftingByGifter(UserModel user)
        {
            return _applicationDbContext.Gifts.FirstOrDefault(x => x.From == user.Id);
        }

        public GiftingInfo? GetGiftingByWanted(UserModel user)
        {
            return _applicationDbContext.Gifts.FirstOrDefault(x => x.To == user.Id);
        }

        public GiftingInfo? GetGiftingById(string uid)
        {
            return _applicationDbContext.Gifts.FirstOrDefault(x => x.uId == uid);
        }

        public GiftingInfo? GetGiftingById(int id)
        {
            return _applicationDbContext.Gifts.FirstOrDefault(x => x.Id == id);
        }

        public List<GiftingInfo> GetGiftings() => _applicationDbContext.Gifts.ToList();
    }
}

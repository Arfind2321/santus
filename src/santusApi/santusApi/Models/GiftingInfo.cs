using santusApi.Utils;

namespace santusApi.Models
{
    public class GiftingInfo
    {
        public int Id { get; set; }
        public string uId { get; set; } = StringUtils.GenStringOnlyInts(6);
        public int From { get; set; }
        public int To { get; set; }
        public bool AnnonceNote { get; set; }
        public string Note { get; set; } = string.Empty;
        public GiftStatus Status { get; set; }
    }

    public enum GiftStatus
    {
        Unknown,
        Known,
        Searching,
        Waiting,
        Ready,
        Gifted
    }
}

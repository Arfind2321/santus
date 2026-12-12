namespace santusApi.Models
{
    public class SetNoteRequest
    {
        public string Note { get; set; } = string.Empty;
        public bool AnnonceNote { get; set; }
    }
}

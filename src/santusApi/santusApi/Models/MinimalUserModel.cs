namespace santusApi.Models
{
    public class MinimalUserModel
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string SurName { get; set; } = string.Empty;
        public AdminLevel AdminLevel { get; set; } = AdminLevel.None;
    }
}

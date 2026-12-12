namespace santusApi.Models
{
    public class UserModel
    {
        public int Id { get; set; }
        public string Token { get; set; } = string.Empty;
        public string Name { get; set; } = "Неизвестный";
        public string SurName { get; set; } = string.Empty;
        public string Wish {  get; set; } = string.Empty;
        public string UnWish { get; set; } = string.Empty;
        public AdminLevel AdminLevel { get; set; } = AdminLevel.None;

        public string GetFullName()
        {
            return $"{Name} {SurName}";
        }
    }
}

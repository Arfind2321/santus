using santusApi.Models;
using System.Text.Json;

namespace santusApi.Services
{
    public class SettingsService
    {
        private readonly string _filePath = "/db/settings.json";

        public async Task SaveDataAsync(GameStatus data)
        {
            var json = JsonSerializer.Serialize(data, new JsonSerializerOptions { WriteIndented = true });
            await File.WriteAllTextAsync(_filePath, json);
        }

        public async Task<GameStatus> LoadDataAsync()
        {
            if (!File.Exists(_filePath)) return new();
            var json = await File.ReadAllTextAsync(_filePath);
            return JsonSerializer.Deserialize<GameStatus>(json)!;
        }
    }
}

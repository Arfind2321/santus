using System.Text;

namespace santusApi.Utils
{
    public static class StringUtils
    {
        public static string GenString(int length) => new(Enumerable.Repeat("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", length).Select(s => s[new Random().Next(s.Length)]).ToArray());
        public static string GenStringOnlyInts(int length) => new(Enumerable.Repeat("0123456789", length).Select(s => s[new Random().Next(s.Length)]).ToArray());
    }
}

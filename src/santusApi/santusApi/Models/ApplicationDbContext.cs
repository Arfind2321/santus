using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace santusApi.Models
{
    public class ApplicationDbContext : DbContext
    {
        public DbSet<UserModel> Users { get; set; }
        public DbSet<GiftingInfo> Gifts { get; set; }

        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
             : base(options)
        {
            Database.EnsureCreated();
        }
    }
}

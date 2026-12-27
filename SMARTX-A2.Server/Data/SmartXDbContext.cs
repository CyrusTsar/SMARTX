using Microsoft.EntityFrameworkCore;
using SMARTX_A2.Server.Models;

namespace SMARTX_A2.Server.Data
{
    public class SmartXDbContext : DbContext
    {
        public SmartXDbContext(DbContextOptions<SmartXDbContext> options)
            : base(options)
        {
        }

        public DbSet<Sensors> Sensors { get; set; }

        public DbSet<Telemetry> Telemetry { get; set; }

        public DbSet<Uploads> Uploads { get; set; }
    }
}
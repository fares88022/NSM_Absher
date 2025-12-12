using Microsoft.EntityFrameworkCore;
using NSM_Absher.Entities;

namespace NSM_Absher.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<PoliceStation> PoliceStations { get; set; }
        public DbSet<Hospital> Hospitals { get; set; }
        public DbSet<PatrolUnit> PatrolUnits { get; set; }
        public DbSet<SOSRequest> SOSRequests { get; set; }
        public DbSet<SafetyAlert> SafetyAlerts { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed Data
            modelBuilder.Entity<User>().HasData(
                new User { Id = 1, FullName = "Admin User", Role = UserRole.Admin, NationalId = "1000000000", Email = "admin@nsm.gov.sa" },
                new User { Id = 2, FullName = "Operator A", Role = UserRole.Operator, NationalId = "1000000001", Email = "op1@nsm.gov.sa" },
                new User { Id = 3, FullName = "Citizen X", Role = UserRole.Citizen, NationalId = "1000000002", Email = "citizen@nsm.gov.sa" }
            );

            // Seed Stations
            modelBuilder.Entity<PoliceStation>().HasData(
                new PoliceStation { Id = 1, NameAr = "مركز شرطة العليا", NameEn = "Olaya Police Station", Latitude = 24.6948, Longitude = 46.6859, Region = "Riyadh" }
            );
            
             modelBuilder.Entity<Hospital>().HasData(
                new Hospital { Id = 1, NameAr = "مستشفى الملك فيصل", NameEn = "King Faisal Hospital", Latitude = 24.6648, Longitude = 46.6759, Region = "Riyadh" }
            );

            modelBuilder.Entity<PatrolUnit>().HasData(
                new PatrolUnit { Id = 1, Code = "P-101", DriverName = "Ahmed", Status = UnitStatus.Available, CurrentLatitude = 24.7000, CurrentLongitude = 46.6800, Region = "Riyadh" }
            );
        }
    }
}

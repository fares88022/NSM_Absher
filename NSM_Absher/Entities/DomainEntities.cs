using System.ComponentModel.DataAnnotations;

namespace NSM_Absher.Entities
{
    public enum UserRole
    {
        Citizen,
        Operator,
        Admin
    }

    public class User
    {
        public int Id { get; set; }
        
        [Required]
        public string FullName { get; set; } = string.Empty;
        
        [Required]
        public string NationalId { get; set; } = string.Empty;
        
        [Phone]
        public string PhoneNumber { get; set; } = string.Empty;
        
        [EmailAddress]
        public string Email { get; set; } = string.Empty;
        
        public UserRole Role { get; set; }
    }

    public class PoliceStation
    {
        public int Id { get; set; }
        
        [Required]
        public string NameAr { get; set; } = string.Empty;
        
        [Required]
        public string NameEn { get; set; } = string.Empty;
        
        public double Latitude { get; set; }
        public double Longitude { get; set; }
        
        public string AddressAr { get; set; } = string.Empty;
        public string AddressEn { get; set; } = string.Empty;
        
        public string Region { get; set; } = string.Empty;
        
        public string Phone { get; set; } = string.Empty;
    }

    public class Hospital
    {
        public int Id { get; set; }
        
        [Required]
        public string NameAr { get; set; } = string.Empty;
        
        [Required]
        public string NameEn { get; set; } = string.Empty;
        
        public double Latitude { get; set; }
        public double Longitude { get; set; }
        
        public string AddressAr { get; set; } = string.Empty;
        public string AddressEn { get; set; } = string.Empty;
        
        public string Region { get; set; } = string.Empty;
        
        public string Phone { get; set; } = string.Empty;
    }

    public enum UnitStatus
    {
        Available,
        Busy,
        Offline
    }

    public class PatrolUnit
    {
        public int Id { get; set; }
        
        [Required]
        public string Code { get; set; } = string.Empty;
        
        public string DriverName { get; set; } = string.Empty;
        
        public double CurrentLatitude { get; set; }
        public double CurrentLongitude { get; set; }
        
        public UnitStatus Status { get; set; } = UnitStatus.Available;
        
        public string Region { get; set; } = string.Empty;
    }

    public enum EmergencyType
    {
        Medical,
        Crime,
        Accident,
        Fire,
        Other
    }

    public enum SOSStatus
    {
        Pending,
        Accepted,
        EnRoute,
        Closed
    }

    public class SOSRequest
    {
        public int Id { get; set; }
        
        public int? UserId { get; set; } // Nullable if anonymous allowed, or required
        public User? User { get; set; }
        
        public double Latitude { get; set; }
        public double Longitude { get; set; }
        
        public EmergencyType Type { get; set; }
        
        public SOSStatus Status { get; set; } = SOSStatus.Pending;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }
        
        public int? AssignedPatrolUnitId { get; set; }
        public PatrolUnit? AssignedPatrolUnit { get; set; }
        
        public string Notes { get; set; } = string.Empty;
    }

    public enum AlertType
    {
        Accident,
        Traffic,
        Hazard,
        Fire,
        Storm
    }

    public enum AlertSeverity
    {
        Low,
        Medium,
        High,
        Critical
    }

    public class SafetyAlert
    {
        public int Id { get; set; }
        
        [Required]
        public string TitleAr { get; set; } = string.Empty;
        
        [Required]
        public string TitleEn { get; set; } = string.Empty;
        
        public string DescriptionAr { get; set; } = string.Empty;
        public string DescriptionEn { get; set; } = string.Empty;
        
        public AlertType Type { get; set; }
        
        public AlertSeverity Severity { get; set; }
        
        public double Latitude { get; set; }
        public double Longitude { get; set; }
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        public bool IsActive { get; set; } = true;
    }
}

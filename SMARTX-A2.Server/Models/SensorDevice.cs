namespace SMARTX_A2.Server.Models
{
    public class SensorDevice
    {
        public string DeviceId { get; set; } = string.Empty;

        public string MacAddress { get; set; } = string.Empty;

        public string Location { get; set; } = string.Empty;

        public string Category { get; set; } = string.Empty;

        public bool IsOnline { get; set; }

        public DateTime LastSeen { get; set; }
    }
}
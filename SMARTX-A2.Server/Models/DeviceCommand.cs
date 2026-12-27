namespace SMARTX_A2.Server.Models
{
    public class DeviceCommand
    {
        public string DeviceId { get; set; } = "";
        public string CommandType { get; set; } = "";
        public string PreviousValue { get; set; } = "";
        public string NewValue { get; set; } = "";

        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    }
}

namespace SMARTX_A2.Server.Models
{
    public class DeviceAlert
    {
        public string DeviceId { get; set; } = "";
        public string AlertType { get; set; } = "";
        public string Message { get; set; } = "";
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;


    }
}

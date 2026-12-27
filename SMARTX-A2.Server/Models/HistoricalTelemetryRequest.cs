namespace SMARTX_A2.Server.Models
{
    public class HistoricalTelemetryRequest
    {
        public int SensorId { get; set; }
        public float Moisture { get; set; }
        public DateTime Timestamp { get; set; }
    }
}
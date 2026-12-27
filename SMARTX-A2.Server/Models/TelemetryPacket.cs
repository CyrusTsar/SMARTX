namespace SMARTX_A2.Server.Models
{
    public class TelemetryPacket<T> : ITelemetryPacket
    {
        public string DeviceId { get; set; } = string.Empty;

        public string MetricName { get; set; } = string.Empty;

        public T Value { get; set; } = default!;

        public DateTime Timestamp { get; set; }

        public object? UntypedValue => Value;
    }
}
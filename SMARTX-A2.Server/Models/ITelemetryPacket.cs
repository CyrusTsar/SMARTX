namespace SMARTX_A2.Server.Models
{
    public interface ITelemetryPacket
    {
        string DeviceId { get; }
        string MetricName { get; }
        object? UntypedValue { get; }
        DateTime Timestamp { get; }
    }
}
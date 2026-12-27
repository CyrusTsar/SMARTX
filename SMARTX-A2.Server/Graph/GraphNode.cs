namespace SMARTX_A2.Server.Graph
{
    public class GraphNode
    {
        public int Id { get; set; }

        public string DeviceName { get; set; } = string.Empty;

        public string DeviceType { get; set; } = "ESP32";

        public bool IsOnline { get; set; } = true;
    }
}
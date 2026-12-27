
namespace SMARTX_A2.Server.AVL_Tree
{
    public class AVLNode
    {
        public DateTime Timestamp { get; set; }
        public float Moisture { get; set; }
        public int SensorId { get; set; }

        public int Height { get; set; }

        public AVLNode? Left { get; set; }
        public AVLNode? Right { get; set; }

        public AVLNode(DateTime timestamp, float moisture, int sensorId)
        {
            Timestamp = timestamp;
            Moisture = moisture;
            SensorId = sensorId;
            Height = 1;
        }

        public AVLNode(DateTime timestamp, float moisture)
        {
            Timestamp = timestamp;
            Moisture = moisture;
        }
    }
}

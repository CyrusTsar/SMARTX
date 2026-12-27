
namespace SMARTX_A2.Server.AVL_Tree
{
    public class AVLTree
    {
        private AVLNode? root;

        private int Compare(
            DateTime timestamp,
            int sensorId,
            AVLNode node)
        {
            int result = timestamp.CompareTo(node.Timestamp);

            if (result == 0)
            {
                result = sensorId.CompareTo(node.SensorId);
            }

            return result;
        }

        private int GetHeight(AVLNode? node)
        {
            if (node == null)
            {
                return 0;
            }

            return node.Height;
        }

        private int GetBalance(AVLNode? node)
        {
            if (node == null)
            {
                return 0;
            }

            return GetHeight(node.Left) - GetHeight(node.Right);
        }

        private AVLNode RotateRight(AVLNode y)
        {
            AVLNode x = y.Left!;
            AVLNode? temp = x.Right;

            x.Right = y;
            y.Left = temp;

            y.Height = 1 + Math.Max(
                GetHeight(y.Left),
                GetHeight(y.Right));

            x.Height = 1 + Math.Max(
                GetHeight(x.Left),
                GetHeight(x.Right));

            return x;
        }

        private AVLNode RotateLeft(AVLNode x)
        {
            AVLNode y = x.Right!;
            AVLNode? temp = y.Left;

            y.Left = x;
            x.Right = temp;

            x.Height = 1 + Math.Max(
                GetHeight(x.Left),
                GetHeight(x.Right));

            y.Height = 1 + Math.Max(
                GetHeight(y.Left),
                GetHeight(y.Right));

            return y;
        }

        public void Insert(
            DateTime timestamp,
            float moisture,
            int sensorId)
        {
            root = InsertNode(
                root, timestamp, moisture, sensorId);
        }

        private AVLNode InsertNode(
            AVLNode? node,
            DateTime timestamp,
            float moisture,
            int sensorId)
        {
            if (node == null)
            {
                return new AVLNode(timestamp, moisture, sensorId);
            }

            int comparison = Compare(timestamp, sensorId, node);

            // Insert into the left subtree
            if (comparison < 0)
            {
                node.Left = InsertNode(
                    node.Left, timestamp, moisture, sensorId);
            }

            // Insert into the right subtree
            else if (comparison > 0)
            {
                node.Right = InsertNode(
                    node.Right, timestamp, moisture, sensorId);
            }

            // Update an existing reading
            else
            {
                node.Moisture = moisture;
                return node;
            }

            // Update height
            node.Height = 1 + Math.Max(
                GetHeight(node.Left),
                GetHeight(node.Right));

            // Calculate balance factor
            int balance = GetBalance(node);

            // Left Left case
            if (balance > 1 &&
                Compare(timestamp, sensorId, node.Left!) < 0)
            {
                return RotateRight(node);
            }

            // Right Right case
            if (balance < -1 &&
                Compare(timestamp, sensorId, node.Right!) > 0)
            {
                return RotateLeft(node);
            }

            // Left Right case
            if (balance > 1 &&
                Compare(timestamp, sensorId, node.Left!) > 0)
            {
                node.Left = RotateLeft(node.Left!);
                return RotateRight(node);
            }

            // Right Left case
            if (balance < -1 &&
                Compare(timestamp, sensorId, node.Right!) < 0)
            {
                node.Right = RotateRight(node.Right!);
                return RotateLeft(node);
            }

            return node;
        }

        public List<AVLNode> SearchRange(
            DateTime startTime,
            DateTime endTime)
        {
            if (startTime > endTime)
            {
                throw new ArgumentException(
                    "Start time cannot be after end time.");
            }

            List<AVLNode> results = new List<AVLNode>();

            SearchRangeNode(root, startTime, endTime, results);

            return results;
        }

        private void SearchRangeNode(
            AVLNode? node,
            DateTime startTime,
            DateTime endTime,
            List<AVLNode> results)
        {
            if (node == null)
            {
                return;
            }

            if (node.Timestamp > startTime)
            {
                SearchRangeNode(
                    node.Left, startTime, endTime, results);
            }

            if (node.Timestamp >= startTime &&
                node.Timestamp <= endTime)
            {
                results.Add(node);
            }

            if (node.Timestamp < endTime)
            {
                SearchRangeNode(
                    node.Right, startTime, endTime, results);
            }
        }
    }
}

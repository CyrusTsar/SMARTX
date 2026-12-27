
using SMARTX_A2.Server.Graph;
using SMARTX_A2.Server.Heaps;

namespace SMARTX_A2.Server.MinimumSpanningTree
{
    public class PrimAlgorithm
    {
        public static List<GraphEdge> CalculateMST(
            List<GraphNode> nodes,
            List<GraphEdge> edges)
        {
            var mst = new List<GraphEdge>();

            if (nodes.Count == 0)
                return mst;

            var visited = new HashSet<int>();

            // Create a Min Heap
            var minHeap = new MinHeap();

            // Start with the first ESP32 device
            visited.Add(nodes[0].Id);

            // Add connections from the starting device
            foreach (var edge in edges)
            {
                if (edge.SourceId == nodes[0].Id ||
                    edge.DestinationId == nodes[0].Id)
                {
                    minHeap.Insert(edge);
                }
            }

            while (visited.Count < nodes.Count && minHeap.Count > 0)
            {
                // Get the lowest energy connection
                var nextEdge = minHeap.ExtractMin();

                if (nextEdge == null)
                    break;

                bool sourceVisited = visited.Contains(nextEdge.SourceId);
                bool destinationVisited = visited.Contains(nextEdge.DestinationId);

                // Skip connections where both devices are already visited
                if (sourceVisited && destinationVisited)
                    continue;

                // Skip connections that do not connect to the visited network
                if (!sourceVisited && !destinationVisited)
                    continue;

                mst.Add(nextEdge);

                // Add the newly connected device
                visited.Add(nextEdge.SourceId);
                visited.Add(nextEdge.DestinationId);

                // Add its available connections to the Min Heap
                foreach (var edge in edges)
                {
                    if ((edge.SourceId == nextEdge.SourceId ||
                         edge.SourceId == nextEdge.DestinationId ||
                         edge.DestinationId == nextEdge.SourceId ||
                         edge.DestinationId == nextEdge.DestinationId) &&
                        (!visited.Contains(edge.SourceId) ||
                         !visited.Contains(edge.DestinationId)))
                    {
                        minHeap.Insert(edge);
                    }
                }
            }

            return mst;
        }
    }
}

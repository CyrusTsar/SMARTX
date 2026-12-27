namespace SMARTX_A2.Server.Graph
{
    public class Graph
    {
        private readonly Dictionary<int, GraphNode> nodes = new();

        private readonly Dictionary<int, List<GraphEdge>> adjacencyList = new();

        // Add an ESP32 device
        public void AddNode(GraphNode node)
        {
            if (nodes.ContainsKey(node.Id))
            {
                throw new ArgumentException("Device already exists.");
            }

            nodes[node.Id] = node;
            adjacencyList[node.Id] = new List<GraphEdge>();
        }

        // Add a wireless connection
        public void AddEdge(int sourceId, int destinationId, double energyCost)
        {
            if (!nodes.ContainsKey(sourceId) || !nodes.ContainsKey(destinationId))
            {
                throw new ArgumentException("Both devices must exist.");
            }

            if (energyCost < 0)
            {
                throw new ArgumentException("Energy cost cannot be negative.");
            }

            var edge = new GraphEdge
            {
                SourceId = sourceId,
                DestinationId = destinationId,
                EnergyCost = energyCost
            };

            // Add connection in both directions
            adjacencyList[sourceId].Add(edge);

            adjacencyList[destinationId].Add(new GraphEdge
            {
                SourceId = destinationId,
                DestinationId = sourceId,
                EnergyCost = energyCost
            });
        }

        // Get all devices
        public List<GraphNode> GetNodes()
        {
            return nodes.Values.ToList();
        }

        // Get all connections
        public List<GraphEdge> GetEdges()
        {
            return adjacencyList.Values
                .SelectMany(edges => edges)
                .Where(edge => edge.SourceId < edge.DestinationId)
                .ToList();
        }

        // Get connected devices
        public List<GraphEdge> GetConnections(int nodeId)
        {
            if (!adjacencyList.ContainsKey(nodeId))
            {
                throw new ArgumentException("Device not found.");
            }

            return adjacencyList[nodeId];
        }

        // Breadth-First Search (BFS)
        public List<GraphNode> BreadthFirstSearch(int startNodeId)
        {
            if (!nodes.ContainsKey(startNodeId))
                throw new ArgumentException("Starting device not found.");

            var visited = new HashSet<int>();
            var traversalOrder = new List<GraphNode>();
            var queue = new Queue<int>();

            visited.Add(startNodeId);
            queue.Enqueue(startNodeId);

            while (queue.Count > 0)
            {
                int currentId = queue.Dequeue();

                traversalOrder.Add(nodes[currentId]);

                foreach (var edge in adjacencyList[currentId]
                             .OrderBy(edge => edge.DestinationId))
                {
                    if (visited.Add(edge.DestinationId))
                    {
                        queue.Enqueue(edge.DestinationId);
                    }
                }
            }

            return traversalOrder;
        }

        // Depth-First Search (DFS)
        public List<GraphNode> DepthFirstSearch(int startNodeId)
        {
            if (!nodes.ContainsKey(startNodeId))
                throw new ArgumentException("Starting device not found.");

            var visited = new HashSet<int>();
            var traversalOrder = new List<GraphNode>();
            var stack = new Stack<int>();

            stack.Push(startNodeId);
            visited.Add(startNodeId);

            while (stack.Count > 0)
            {
                int currentId = stack.Pop();

                traversalOrder.Add(nodes[currentId]);

                foreach (var edge in adjacencyList[currentId]
                             .OrderByDescending(edge => edge.DestinationId))
                {
                    if (visited.Add(edge.DestinationId))
                    {
                        stack.Push(edge.DestinationId);
                    }
                }
            }

            return traversalOrder;
        }
    }
}
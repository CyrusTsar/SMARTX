using Microsoft.AspNetCore.Mvc;
using SMARTX_A2.Server.Graph;
using SMARTX_A2.Server.MinimumSpanningTree;
using System.Linq;

namespace SMARTX_A2.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NetworkController : ControllerBase
    {
        private readonly SMARTX_A2.Server.Graph.Graph _graph;

        public NetworkController(SMARTX_A2.Server.Graph.Graph graph)
        {
            _graph = graph;
        }
        // GET: api/Network/nodes
        [HttpGet("nodes")]
        public IActionResult GetNodes()
        {
            return Ok(_graph.GetNodes());
        }

        // GET: api/Network/edges
        [HttpGet("edges")]
        public IActionResult GetEdges()
        {
            return Ok(_graph.GetEdges());
        }

        // GET: api/Network/bfs/1
        [HttpGet("bfs/{startNodeId}")]
        public IActionResult RunBFS(int startNodeId)
        {
            try
            {
                var visited = _graph.BreadthFirstSearch(startNodeId);

                var visitedIds = visited.Select(node => node.Id).ToHashSet();

                var unreachable = _graph.GetNodes()
                    .Where(node => !visitedIds.Contains(node.Id))
                    .ToList();

                var lostConnections = _graph.GetEdges()
                    .Where(edge =>
                        visitedIds.Contains(edge.SourceId) !=
                        visitedIds.Contains(edge.DestinationId))
                    .ToList();

                return Ok(new
                {
                    algorithm = "BFS",
                    startingDevice = startNodeId,
                    traversalOrder = visited,
                    reachableDevices = visited,
                    unreachableDevices = unreachable,
                    connectionLossPoints = lostConnections
                });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // GET: api/Network/dfs/1
        [HttpGet("dfs/{startNodeId}")]
        public IActionResult RunDFS(int startNodeId)
        {
            try
            {
                var visited = _graph.DepthFirstSearch(startNodeId);

                var visitedIds = visited.Select(node => node.Id).ToHashSet();

                var unreachable = _graph.GetNodes()
                    .Where(node => !visitedIds.Contains(node.Id))
                    .ToList();

                var lostConnections = _graph.GetEdges()
                    .Where(edge =>
                        visitedIds.Contains(edge.SourceId) !=
                        visitedIds.Contains(edge.DestinationId))
                    .ToList();

                return Ok(new
                {
                    algorithm = "DFS",
                    startingDevice = startNodeId,
                    traversalOrder = visited,
                    reachableDevices = visited,
                    unreachableDevices = unreachable,
                    connectionLossPoints = lostConnections
                });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPost("mst")]
        public IActionResult CalculateMST()
        {
            // Get all nodes and edges from the graph
            var nodes = _graph.GetNodes();
            var edges = _graph.GetEdges();

            // Calculate Minimum Spanning Tree
            var mst = PrimAlgorithm.CalculateMST(nodes, edges);

            // Calculate total energy cost
            var totalEnergyCost = mst.Sum(e => e.EnergyCost);

            return Ok(new
            {
                selectedConnections = mst,
                totalEnergyCost = totalEnergyCost,
                connectionCount = mst.Count
            });
        }
    }
}

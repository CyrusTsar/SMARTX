import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Style.css";

function OptimisationDashboard() {
    const navigate = useNavigate();

    const [nodes, setNodes] = useState([]);
    const [edges, setEdges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [startNodeId, setStartNodeId] = useState("");
    const [algorithm, setAlgorithm] = useState("BFS");
    const [traversalResult, setTraversalResult] = useState(null);
    const [traversalLoading, setTraversalLoading] = useState(false);
    const [traversalError, setTraversalError] = useState("");

    const [mstEdges, setMstEdges] = useState([]);
    const [totalEnergyCost, setTotalEnergyCost] = useState(0);
    const [mstLoading, setMstLoading] = useState(false);
    const [mstError, setMstError] = useState("");

    // Load network nodes and edges from the API
    useEffect(() => {
        Promise.all([
            fetch("https://localhost:7245/api/network/nodes"),
            fetch("https://localhost:7245/api/network/edges")
        ])
            .then(async ([nodesResponse, edgesResponse]) => {
                if (!nodesResponse.ok || !edgesResponse.ok) {
                    throw new Error("Failed to load network data.");
                }

                const nodesData = await nodesResponse.json();
                const edgesData = await edgesResponse.json();

                setNodes(nodesData);
                setEdges(edgesData);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Network loading error:", error);
                setError("Unable to load network data. Check that your API is running.");
                setLoading(false);
            });
    }, []);

    // Run BFS or DFS
    const runTraversal = () => {
        if (!startNodeId) {
            setTraversalError("Please select a starting device.");
            return;
        }

        setTraversalLoading(true);
        setTraversalError("");
        setTraversalResult(null);

        fetch(`https://localhost:7245/api/network/${algorithm.toLowerCase()}/${startNodeId}`)
            .then(async (response) => {
                if (!response.ok) {
                    throw new Error("Unable to run graph traversal.");
                }
                return await response.json();
            })
            .then((data) => {
                setTraversalResult(data);
                setTraversalLoading(false);
            })
            .catch((error) => {
                console.error("Traversal error:", error);
                setTraversalError(error.message);
                setTraversalLoading(false);
            });
    };

    const visitedIds = new Set(
        (traversalResult?.reachableDevices || []).map(node => String(node.id))
    );

    const unreachableIds = new Set(
        (traversalResult?.unreachableDevices || []).map(node => String(node.id))
    );

    // Calculate a position for each device
    const getPosition = (index) => {
        const angle = (2 * Math.PI * index) / nodes.length;
        const radius = 125;

        return {
            x: 300 + radius * Math.cos(angle),
            y: 175 + radius * Math.sin(angle)
        };
    };

    const calculateMST = async () => {
        try {
            setMstLoading(true);
            setMstError("");

            const response = await fetch(
                "https://localhost:7245/api/network/mst",
                {
                    method: "POST"
                }
            );

            if (!response.ok) {
                throw new Error("Failed to calculate MST");
            }

            const data = await response.json();

            setMstEdges(data.selectedConnections);
            setTotalEnergyCost(data.totalEnergyCost);

        } catch (error) {
            console.error("MST Error:", error);
            setMstError(error.message);
        } finally {
            setMstLoading(false);
        }
    };

    if (loading) {
        return <p>Loading network topology...</p>;
    }

    if (error) {
        return <p className="network-error">{error}</p>;
    }

    return (
        <div className="telemetry-dashboard">
            <button
                onClick={() => navigate(-1)}
                className="back-button"
            >
                ← Back
            </button>

            <button
                onClick={calculateMST}
                className="minimum-button"

                disabled={mstLoading || nodes.length === 0}
            >
                {mstLoading ? "Calculating..." : "Calculate Minimum Spanning Tree"}
            </button>

            {mstError && <p className="network-error">{mstError}</p>}

            <div className="telemetry-header">
                <h2>Network Topology & Optimisation</h2>
            </div>

            {/* Network Statistics */}
            <div className="network-stats">
                <div className="network-stat-card">
                    <h3>{nodes.length}</h3>
                    <p>Total Devices</p>
                </div>

                <div className="network-stat-card">
                    <h3>{nodes.filter(node => node.isOnline).length}</h3>
                    <p>Online Devices</p>
                </div>

                <div className="network-stat-card">
                    <h3>{edges.length}</h3>
                    <p>Wireless Connections</p>
                </div>
            </div>

            {/* Graph Traversal Controls */}
            <div className="network-card">
                <h3>Graph Traversal (BFS / DFS)</h3>

                <div className="traversal-controls">
                    <div>
                        <label>Starting Device</label>
                        <select
                            value={startNodeId}
                            onChange={(e) => setStartNodeId(e.target.value)}
                        >
                            <option value="">Select a device</option>
                            {nodes.map((node) => (
                                <option key={node.id} value={node.id}>
                                    {node.deviceName} (ID: {node.id})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>Traversal Algorithm</label>
                        <select
                            value={algorithm}
                            onChange={(e) => setAlgorithm(e.target.value)}
                        >
                            <option value="BFS">Breadth-First Search (BFS)</option>
                            <option value="DFS">Depth-First Search (DFS)</option>
                        </select>
                    </div>

                    <button
                        onClick={runTraversal}
                        disabled={!nodes.length || !startNodeId || traversalLoading}
                    >
                        {traversalLoading ? "Running..." : `Run ${algorithm}`}
                    </button>
                </div>

                {traversalError && (
                    <p className="network-error">{traversalError}</p>
                )}
            </div>

            {/* Graph Traversal Results */}
            {traversalResult && (
                <div className="network-card">
                    <h3>{traversalResult.algorithm} Results</h3>
                    <p>Starting Device: ESP32 {traversalResult.startingDevice}</p>

                    <h4>Traversal Order</h4>
                    <div className="traversal-order">
                        {traversalResult.traversalOrder.map((node, index) => (
                            <span key={node.id}>
                                {index + 1}. {node.deviceName}
                            </span>
                        ))}
                    </div>

                    <div className="network-stats">
                        <div className="network-stat-card">
                            <h3>{traversalResult.reachableDevices.length}</h3>
                            <p>Reachable Devices</p>
                        </div>
                        <div className="network-stat-card">
                            <h3>{traversalResult.unreachableDevices.length}</h3>
                            <p>Unreachable Devices</p>
                        </div>
                        <div className="network-stat-card">
                            <h3>{traversalResult.connectionLossPoints.length}</h3>
                            <p>Connection Loss Points</p>
                        </div>
                    </div>

                    <h4>Reachable Devices</h4>
                    {traversalResult.reachableDevices.length > 0 ? (
                        traversalResult.reachableDevices.map((node) => (
                            <p key={node.id}>
                                🟢 {node.deviceName} - Online status: {node.isOnline ? "Online" : "Offline"}
                            </p>
                        ))
                    ) : (
                        <p>No reachable devices found.</p>
                    )}

                    <h4>Unreachable Devices</h4>
                    {traversalResult.unreachableDevices.length > 0 ? (
                        traversalResult.unreachableDevices.map((node) => (
                            <p key={node.id}>
                                🔴 {node.deviceName} - Online status: {node.isOnline ? "Online" : "Offline"}
                            </p>
                        ))
                    ) : (
                        <p>All devices are reachable from the selected starting device.</p>
                    )}

                    <h4>Connection Loss Points</h4>
                    {traversalResult.connectionLossPoints.length > 0 ? (
                        traversalResult.connectionLossPoints.map((edge, index) => (
                            <p key={index}>
                                ⚠️ ESP32 {edge.sourceId} → ESP32 {edge.destinationId}
                            </p>
                        ))
                    ) : (
                        <p>No connections between reachable and unreachable devices were found.</p>
                    )}
                </div>
            )}

            {/* Network Topology */}
            <div className="network-card">
                <h3>Network Topology</h3>

                {nodes.length === 0 ? (
                    <p>No devices have been added to the network yet.</p>
                ) : (
                    <svg viewBox="0 0 600 350" className="network-graph">
                        {/* Connections */}
                        {edges.map((edge, index) => {
                            const sourceIndex = nodes.findIndex(node => node.id === edge.sourceId);
                            const destinationIndex = nodes.findIndex(node => node.id === edge.destinationId);

                            if (sourceIndex === -1 || destinationIndex === -1) {
                                return null;
                            }

                            const source = getPosition(sourceIndex);
                            const destination = getPosition(destinationIndex);

                            return (
                                <g key={index}>
                                    <line
                                        x1={source.x}
                                        y1={source.y}
                                        x2={destination.x}
                                        y2={destination.y}
                                        className={
                                            mstEdges.some(mst =>
                                                (String(mst.sourceId) === String(edge.sourceId) &&
                                                    String(mst.destinationId) === String(edge.destinationId)) ||
                                                (String(mst.sourceId) === String(edge.destinationId) &&
                                                    String(mst.destinationId) === String(edge.sourceId))
                                            )
                                                ? "network-edge network-edge-mst"
                                                : traversalResult
                                                    ? visitedIds.has(String(edge.sourceId)) &&
                                                        visitedIds.has(String(edge.destinationId))
                                                        ? "network-edge network-edge-reachable"
                                                        : "network-edge"
                                                    : "network-edge"
                                        }
                                    />
                                    <text
                                        x={(source.x + destination.x) / 2}
                                        y={(source.y + destination.y) / 2 - 8}
                                        className="edge-label"
                                    >
                                        {edge.energyCost}
                                    </text>
                                </g>
                            );
                        })}

                        {/* ESP32 Devices */}
                        {nodes.map((node, index) => {
                            const position = getPosition(index);

                            return (
                                <g key={node.id}>
                                    <circle
                                        cx={position.x}
                                        cy={position.y}
                                        r="25"
                                        className={`${node.isOnline ? "device-online" : "device-offline"} ${visitedIds.has(String(node.id))
                                                ? "device-reachable"
                                                : unreachableIds.has(String(node.id))
                                                    ? "device-unreachable"
                                                    : ""
                                            }`}
                                    />
                                    <text
                                        x={position.x}
                                        y={position.y + 4}
                                        className="device-number"
                                    >
                                        {node.id}
                                    </text>
                                    <text
                                        x={position.x}
                                        y={position.y + 43}
                                        className="device-label"
                                    >
                                        {node.deviceName}
                                    </text>
                                </g>
                            );
                        })}
                    </svg>
                )}

                <div className="network-legend">
                    <span>🟢 Online Device</span>
                    <span>🔴 Offline Device</span>
                    <span>— Wireless Connection</span>
                </div>
            </div>

            {/* Selected Energy-Efficient Connections list */}
            {mstEdges.length > 0 && (
                <div className="network-card">
                    <h3>Selected Energy-Efficient Connections</h3>
                    {mstEdges.map((edge, index) => (
                        <p key={index}>
                            🟢 ESP32 {edge.sourceId} → ESP32 {edge.destinationId} | Energy Cost: {edge.energyCost}
                        </p>
                    ))}
                </div>
            )}

            {/* Network Connections Table */}
            <div className="network-card">
                <h3>Wireless Connections</h3>
                <table className="network-table">
                    <thead>
                        <tr>
                            <th>Source Device</th>
                            <th>Destination Device</th>
                            <th>Energy Cost</th>
                        </tr>
                    </thead>
                    <tbody>
                        {edges.map((edge, index) => (
                            <tr key={index}>
                                <td>ESP32 {edge.sourceId}</td>
                                <td>ESP32 {edge.destinationId}</td>
                                <td>{edge.energyCost}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mst-results">
                <h2>Minimum Spanning Tree Results</h2>
                <p>Selected Connections: {mstEdges.length}</p>
                <p>Total Energy Cost: {totalEnergyCost}</p>
            </div>
        </div>
    );
}

export default OptimisationDashboard;
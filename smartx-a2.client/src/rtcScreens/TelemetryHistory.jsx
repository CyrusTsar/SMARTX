
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Style.css";

function TelemetryHistory() {
    const navigate = useNavigate();

    const [history, setHistory] = useState([]);
    const [commands, setCommands] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadHistory() {
            try {
                const [historyResponse, commandResponse] =
                    await Promise.all([
                        fetch("https://localhost:7245/api/history"),
                        fetch("https://localhost:7245/api/commands/history")
                    ]);

                if (!historyResponse.ok || !commandResponse.ok) {
                    throw new Error("Failed to load history.");
                }

                const historyData = await historyResponse.json();
                const commandData = await commandResponse.json();

                setHistory(historyData);
                setCommands(commandData);
            } catch (error) {
                console.error("History loading error:", error);
                setError(
                    "Unable to load history. Check your API and endpoints."
                );
            } finally {
                setLoading(false);
            }
        }

        loadHistory();
    }, []);

    const matchesSearch = (item) =>
        [
            item.deviceId,
            item.metricName,
            item.commandType,
            item.newValue,
            item.location
        ].some((value) =>
            String(value ?? "")
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );

    const filteredHistory = history.filter(matchesSearch);
    const filteredCommands = commands.filter(matchesSearch);

    if (loading) {
        return <p>Loading history...</p>;
    }

    return (
        <div className="telemetry-dashboard">
            <button
                onClick={() => navigate(-1)}
                className="back-button"
            >
                ← Back
            </button>

            <div className="telemetry-header">
                <h1>Command and Telemetry History</h1>
            </div>

            {error && <p className="error-message">{error}</p>}

            
            <input
                type="text"
                placeholder="Search by device, metric or command..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <br></br>
            <br></br>

            <div className="telemetry-header">
                <h2>Telemetry History</h2>
           </div>

            {filteredHistory.length === 0 ? (
                <p>No telemetry history found.</p>
            ) : (
                <div className="history-list">
                    {filteredHistory.map((item, index) => (
                        <div
                            className="device-card"
                            key={`${item.deviceId}-${item.timestamp}-${index}`}
                        >
                            <h3>{item.deviceId}</h3>
                            <p>Metric: {item.metricName}</p>
                            <p>
                                Value: {String(item.untypedValue ?? "N/A")}
                            </p>
                            <p>
                                Time: {item.timestamp
                                    ? new Date(item.timestamp).toLocaleString()
                                    : "N/A"}
                            </p>
                        </div>
                    ))}
                </div>
            )}

            <div className="telemetry-header">
                <h2>Command History</h2>
            </div>

            {filteredCommands.length === 0 ? (
                <p>No command history found.</p>
            ) : (
                <div className="history-list">
                    {filteredCommands.map((item, index) => (
                        <div
                            className="device-card"
                            key={`${item.deviceId}-${index}`}
                        >
                            <h3>{item.deviceId}</h3>
                            <p>Command: {item.commandType}</p>
                            <p>Value: {item.newValue}</p>
                            {item.timestamp && (
                                <p>
                                    Time: {new Date(
                                        item.timestamp
                                    ).toLocaleString()}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default TelemetryHistory;

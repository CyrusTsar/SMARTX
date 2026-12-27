
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Style.css";

function HistoricalLogs() {
    const navigate = useNavigate();

    const [sensorId, setSensorId] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const [logs, setLogs] = useState([]);
    const [error, setError] = useState("");

    const searchLogs = async () => {
        if (!sensorId || !startTime || !endTime) {
            setError("Please complete all fields.");
            return;
        }

        if (new Date(startTime) > new Date(endTime)) {
            setError("Start time cannot be after end time.");
            return;
        }

        try {
            setError("");

            const response = await fetch(
                `https://localhost:7245/api/Telemetry/historical-logs?sensorId=${sensorId}&startTime=${encodeURIComponent(startTime)}&endTime=${encodeURIComponent(endTime)}`
            );

            if (!response.ok) {
                throw new Error("Failed to retrieve historical logs.");
            }

            const data = await response.json();
            setLogs(data);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="telemetry-dashboard">

            <button
                onClick={() => navigate(-1)}
                className="back-button"
            >
                ← Back
            </button>

            <div className="telemetry-header">
                <h1>Historical Telemetry Logs</h1>
            </div>

            <div className="historical-search-card">

                <h2>Filter Historical Data</h2>

                <div className="historical-filters">

                    <div className="historical-input">
                        <label>Sensor ID</label>
                        <input
                            type="number"
                            value={sensorId}
                            onChange={(e) => setSensorId(e.target.value)}
                            placeholder="Enter sensor ID"
                        />
                    </div>

                    <div className="historical-input">
                        <label>Start Date and Time</label>
                        <input
                            type="datetime-local"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                        />
                    </div>

                    <div className="historical-input">
                        <label>End Date and Time</label>
                        <input
                            type="datetime-local"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                        />
                    </div>

                </div>

                <button
                    className="historical-search-button"
                    onClick={searchLogs}
                >
                    Search Logs
                </button>

            </div>

            {error && (
                <p className="historical-error">{error}</p>
            )}

            <div className="historical-table-card">

                <h2>Historical Readings</h2>

                <div className="historical-table-container">
                    <table className="historical-table">
                        <thead>
                            <tr>
                                <th>Timestamp</th>
                                <th>Soil Moisture</th>
                            </tr>
                        </thead>

                        <tbody>
                            {logs.map((log, index) => (
                                <tr key={index}>
                                    <td>
                                        {new Date(log.timestamp).toLocaleString()}
                                    </td>
                                    <td>{log.moisture}%</td>
                                </tr>
                            ))}

                            {logs.length === 0 && (
                                <tr>
                                    <td colSpan="2">
                                        No historical logs found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>

        </div>
    );
}

export default HistoricalLogs;

import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import "../Style.css";

function TelemetryDashboard() {
    const navigate = useNavigate();
    const [telemetry, setTelemetry] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://localhost:5260/api/telemetry")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to load telemetry data");
                }
                return response.json();
            })
            .then((data) => {
                console.log("Telemetry data:", data);
                setTelemetry(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Telemetry error:", error);
                setError("Unable to load telemetry data.");
                setLoading(false);
            });
    }, []);

    // Summary information
    const totalDevices = telemetry.length;

    const onlineDevices = telemetry.filter((item) => {
        if (!item.timestamp) return false;
        const lastUpdate = new Date(item.timestamp);
        const now = new Date();
        // Consider a device online if data was received within the last 5 minutes
        return now - lastUpdate <= 5 * 60 * 1000;
    }).length;

    const offlineDevices = totalDevices - onlineDevices;

    // Traffic-light status
    const healthyDevices = telemetry.filter(
        (item) => item.temperature <= 30 && item.humidity <= 75
    ).length;

    const warningDevices = telemetry.filter(
        (item) =>
            (item.temperature > 30 && item.temperature <= 35) ||
            (item.humidity > 75 && item.humidity <= 85)
    ).length;

    const criticalDevices = telemetry.filter(
        (item) => item.temperature > 35 || item.humidity > 85
    ).length;

    return (
        <div className="telemetry-dashboard">
            {/* Main Header */}
            <div className="telemetry-header">
                <div>
                    <h1>Telemetry Dashboard</h1>
                    <p>Sensor Data Ingestion & Real-Time Telemetry</p>
                </div>
                <div className="live-status">
                    <span className="live-dot"></span>
                    LIVE
                </div>
            </div>

            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="back-button"
            >
                ← Back
            </button>

            {/* Summary Cards */}
            <div className="summary-cards">
                <div className="summary-card">
                    <div className="summary-icon">📡</div>
                    <div>
                        <h3>{totalDevices}</h3>
                        <p>Total Devices</p>
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-icon">🟢</div>
                    <div>
                        <h3>{healthyDevices}</h3>
                        <p>Healthy</p>
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-icon">🟡</div>
                    <div>
                        <h3>{warningDevices}</h3>
                        <p>Warning</p>
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-icon">🔴</div>
                    <div>
                        <h3>{criticalDevices}</h3>
                        <p>Critical</p>
                    </div>
                </div>
            </div>

            {/* Loading */}
            {loading && (
                <div className="dashboard-message">Loading telemetry data...</div>
            )}

            {/* Error */}
            {error && <div className="dashboard-error">{error}</div>}

            {/* Main Dashboard Body */}
            {!loading && !error && (
                <>
                    <div className="telemetry-header">
                        <h2>Sensor Overview</h2>
                        <span className="sensor-count">
                            {telemetry.length} sensors detected
                        </span>
                    </div>

                    {/* Side-by-Side Container */}
                    <div className="sensor-overview-layout">
                        {/* Left Column: ESP32 Sensor Cards */}
                        <div className="telemetry-grid">
                            {telemetry.map((item) => {
                                let sensorStatus;
                                if (item.temperature > 35 || item.humidity > 85) {
                                    sensorStatus = "critical";
                                } else if (item.temperature > 30 || item.humidity > 75) {
                                    sensorStatus = "warning";
                                } else {
                                    sensorStatus = "healthy";
                                }

                                return (
                                    <div
                                        className={`telemetry-card ${sensorStatus === "warning" || sensorStatus === "critical"
                                                ? "alert-card"
                                                : ""
                                            }`}
                                        key={item.id}
                                    >
                                        <div className="telemetry-card-header">
                                            <div>
                                                <h3>{item.deviceId}</h3>
                                                <span className="device-label">ESP32 Sensor</span>
                                            </div>
                                            <span className={`status ${sensorStatus}`}>
                                                {sensorStatus.toUpperCase()}
                                            </span>
                                        </div>

                                        <div className="sensor-values">
                                            <div className="sensor-value">
                                                <span className="sensor-icon">🌡️</span>
                                                <div>
                                                    <p>Temperature</p>
                                                    <strong>{item.temperature}°C</strong>
                                                </div>
                                            </div>

                                            <div className="sensor-value">
                                                <span className="sensor-icon">💧</span>
                                                <div>
                                                    <p>Humidity</p>
                                                    <strong>{item.humidity}%</strong>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="telemetry-time">
                                            Last update:{" "}
                                            {item.timestamp
                                                ? new Date(item.timestamp).toLocaleString()
                                                : "Unknown"}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Right Column: Connection Status Table / Panel */}
                        <div className="sensor-status-overview">
                            <div className="connection-status-header">
                                <h2>Connection Status</h2>
                            </div>

                            <div className="connection-status online">
                                <div className="connection-icon">🟢</div>
                                <div>
                                    <h3>{onlineDevices}</h3>
                                    <p>Online</p>
                                    <span>Receiving data</span>
                                </div>
                            </div>

                            <div className="connection-status disconnected">
                                <div className="connection-icon">🔴</div>
                                <div>
                                    <h3>{offlineDevices}</h3>
                                    <p>Disconnected</p>
                                    <span>No data for 5+ minutes</span>
                                </div>
                            </div>
          
                        </div>
                      
                    </div>


                    {/* Bottom Table: Recent Telemetry */}
                    <div className="telemetry-table-container">
                        <div className="section-heading">
                            <h2>Recent Telemetry</h2>
                        </div>

                        {telemetry.length === 0 ? (
                            <p className="no-data">No telemetry data available.</p>
                        ) : (
                            <table className="telemetry-table">
                                <thead>
                                    <tr>
                                        <th>Device</th>
                                        <th>Temperature</th>
                                        <th>Humidity</th>
                                        <th>Status</th>
                                        <th>Timestamp</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {telemetry.map((item) => {
                                        let sensorStatus;
                                        if (item.temperature > 35 || item.humidity > 85) {
                                            sensorStatus = "critical";
                                        } else if (item.temperature > 30 || item.humidity > 75) {
                                            sensorStatus = "warning";
                                        } else {
                                            sensorStatus = "healthy";
                                        }

                                        return (
                                            <tr key={item.id}>
                                                <td>
                                                    <strong>{item.deviceId}</strong>
                                                </td>
                                                <td>{item.temperature}°C</td>
                                                <td>{item.humidity}%</td>
                                                <td>
                                                    <span className={`status ${sensorStatus}`}>
                                                        {sensorStatus.toUpperCase()}
                                                    </span>
                                                </td>
                                                <td>
                                                    {item.timestamp
                                                        ? new Date(item.timestamp).toLocaleString()
                                                        : "Unknown"}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default TelemetryDashboard;
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Style.css";

function CommandStreamDashboard() {
    const navigate = useNavigate();

    const [devices, setDevices] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [alertFilter, setAlertFilter] = useState("All");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [commandMessage, setCommandMessage] = useState("");

    // Load devices from the API
    useEffect(() => {
        fetch("https://localhost:7245/api/devices")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to load devices");
                }
                return response.json();
            })
            .then((data) => {
                setDevices(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Device loading error:", error);
                setError("Unable to load devices. Check that your API is running.");
                setLoading(false);
            });
    }, []);

    // Search and filter devices
    const filteredDevices = devices.filter((device) => {
        const search = searchTerm.toLowerCase();

        const matchesSearch =
            (device.deviceId || "").toLowerCase().includes(search) ||
            (device.macAddress || "").toLowerCase().includes(search) ||
            (device.location || "").toLowerCase().includes(search);

        const matchesCategory =
            categoryFilter === "All" ||
            device.category === categoryFilter;

        const hasAlert = device.hasActiveAlert === true;

        const matchesAlert =
            alertFilter === "All" ||
            (alertFilter === "Active" && hasAlert) ||
            (alertFilter === "Normal" && !hasAlert);

        return matchesSearch && matchesCategory && matchesAlert;
    });

    // Sends a manual override command
    const sendCommand = async (deviceId, commandType, newValue) => {
        setCommandMessage("");

        try {
            const response = await fetch(
                "https://localhost:7245/api/commands",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        deviceId,
                        commandType,
                        newValue
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    typeof data === "string"
                        ? data
                        : "Command failed"
                );
            }

            setCommandMessage(
                `${commandType} on ${deviceId} is now ${data.state}.`
            );
        } catch (error) {
            console.error("Command error:", error);
            setCommandMessage(error.message);
        }
    };

    const undoCommand = async () => {
        try {
            const response = await fetch(
                "https://localhost:7245/api/commands/undo",
                { method: "POST" }
            );

            if (!response.ok) {
                throw new Error(await response.text());
            }

            alert("Last command undone successfully.");
        } catch (error) {
            console.error("Undo error:", error);
            alert(error.message);
        }
    };


    if (loading) {
        return <p className="loading">Loading devices...</p>;
    }


    return (
        <div className="telemetry-dashboard">

            <button
                onClick={undoCommand}
                className="undo-button"
            >
                Undo Last Command
            </button>

            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="back-button"
            >
                ← Back
            </button>

            {/* Heading */}
            <div className="telemetry-header">
                <h1>Command Stream Dashboard</h1>
            </div>

            {error && <p className="error-message">{error}</p>}

            {commandMessage && (
                <p className="command-message">{commandMessage}</p>
            )}

            <div className="command-filters">
                <input
                    type="text"
                    placeholder="Search by device, MAC address or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    <option value="Environmental">Environmental</option>
                    <option value="Power Consumption">Power Consumption</option>
                    <option value="Actuator">Actuator</option>
                </select>

                <select
                    value={alertFilter}
                    onChange={(e) => setAlertFilter(e.target.value)}
                >
                    <option value="All">All Devices</option>
                    <option value="Active">Active Alerts</option>
                    <option value="Normal">No Active Alerts</option>
                </select>
            </div>

            <div className="telemetry-header">
                <h2>Registered Devices</h2>
           </div>

            <div className="device-grid">
                {filteredDevices.map((device) => (
                    <div
                        className="device-card"
                        key={device.deviceId}
                    >
                        <h3>{device.deviceId}</h3>

                        <p>MAC: {device.macAddress || "N/A"}</p>
                        <p>Location: {device.location || "Unknown"}</p>
                        <p>Category: {device.category || "Unknown"}</p>

                        <p>
                            Status: {device.isOnline ? "Online" : "Offline"}
                        </p>

                        <p>
                            Alert: {device.hasActiveAlert
                                ? "Active"
                                : "None"}
                        </p>

                        <div className="device-actions">
                            <button
                                onClick={() =>
                                    sendCommand(
                                        device.deviceId,
                                        "Pump",
                                        "On"
                                    )
                                }
                            >
                                Pump ON
                            </button>

                            <button
                                onClick={() =>
                                    sendCommand(
                                        device.deviceId,
                                        "Pump",
                                        "Off"
                                    )
                                }
                            >
                                Pump OFF
                            </button>

                            <button
                                onClick={() =>
                                    sendCommand(
                                        device.deviceId,
                                        "Relay",
                                        "Toggle"
                                    )
                                }
                            >
                                Toggle Relay
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {filteredDevices.length === 0 && !error && (
                <div className="error-device">
                    <p>No matching devices found.</p>
               </div>
            )}
        </div>
    );
}

export default CommandStreamDashboard;

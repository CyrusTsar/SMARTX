import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import "../Style.css";

function SensorRegistration() {
    const navigate = useNavigate();
    const [deviceId, setDeviceId] = useState("");
    const [location, setLocation] = useState("");
    const [category, setCategory] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append("deviceId", deviceId);
        formData.append("location", location);
        formData.append("category", category);

        try {
            const response = await fetch(
                "http://localhost:5260/api/addsensor",
                {
                    method: "POST",
                    body: formData
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                console.error("Server error:", errorText);

                throw new Error(
                    `Registration failed.Server returned ${ response.status } `
                );
            }

            const data = await response.json();

            console.log("Sensor registered:", data);

            setMessage("Sensor registered successfully!");

            setTimeout(() => {
                window.location.href = "/sensors";
            }, 1000);

        } catch (error) {
            console.error("REGISTRATION ERROR:", error);
            setMessage(
                "Unable to register sensor: " + error.message
            );
        }
    };

    return (
        <div className="telemetry-dashboard">

            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="back-button"
            >
                ← Back
            </button>

            {/* Heading */}
            <div className="telemetry-header">
                <h2>Register Sensor </h2>
                <p></p>
            </div>


        <div className="upload-container">

           

            <form className="upload-form" onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Device ID</label>

                        <select
                            value={deviceId}
                            onChange={(e) => setDeviceId(e.target.value)}
                            required
                        >
                            <option value="">
                                Select Device
                            </option>

                            <option value="ESP32-001">
                                ESP32-001
                            </option>

                            <option value="ESP32-002">
                                ESP32-002
                            </option>

                            <option value="ESP32-003">
                                ESP32-003
                            </option>

                            <option value="ESP32-004">
                                ESP32-004
                            </option>
                        </select>
                    </div>

                <div className="form-group">
                    <label>Deployment Location</label>

                    <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                    >
                        <option value="">Select Location</option>
                        <option value="Room">Room</option>
                        <option value="Zone">Zone</option>
                        <option value="Node">Node</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Sensor Category</label>

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Environmental">
                            Environmental
                        </option>
                        <option value="Power Consumption">
                            Power Consumption
                        </option>
                        <option value="Actuator">
                            Actuator
                        </option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="upload-button"
                >
                    Register Sensor
                </button>

                {message && <p>{message}</p>}

            </form>

            </div>
        </div>
    );
}

export default SensorRegistration;

/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import "../Style.css";

function SensorList() {
    const navigate = useNavigate();
    const [sensors, setSensors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://localhost:5260/api/sensor")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to load sensor data");
                }

                return response.json();
            })
            .then(data => {
                console.log("Sensor data:", data);
                setSensors(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Sensor error:", error);
                setError("Unable to load sensor data.");
                setLoading(false);
            });
    }, []);

    const deleteSensor = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:5086/api/sensor/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete sensor");
            }

            setSensors(
                sensors.filter(sensor => sensor.id !== id)
            );

        } catch (error) {
            console.error(error);
            alert("Unable to delete sensor.");
        }
    };

    return (
        <div className="telemetry-dashboard">

            {/* Heading */}
            <div className="telemetry-header">
                <h2>Registered Sensors</h2>
                <p></p>
            </div>


        <div className="telemetry-table-container">

            {/* Heading */}
            <div className="section-heading">


                    {/* Back Button */}
                    <button
                        onClick={() => navigate(-1)}
                        className="back-button"
                    >
                        ← Back
                    </button>

                {/* Add button */}
                <button
                    className="upload-button"
                    onClick={() => window.location.href = "/add"}
                >
                    + Add
                </button>
            </div>

            {sensors.length === 0 ? (
                <p className="no-data">
                    No sensors available.
                </p>
            ) : (
                <table className="telemetry-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Device</th>
                            <th>Location</th>
                            <th>Category</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {sensors.map(item => (
                            <tr key={item.id}>

                                <td>
                                    {item.id}
                                </td>

                                <td>
                                    <strong>
                                        {item.deviceId}
                                    </strong>
                                </td>

                                <td>
                                    {item.location}
                                </td>

                                <td>
                                    {item.category}
                                </td>

                                <td>
                                    <button
                                        className="delete-button"
                                        onClick={() => {
                                            if (window.confirm("Delete this sensor?")) {
                                                deleteSensor(item.id);
                                            }
                                        }}
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            </div>
        </div>
    );
}

export default SensorList;
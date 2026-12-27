import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import "../Style.css";


function FileUpload() {
    const navigate = useNavigate();
    const [deviceId, setDeviceId] = useState("");
    const [photo, setPhoto] = useState(null);
    const [configFile, setConfigFile] = useState(null);
    const [logFile, setLogFile] = useState(null);

    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append("deviceId", deviceId);

        if (photo) {
            formData.append("photo", photo);
        }

        if (configFile) {
            formData.append("configFile", configFile);
        }

        if (logFile) {
            formData.append("logFile", logFile);
        }

        console.log("Device ID:", deviceId);
        console.log("FormData deviceId:", formData.get("deviceId"));

        try {
            const response = await fetch(
                "http://localhost:5086/api/upload",
                {
                    method: "POST",
                    body: formData
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                console.error("Server error:", errorText);

                throw new Error(
                    `Upload failed.Server returned ${ response.status } `
                );
            }

            const data = await response.json();

            console.log("Uploaded:", data);

            setMessage("Files uploaded successfully!");

            setTimeout(() => {
                window.location.href = "/attachments";
            }, 1000);

        } catch (error) {
            console.error("UPLOAD ERROR:", error);
            setMessage("Unable to upload files: " + error.message);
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
                <h2>Upload Sensor Attachments</h2>
                <p></p>
            </div>

        <div className="upload-container">

            <form
                className="upload-form"
                onSubmit={handleSubmit}
            >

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
                    <label>Deployment Photo</label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                            setPhoto(e.target.files[0])
                        }
                    />
                </div>

                <div className="form-group">
                    <label>Configuration File</label>

                    <input
                        type="file"
                        onChange={(e) =>
                            setConfigFile(e.target.files[0])
                        }
                    />
                </div>

                <div className="form-group">
                    <label>Hardware Log File</label>

                    <input
                        type="file"
                        onChange={(e) =>
                            setLogFile(e.target.files[0])
                        }
                    />
                </div>

                <button
                    type="submit"
                    className="upload-button"
                >
                    Upload Attachments
                </button>

                {message && (
                    <p>{message}</p>
                )}

            </form>

            </div>
        </div>
);
    }


export default FileUpload;
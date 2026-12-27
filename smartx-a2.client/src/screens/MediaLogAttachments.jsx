/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import "../Style.css";

function MediaLogAttachments() {
    const navigate = useNavigate();
    const [attachments, setAttachments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://localhost:5260/api/attachment")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to load Attachments data");
                }

                return response.json();
            })
            .then(data => {
                console.log("Attachment data:", data);
                setAttachments(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Attachment error:", error);
                setError("Unable to load attachment data.");
                setLoading(false);
            });
    }, []);

    const deleteAttachment = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:5086/api/attachment/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete attachment");
            }

            setAttachments(
                attachments.filter(attachment => attachment.id !== id)
            );

        } catch (error) {
            console.error(error);
            alert("Unable to delete attachment.");
        }
    };


    return (
        <div className="telemetry-dashboard">

            {/* Heading */}
            <div className="telemetry-header">
                    <h2>Media and Log Attachments</h2>
                    <p></p>
            </div>

            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="back-button"
            >
                ← Back
            </button>

        <div className="telemetry-table-container">
                
            
            <div className="section-heading">
                   

                {/* Upload button */}
                <button
                    className="upload-button"
                    onClick={() => window.location.href = "/upload"}
                >
                    + Upload
                </button>
            </div>

            {attachments.length === 0 ? (
                <p className="no-data">
                    No attachments available.
                </p>
            ) : (
                <table className="telemetry-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Device</th>
                            <th>Photo</th>
                            <th>Config File</th>
                            <th>Log File</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {attachments.map(item => (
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
                                    {item.photo ? (
                                        <button className="file-button">
                                            View
                                        </button>
                                    ) : (
                                        "No file"
                                    )}
                                </td>

                                <td>
                                    {item.configFile ? (
                                        <button className="file-button">
                                            View
                                        </button>
                                    ) : (
                                        "No file"
                                    )}
                                </td>

                                <td>
                                    {item.logFile ? (
                                        <button className="file-button">
                                            View
                                        </button>
                                    ) : (
                                        "No file"
                                    )}
                                </td>

                                <td>
                                    <button
                                        className="delete-button"
                                        onClick={() => {
                                            if (window.confirm("Delete this attachment?")) {
                                                deleteAttachment(item.id);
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

export default MediaLogAttachments;
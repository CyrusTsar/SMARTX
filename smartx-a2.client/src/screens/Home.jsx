// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import MediaLogAttachments from "./MediaLogAttachments";
// import TelemetryDashboard from "./TelemetryDashboard";
// import SensorList from "./SensorList";
import { useNavigate } from 'react-router-dom';
import '../Home.css';

function HomePage() {
    const navigate = useNavigate();
    return (
        <section id="center">
            <div className="landing-bg">
                <div className="landing-page">
                    <div className="landing-content">

                        {/* Back Button */}
                        <button
                            onClick={() => navigate(-1)}
                            className="back-button"
                        >
                            ← Back
                        </button>

                        <div className="navigation-cards">

                            {/* Attachments */}
                            <div
                                className="nav-card active"
                                onClick={() => window.location.href = '/attachments'}
                            >
                                <div className="card-icon">🖼️</div>

                                <div className="card-content">
                                    <h2>Attachments and Logs</h2>
                                    <p></p>
                                </div>

                                <span className="card-action">GO →</span>
                            </div>

                            {/* Telemetry Dashboard */}
                            <div
                                className="nav-card active"
                                onClick={() => window.location.href = '/telemetry'}
                            >
                                <div className="card-icon">📡</div>

                                <div className="card-content">
                                    <h2>Telemetry Dashboard</h2>
                                    <p></p>
                                </div>

                                <span className="card-action">GO →</span>
                            </div>

                            {/* Sensors */}
                            <div
                                className="nav-card active"
                                onClick={() => window.location.href = '/sensors'}
                            >
                                <div className="card-icon">📟</div>

                                <div className="card-content">
                                    <h2>Sensors</h2>
                                    <p></p>
                                </div>

                                <span className="card-action">GO →</span>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}


export default HomePage;
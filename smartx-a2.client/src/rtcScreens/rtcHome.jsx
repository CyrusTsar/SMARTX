import { useNavigate } from 'react-router-dom';

import '../Home.css';

function RtcHome() {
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

                            {/* Command Stream Dashboard */}
                            <div
                                className="nav-card active"
                                onClick={() => window.location.href = '/commands'}
                            >
                                <div className="card-icon">🖥️</div>

                                <div className="card-content">
                                    <h2>Command Stream Dashboard</h2>
                                    <p></p>
                                </div>

                                <span className="card-action">GO →</span>
                            </div>

                            {/* Command & Telemetry History */}
                            <div
                                className="nav-card active"
                                onClick={() => window.location.href = '/history'}
                            >
                                <div className="card-icon">📴</div>

                                <div className="card-content">
                                    <h2>Command & Telemetry History</h2>
                                    <p></p>
                                </div>

                                <span className="card-action">GO →</span>
                            </div>

                            {/* Suggested Actions & Insights */}
                            <div
                                className="nav-card active"
                                onClick={() => window.location.href = '/suggestions'}
                            >
                                <div className="card-icon">🔌</div>

                                <div className="card-content">
                                    <h2>Suggested Actions & Insights</h2>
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


export default RtcHome;
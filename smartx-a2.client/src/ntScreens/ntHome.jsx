import { useNavigate } from 'react-router-dom';

import '../Home.css';

function NtHome() {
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

                            {/* Historical Logs */}
                            <div
                                className="nav-card active"
                                onClick={() => window.location.href = '/historical-logs'}
                            >
                                <div className="card-icon">🪵</div>

                                <div className="card-content">
                                    <h2>Historical Logs</h2>
                                    <p></p>
                                </div>

                                <span className="card-action">GO →</span>
                            </div>

                            {/* Network Topology & Optimisation Dashboard  */}
                            <div
                                className="nav-card active"
                                onClick={() => window.location.href = '/optimisation'}
                            >
                                <div className="card-icon">🔄</div>

                                <div className="card-content">
                                    <h2>Network Topology & Optimisation Dashboard </h2>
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


export default NtHome;
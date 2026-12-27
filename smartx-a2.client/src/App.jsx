// Source - https://stackoverflow.com/q/44796786
// Posted by bier hier, modified by community. See post 'Timeline' for change history
// Retrieved 2026-09-10, License - CC BY-SA 4.0

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './screens/Home';
import MediaLogAttachments from './screens/MediaLogAttachments';
import TelemetryDashboard from './screens/TelemetryDashboard';
import SensorList from './screens/SensorList';
import FileUpload from './screens/FileUpload';
import SensorRegistration from "./screens/SensorRegistration";

import RtcHome from "./rtcScreens/rtcHome";
import CommandStreamDashboard from "./rtcScreens/CommandStreamDashboard";
import TelemetryHistory from './rtcScreens/TelemetryHistory';
import Suggestions from './rtcScreens/Suggestions';

import NtHome from "./ntScreens/ntHome";
import HistoricalLogs from "./ntScreens/HistoricalLogs";
import OptimisationDashboard from "./ntScreens/OptimisationDashboard";

import './Home.css';


function AppLanding() {
    return (
        <section id="center">
            <div className="landing-bg">
                <div className="landing-page">
                    <div className="landing-content">

                        <div className="navigation-cards">

                            {/* Active Card */}
                            <div
                                className="nav-card active"
                                onClick={() => window.location.href = '/home'}>

                                <div className="card-icon">📡</div>

                                <div className="card-content">
                                    <h2>Sensor Data Ingestion & Telemetry</h2>
                                    <p>View incoming sensor data and real-time telemetry.</p>
                                </div>

                                <span className="card-action">OPEN →</span>
                            </div>


                            {/* Active Card */}
                            <div className="nav-card active"
                                onClick={() => window.location.href = '/rtchome'}>

                                <div className="card-icon">⚡</div>

                                <div className="card-content">
                                    <h2>Real-Time Command Stream & History</h2>
                                    <p>Command monitoring and historical command data.</p>
                                </div>

                                <span className="card-action">OPEN →</span>
                            </div>



                            {/* Active Card */}
                            <div className="nav-card active"
                                onClick={() => window.location.href = '/nthome'}>
                                <div className="card-icon">🌐</div>

                                <div className="card-content">
                                    <h2>Network Topology & Mesh Routing</h2>
                                    <p>View network topology and mesh routing information.</p>
                                </div>

                                <span className="card-action">OPEN →</span>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<AppLanding />} />
                <Route path="/home" element={<Home />} />
                <Route path="/telemetry" element={<TelemetryDashboard />} />
                <Route path="/sensors" element={<SensorList />} />
                <Route path="/attachments" element={<MediaLogAttachments />} />
                <Route path="/upload" element={<FileUpload />} />
                <Route path="/add" element={<SensorRegistration />} />

                {/* RTC-A2 */}
                <Route path="/rtchome" element={<RtcHome />} />
                <Route path="/commands" element={<CommandStreamDashboard />} />
                <Route path="/history" element={<TelemetryHistory />} />
                <Route path="/suggestions" element={<Suggestions />} />


                {/* NT-POE */}
                <Route path="/nthome" element={<NtHome />} />
                <Route path="/historical-logs" element={<HistoricalLogs />} />
                <Route path="/optimisation" element={<OptimisationDashboard />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;

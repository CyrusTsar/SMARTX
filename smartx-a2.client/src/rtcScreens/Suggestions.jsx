import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Style.css";

function Suggestions() {
    const navigate = useNavigate();

    const [suggestions, setSuggestions] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [severityFilter, setSeverityFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadSuggestions = () => {
        setLoading(true);
        setError("");

        fetch("https://localhost:7245/api/suggestions")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to load suggestions.");
                }
                return response.json();
            })
           .then((data) => {
               const results = data.map((item) => ({
                   id: `${item.deviceId}-${item.metricName}-${item.timestamp}`,
                   deviceId: item.deviceId,
                   metric: item.metricName,
                   value: Number(item.value ?? item.untypedValue),
                   timestamp: item.timestamp,
                   severity: item.severity,
                   insight: item.insight,
                   action: item.suggestedAction
               }));

               setSuggestions(results.reverse());
               setLoading(false);
           })
            .catch((err) => {
                console.error(err);
                setError("Unable to load insights. Check that your API is running and telemetry history contains readings.");
                setLoading(false);
            });
    };

    useEffect(() => {
     
        const timer = setTimeout(loadSuggestions, 0);
        return () => clearTimeout(timer);
    }, []);

    const filteredSuggestions = suggestions.filter((item) => {
        const matchesSearch =
            `${item.deviceId} ${item.metric} ${item.insight} ${item.action}`
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

        const matchesSeverity =
            severityFilter === "All" ||
            item.severity === severityFilter;

        return matchesSearch && matchesSeverity;
    });

    return (
        <div className="telemetry-dashboard">
            <button
                onClick={() => navigate(-1)}
                className="back-button"
            >
                ← Back
            </button>

            <div className="telemetry-header">
                <h1>Suggested Actions &amp; Insights</h1>
            </div>

            <div className="suggestion-controls">
                <input
                    type="text"
                    placeholder="Search device or insight..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                    value={severityFilter}
                    onChange={(e) => setSeverityFilter(e.target.value)}
                >
                    <option value="All">All Severities</option>
                    <option value="Critical">Critical</option>
                    <option value="Warning">Warning</option>
                    <option value="Normal">Normal</option>
                </select>

                <button onClick={loadSuggestions}>
                    Refresh
                </button>
            </div>

            {loading && <p>Loading suggestions...</p>}
            {error && <p className="error-message">{error}</p>}

            {!loading && !error && (
                <>
                    <div className="suggestion-summary">
                        <div className="suggestion-card">
                            <h3>💡Total Insights</h3>
                            <p>{suggestions.length}</p>
                        </div>

                        <div className="suggestion-card critical">
                            <h3>🚨Critical</h3>
                            <p>{suggestions.filter(
                                (item) => item.severity === "Critical"
                            ).length}</p>
                        </div>

                        <div className="suggestion-card warning">
                            <h3>⚠️Warnings</h3>
                            <p>{suggestions.filter(
                                (item) => item.severity === "Warning"
                            ).length}</p>
                        </div>
                    </div>

                    <div className="suggestion-list">
                        {filteredSuggestions.length === 0 ? (
                            <p>No suggestions match your filters.</p>
                        ) : (
                            filteredSuggestions.map((item) => (
                                <div
                                    className={`suggestion-card ${item.severity.toLowerCase()}`}
                                    key={item.id}
                                >
                                    <h3>{item.insight}</h3>

                                    <p><strong>Device:</strong> {item.deviceId}</p>
                                    <p><strong>Metric:</strong> {item.metric}</p>
                                    <p>
                                        <strong>Reading:</strong>{" "}
                                        {Number.isFinite(item.value)
                                            ? item.value
                                            : "Unavailable"}
                                    </p>
                                    <p><strong>Severity:</strong> {item.severity}</p>
                                    <p><strong>Suggested action:</strong> {item.action}</p>
                                    <small>
                                        {new Date(item.timestamp).toLocaleString()}
                                    </small>
                                </div>
                            ))
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default Suggestions;

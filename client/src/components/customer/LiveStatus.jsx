const formatTime = (timestamp) => {
  if (!timestamp) return "Waiting for update...";
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

const formatCoord = (value) => {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "—";
  }
  return Number(value).toFixed(6);
};

const LiveStatus = ({ location, lastUpdated, connected }) => {
  return (
    <section className="card live-status-card">
      <div className="live-status-header">
        <h3 className="card-title" style={{ margin: 0 }}>
          Live Rider Telemetry
        </h3>
        <span
          className={`connection-pill ${
            connected ? "connection-pill--online" : "connection-pill--offline"
          }`}
        >
          <span className="connection-dot" />
          {connected ? "Live" : "Disconnected"}
        </span>
      </div>

      <div className="telemetry-grid">
        <div className="telemetry-item">
          <span className="meta-label">Latitude</span>
          <span className="telemetry-value">
            {formatCoord(location?.latitude)}
          </span>
        </div>
        <div className="telemetry-item">
          <span className="meta-label">Longitude</span>
          <span className="telemetry-value">
            {formatCoord(location?.longitude)}
          </span>
        </div>
        <div className="telemetry-item">
          <span className="meta-label">Last Updated</span>
          <span className="telemetry-value">{formatTime(lastUpdated)}</span>
        </div>
      </div>
    </section>
  );
};

export default LiveStatus;

// ✅ Step 4.2: Display-only component
// Receives state as props, no own state
import "./Display.css";

const Display = ({ message, count, history }) => {
  return (
    <div className="display-card">
      <h3>📊 State Display</h3>

      <div className="display-item">
        <span className="display-label">Current Message:</span>
        <span className="display-value">{message || "(empty)"}</span>
      </div>

      <div className="display-item">
        <span className="display-label">Count:</span>
        <span className="display-value count-value">{count}</span>
      </div>

      <div className="display-history">
        <span className="display-label">History:</span>
        {history.length === 0 ? (
          <p className="empty-history">No actions yet.</p>
        ) : (
          <ul className="history-list">
            {history.map((item, index) => (
              <li key={index} className="history-item">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Display;

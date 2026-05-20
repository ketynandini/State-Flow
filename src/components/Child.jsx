// ✅ Step 3: Child to Parent Communication
// ✅ Step 3.1: Receives callback function from Parent
// ✅ Step 3.2: Triggers callback on user actions
import { useState } from "react";
import "./Child.css";

const Child = ({
  count, // ✅ Step 2.2: Receives state as props
  message, // ✅ Step 2.2: Receives state as props
  onIncrement, // ✅ Step 3.1: Callback to update parent state
  onDecrement, // ✅ Step 3.1: Callback to update parent state
  onReset, // ✅ Step 3.1: Callback to reset parent state
  onMessageChange, // ✅ Step 3.1: Callback to update message
}) => {
  const [inputValue, setInputValue] = useState("");

  // ✅ Step 3.2: Event handler — triggers parent callback
  const handleMessageSubmit = () => {
    if (!inputValue.trim()) return;
    console.log("[Child] Sending message to Parent:", inputValue);
    onMessageChange(inputValue);
    setInputValue("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleMessageSubmit();
  };

  return (
    <div className="child-card">
      <h3>🧒 Child Component</h3>
      <p className="child-subtitle">
        Controls parent state via callback functions
      </p>

      {/* Display received props */}
      <div className="props-display">
        <p>📨 Received from Parent:</p>
        <code>count = {count}</code>
        <code>message = "{message || "empty"}"</code>
      </div>

      {/* Counter Controls */}
      <div className="counter-section">
        <p className="section-label">Counter Controls:</p>
        <div className="counter-controls">
          <button
            className="btn btn-minus"
            onClick={() => {
              console.log("[Child] Decrement clicked");
              onDecrement();
            }}
          >
            ➖ Decrease
          </button>

          <span className="count-display">{count}</span>

          <button
            className="btn btn-plus"
            onClick={() => {
              console.log("[Child] Increment clicked");
              onIncrement();
            }}
          >
            ➕ Increase
          </button>
        </div>

        <button
          className="btn btn-reset"
          onClick={() => {
            console.log("[Child] Reset clicked");
            onReset();
          }}
        >
          🔄 Reset Counter
        </button>
      </div>

      {/* Message Input */}
      <div className="message-section">
        <p className="section-label">Send Message to Parent:</p>
        <div className="message-input-group">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="message-input"
          />
          <button className="btn btn-send" onClick={handleMessageSubmit}>
            Send ↑
          </button>
        </div>
      </div>
    </div>
  );
};

export default Child;

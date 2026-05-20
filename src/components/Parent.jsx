// ✅ Step 2: Parent holds all state
// ✅ Step 2.1: Create state with useState
// ✅ Step 2.2: Pass state as props to children
// ✅ Step 3.1: Pass callback functions to Child
// ✅ Step 4.1: Share state across multiple children
import { useState } from "react";
import Child from "./Child";
import Display from "./Display";
import "./Parent.css";

const Parent = () => {
  // ✅ Step 2.1: All state lives in Parent
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState([]);

  // Helper to add to history log
  const addHistory = (action) => {
    const timestamp = new Date().toLocaleTimeString();
    setHistory((prev) => [`[${timestamp}] ${action}`, ...prev].slice(0, 10));
  };

  // ✅ Step 3.1: Callback functions passed to Child
  const handleIncrement = () => {
    console.log("[Parent] handleIncrement called, count:", count + 1);
    setCount((prev) => prev + 1);
    addHistory(`Count incremented → ${count + 1}`);
  };

  const handleDecrement = () => {
    console.log("[Parent] handleDecrement called, count:", count - 1);
    setCount((prev) => prev - 1);
    addHistory(`Count decremented → ${count - 1}`);
  };

  const handleReset = () => {
    console.log("[Parent] handleReset called");
    setCount(0);
    addHistory("Counter reset → 0");
  };

  const handleMessageChange = (newMessage) => {
    console.log("[Parent] handleMessageChange called:", newMessage);
    setMessage(newMessage);
    addHistory(`Message updated → "${newMessage}"`);
  };

  const handleClearAll = () => {
    setCount(0);
    setMessage("");
    setHistory([]);
    console.log("[Parent] All state cleared");
  };

  return (
    <div className="parent-card">
      <h2>👨 Parent Component</h2>
      <p className="parent-subtitle">Owns all state — passes down via props</p>

      {/* Parent State Display */}
      <div className="state-box">
        <p className="state-title">📦 Parent State:</p>
        <div className="state-items">
          <div className="state-item">
            <span>count:</span>
            <code>{count}</code>
          </div>
          <div className="state-item">
            <span>message:</span>
            <code>"{message || "empty"}"</code>
          </div>
          <div className="state-item">
            <span>history length:</span>
            <code>{history.length}</code>
          </div>
        </div>
        <button className="clear-btn" onClick={handleClearAll}>
          🗑️ Clear All State
        </button>
      </div>

      {/* ✅ Step 2.2 & 3.1: Pass state + callbacks to Child */}
      <Child
        count={count}
        message={message}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onReset={handleReset}
        onMessageChange={handleMessageChange}
      />

      {/* ✅ Step 4.1 & 4.2: Share same state to Display */}
      <Display count={count} message={message} history={history} />
    </div>
  );
};

export default Parent;

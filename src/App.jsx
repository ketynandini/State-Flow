import Parent from "./components/Parent";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>⚛️ React State Flow Demo</h1>
        <p>Parent → Child → Parent Communication</p>
      </header>

      {/* Step 5.2: Prop Drilling Awareness */}
      <div className="info-banner">
        <strong>📌 State Flow Pattern:</strong>
        Parent owns state → passes to Child (props) → Child updates Parent
        (callbacks) → Display reflects changes automatically
      </div>

      <main className="app-main">
        <Parent />
      </main>
    </div>
  );
}

export default App;

import React, { useState } from "react";
import ErrorBoundary from "./ErrorBoundary.jsx";
import Counter from "./Counter.jsx";

export default function App() {
  const [count, setCount] = useState(0);

  const resetAll = () => {
    setCount(0);
  };

  return (
    <div className="app">
      <header>
        <h1>Error Boundary — Counter</h1>
        <p className="subtitle">
          This counter will intentionally throw when it reaches <strong>5</strong>.
        </p>
      </header>

      <main>
        <ErrorBoundary onReset={resetAll} fallbackTitle="Uh oh — counter crashed">
          <Counter count={count} setCount={setCount} />
        </ErrorBoundary>
      </main>

      <footer>
        <small>
          Tip: click <strong>Increment</strong> to increase the counter. When it
          reaches 5 the Error Boundary will catch the error and show a fallback UI.
        </small>
      </footer>
    </div>
  );
}

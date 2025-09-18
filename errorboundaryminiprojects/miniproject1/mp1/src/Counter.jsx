import React from "react";

export default function Counter({ count, setCount }) {
  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => Math.max(0, c - 1));
  const reset = () => setCount(0);

  if (count === 5) {
    throw new Error("Count reached 5 — intentional crash for Error Boundary demo");
  }

  return (
    <section className="counter-card" aria-live="polite">
      <div className="count-display">
        <span className="count-number">{count}</span>
      </div>

      <div className="controls">
        <button className="btn" onClick={decrement}>
          −
        </button>
        <button className="btn primary" onClick={increment}>
          +
        </button>
        <button className="btn" onClick={reset}>
          Reset
        </button>
      </div>

      <p className="hint">
        When the counter reaches <strong>5</strong>, this component will throw an
        error to demonstrate an Error Boundary.
      </p>
    </section>
  );
}

import React, { useState, useCallback, useMemo } from 'react';
import CounterButton from './CounterButton.jsx';

/**
 * App demonstrates:
 * - a numeric counter
 * - Increment button memoized via React.memo
 * - increment handler wrapped in useCallback so reference stays stable
 * - another prop passed to the memoized button (label) can change independently
 *
 * The console logs show when CounterButton re-renders.
 */
export default function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1); // amount to increment
  const [label, setLabel] = useState('Increment');

  // Stable increment callback — changes only when `step` changes
  const handleIncrement = useCallback(() => {
    setCount((c) => c + Number(step));
  }, [step]);

  // A stable reset callback (no dependencies) — will never change identity
  const handleReset = useCallback(() => setCount(0), []);

  // Derived memoized value just to show useMemo usage (not required)
  const isEven = useMemo(() => count % 2 === 0, [count]);

  return (
    <div className="app">
      <header>
        <h1>Counter with Memoized Button</h1>
        <p className="subtitle">Increment button is memoized with <code>React.memo</code> and <code>useCallback</code>.</p>
      </header>

      <main className="card">
        <div className="display" aria-live="polite">
          <div className="count">{count}</div>
          <div className="meta">Count is <strong>{isEven ? 'even' : 'odd'}</strong></div>
        </div>

        <div className="controls">
          {/* CounterButton receives only stable props: onClick and ariaLabel (both memo-friendly) */}
          <CounterButton onClick={handleIncrement} ariaLabel="Increment counter" label={label} />

          {/* Another button that is also memoized but uses an inline handler for demo of re-renders */}
          <CounterButton onClick={handleReset} ariaLabel="Reset counter" label="Reset" />

          {/* Controls that change props or state */}
          <label className="small">
            Step
            <input
              type="number"
              min="1"
              value={step}
              onChange={(e) => setStep(e.target.value)}
            />
          </label>

          <label className="small">
            Button label
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
          </label>
        </div>

        <div className="notes">
          <p>
            Open the console to see when the memoized <code>CounterButton</code> re-renders. It will only re-render when its props change.
          </p>
        </div>
      </main>

      <footer>
        <small>Tip: Changing <strong>Step</strong> will update the increment callback identity (it depends on step). Changing <strong>Button label</strong> updates the label prop and may cause re-render.</small>
      </footer>
    </div>
  );
}

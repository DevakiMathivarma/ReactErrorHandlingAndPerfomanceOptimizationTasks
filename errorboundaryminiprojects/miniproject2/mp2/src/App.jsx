import React, { useState } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import UserList from './UserList.jsx';

/**
 * App: hosts ErrorBoundary and UserList. Provides a reset handler that clears app-level state.
 */
export default function App() {
  // toggle between working and failing API for quick demo (optional)
  const [useBrokenApi, setUseBrokenApi] = useState(false);
  const [boundaryKey, setBoundaryKey] = useState(0); // changing key resets boundary

  const handleResetBoundary = () => {
    // bump key to remount the ErrorBoundary and its children
    setBoundaryKey((k) => k + 1);
  };

  return (
    <div className="app">
      <header>
        <h1>API Fetch — Error Boundary Demo</h1>
        <p className="subtitle">
          Fetches user data and shows a custom error message if the request fails.
        </p>
      </header>

      <main>
        <div className="controls-top">
          <label className="toggle">
            <input
              type="checkbox"
              checked={useBrokenApi}
              onChange={(e) => setUseBrokenApi(e.target.checked)}
            />
            <span>Simulate API failure</span>
          </label>
          <button className="btn" onClick={handleResetBoundary}>
            Reset App
          </button>
        </div>

        {/* ErrorBoundary wraps the UserList so any thrown errors show the fallback */}
        <ErrorBoundary
          key={boundaryKey}
          onReset={handleResetBoundary}
          fallbackTitle="Unable to load users"
        >
          <UserList simulateFailure={useBrokenApi} />
        </ErrorBoundary>
      </main>

      <footer>
        <small>API: jsonplaceholder.typicode.com/users (toggle to simulate failure)</small>
      </footer>
    </div>
  );
}

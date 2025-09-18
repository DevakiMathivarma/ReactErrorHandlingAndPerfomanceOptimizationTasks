import React, { useEffect, useState, useCallback } from 'react';
import { getUsers } from './api.js';

/**
 * UserList:
 *  - fetches users and displays them
 *  - handles loading and fetch errors
 *  - on fetch error, it throws an Error so the ErrorBoundary will catch it
 */
export default function UserList({ simulateFailure = false }) {
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const [attempt, setAttempt] = useState(0); // increment to re-run effect

  const fetchData = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const data = await getUsers(simulateFailure);
      // validate expected shape
      if (!Array.isArray(data)) {
        throw new Error('Invalid data format received from API');
      }
      setUsers(data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setFetchError(err);
    }
  }, [simulateFailure]);

  useEffect(() => {
    fetchData();
  }, [fetchData, attempt]);

  // If a fetch error happened, throw it so ErrorBoundary displays fallback UI.
  if (fetchError) {
    // optionally add context to error message
    throw new Error(`Fetch failed: ${fetchError.message}`);
  }

  if (loading || !users) {
    return (
      <div className="card loading" role="status" aria-live="polite">
        <div className="loader" aria-hidden="true" />
        <p>Loading users…</p>
      </div>
    );
  }

  return (
    <section className="card">
      <div className="card-header">
        <h2>Users</h2>
        <div className="card-actions">
          <button
            className="btn"
            onClick={() => {
              setUsers(null);
              setAttempt((a) => a + 1); // re-fetch
            }}
          >
            Refresh
          </button>
        </div>
      </div>

      <ul className="user-list" aria-live="polite">
        {users.map((u) => (
          <li key={u.id} className="user-item">
            <div className="user-main">
              <div className="user-name">{u.name}</div>
              <div className="user-username">@{u.username}</div>
            </div>
            <div className="user-meta">
              <div className="user-email">{u.email}</div>
              <div className="user-city">{u.address?.city}</div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

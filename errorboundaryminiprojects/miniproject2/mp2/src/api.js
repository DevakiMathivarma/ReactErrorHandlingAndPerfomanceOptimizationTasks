/**
 * Simple API client that wraps fetch and throws on non-OK status.
 * Exposes getUsers(simulateFailure) - if simulateFailure is true, returns a rejected promise.
 */

export async function getUsers(simulateFailure = false, timeout = 10000) {
  // for simulation purposes, if simulateFailure is true we'll call a bad URL
  const url = simulateFailure
    ? 'https://jsonplaceholder.typicode.com/INVALID_ENDPOINT' // will 404
    : 'https://jsonplaceholder.typicode.com/users';

  // timeout wrapper:
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(id);
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`API error: ${res.status} ${res.statusText} ${text ? '- ' + text : ''}`);
    }
    const data = await res.json();
    return data;
  } catch (err) {
    // normalize abort to a nicer message
    if (err.name === 'AbortError') {
      throw new Error('Request timed out');
    }
    throw err;
  }
}

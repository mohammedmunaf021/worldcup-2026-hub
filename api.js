// Centralizes the backend base URL so it's one place to change at deploy time.
// Set VITE_API_URL in a .env file (or your hosting provider's env vars) to point
// this at your deployed backend. Falls back to localhost for local dev.

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

// A stable per-browser ID so predictions/scores can be matched back to "you"
// without requiring an account. Lives in localStorage.
export function getDeviceId() {
  const KEY = "wc26-device-id";
  let id = localStorage.getItem(KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(KEY, id);
  }
  return id;
}

export const api = {
  getFixtures: () => request("/api/fixtures"),
  getLive: () => request("/api/live"),

  getPredictions: (deviceId) => request(`/api/predictions/${deviceId}`),
  savePredictions: (deviceId, name, picks) =>
    request("/api/predictions", {
      method: "POST",
      body: JSON.stringify({ deviceId, name, picks }),
    }),

  getLeaderboard: () => request("/api/leaderboard"),

  getShootoutBest: (deviceId) => request(`/api/shootout/${deviceId}`),
  submitShootoutScore: (deviceId, name, score) =>
    request("/api/shootout", {
      method: "POST",
      body: JSON.stringify({ deviceId, name, score }),
    }),
};

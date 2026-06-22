import { useEffect, useState } from "react";
import { api } from "./api";

// Fetches live fixture/standings/scorer data from the backend once per page
// load. Returns { data, loading, error } so pages can render a sensible
// fallback if the backend is unreachable (e.g. during local dev without the
// server running, or if the deployed backend is down).
export function useFixtures() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api
      .getFixtures()
      .then((res) => {
        if (!cancelled) setData(res);
      })
      .catch((e) => {
        if (!cancelled) setError(e);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error };
}

export function formatKickoff(dateStr, timeStr) {
  if (!dateStr) return "TBD";
  const date = new Date(dateStr);
  const dateLabel = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  return timeStr ? `${dateLabel} · ${timeStr}` : dateLabel;
}

import { useMemo } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { STADIUMS } from "../data/stadiums";
import { TEAMS } from "../data/teams";
import { useFixtures, formatKickoff } from "../lib/useFixtures";

function teamLabel(code, fallbackName) {
  const team = code ? TEAMS[code] : null;
  if (team) return `${team.flag} ${team.name}`;
  return fallbackName || "TBD";
}

export default function StadiumDetail() {
  const { id } = useParams();
  const stadium = STADIUMS.find((s) => s.id === id);
  const { data, loading, error } = useFixtures();

  const matches = useMemo(() => {
    if (!data?.matches || !stadium) return [];
    return data.matches
      .filter((m) => m.ground === stadium.ground)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [data, stadium]);

  if (!stadium) return <Navigate to="/stadiums" replace />;

  return (
    <div className="max-w-3xl mx-auto px-5 py-16">
      <Link to="/stadiums" className="font-mono text-[11px] text-mist hover:text-gold-soft">
        ← All Stadiums
      </Link>

      <div className="mt-6 mb-10">
        <span className="font-mono text-[11px] text-gold-dim uppercase tracking-widest">
          {stadium.region} Region · {stadium.country}
        </span>
        <h1 className="font-display text-5xl text-ivory mt-2">{stadium.tournamentName}</h1>
        <p className="font-mono text-sm text-mist mt-2">{stadium.city}</p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-10">
        {[
          ["Capacity", stadium.capacity.toLocaleString()],
          ["Opened", stadium.opened],
          ["Matches", loading ? "…" : matches.length],
        ].map(([l, v]) => (
          <div key={l} className="rounded-xl border border-line bg-panel p-4 text-center">
            <div className="font-score text-2xl text-gold-soft">{v}</div>
            <div className="font-mono text-[9px] text-mist uppercase tracking-widest mt-1">{l}</div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-line bg-panel p-6 mb-6">
        <h2 className="font-display text-xl text-ivory mb-2">About This Venue</h2>
        <p className="text-mist text-[14px] leading-relaxed">{stadium.notes}</p>
      </div>

      <div className="rounded-2xl border border-line bg-panel p-6 mb-6">
        <h2 className="font-display text-xl text-ivory mb-2">Tournament Role</h2>
        <p className="font-mono text-[12px] text-gold-soft">{stadium.role}</p>
      </div>

      <div className="rounded-2xl border border-line bg-panel p-6">
        <h2 className="font-display text-xl text-ivory mb-4">Scheduled Matches</h2>

        {loading && <p className="text-mist font-mono text-sm py-4">Loading fixtures…</p>}
        {error && (
          <p className="text-live/80 font-mono text-[12px] py-4">
            Couldn't reach the fixtures server — match list unavailable right now.
          </p>
        )}
        {!loading && !error && matches.length === 0 && (
          <p className="text-mist font-mono text-sm py-4">No matches found for this venue.</p>
        )}
        {!loading && !error && matches.length > 0 && (
          <div className="flex flex-col gap-2">
            {matches.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between gap-3 rounded-lg bg-white/[0.02] px-3 py-2.5"
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <span className="text-[12px] font-semibold text-ivory truncate">
                    {teamLabel(m.team1Code, m.team1)}
                  </span>
                  <span className="font-score text-sm text-gold-soft shrink-0">
                    {m.played ? `${m.score.ft[0]}–${m.score.ft[1]}` : "vs"}
                  </span>
                  <span className="text-[12px] font-semibold text-ivory truncate">
                    {teamLabel(m.team2Code, m.team2)}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-mist shrink-0">
                  {formatKickoff(m.date, m.time)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

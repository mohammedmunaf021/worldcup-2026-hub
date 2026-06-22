import { useMemo, useState } from "react";
import { STAGES } from "../data/schedule";
import { TEAMS } from "../data/teams";
import SectionHead from "../components/SectionHead";
import { useFixtures, formatKickoff } from "../lib/useFixtures";

const GROUP_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];

function teamLabel(code, fallbackName) {
  const team = code ? TEAMS[code] : null;
  if (team) return `${team.flag} ${team.name}`;
  return fallbackName || "TBD";
}

export default function Schedule() {
  const { data, loading, error } = useFixtures();
  const [groupFilter, setGroupFilter] = useState("ALL");

  const groupMatches = useMemo(() => {
    if (!data?.matches) return [];
    return data.matches
      .filter((m) => m.group && !m.isPlaceholder)
      .filter((m) => groupFilter === "ALL" || m.group === groupFilter)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [data, groupFilter]);

  return (
    <div className="max-w-4xl mx-auto px-5 py-16">
      <SectionHead
        eyebrow="Key Dates & Fixtures"
        title="Tournament Schedule"
        sub="104 matches across 16 cities in the US, Canada, and Mexico — June 11 to July 19, 2026."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-16">
        {[
          ["104", "Total Matches"],
          ["39", "Days"],
          ["3", "Host Nations"],
          ["16", "Stadiums"],
        ].map(([v, l]) => (
          <div key={l} className="rounded-xl border border-line bg-panel p-4 text-center">
            <div className="font-score text-3xl text-gold-soft">{v}</div>
            <div className="font-mono text-[9px] text-mist uppercase tracking-widest mt-1">{l}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-16">
        {STAGES.map((s) => (
          <div key={s.id} className="rounded-xl border border-line bg-panel p-5">
            <div className="flex items-baseline justify-between">
              <h4 className="font-display text-lg text-ivory">{s.label}</h4>
              <span className="font-mono text-[10px] text-gold-soft">{s.dateRange}</span>
            </div>
            <p className="text-mist text-[12px] leading-relaxed mt-2">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="flex items-baseline justify-between mb-5">
        <h2 className="font-display text-2xl text-ivory">Group Stage Fixtures</h2>
        {!loading && !error && (
          <span className="font-mono text-[9px] text-mist uppercase tracking-widest">
            Updated {new Date(data.lastUpdated).toLocaleString()}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setGroupFilter("ALL")}
          className={`px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider border transition-colors ${
            groupFilter === "ALL"
              ? "border-gold text-gold-soft bg-gold/10"
              : "border-line text-mist hover:text-ivory"
          }`}
        >
          All
        </button>
        {GROUP_LETTERS.map((l) => (
          <button
            key={l}
            onClick={() => setGroupFilter(l)}
            className={`px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider border transition-colors ${
              groupFilter === l
                ? "border-gold text-gold-soft bg-gold/10"
                : "border-line text-mist hover:text-ivory"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {loading && <p className="text-center text-mist font-mono text-sm py-10">Loading fixtures…</p>}

      {error && (
        <p className="text-center font-mono text-[12px] text-live/80 py-10 max-w-md mx-auto">
          Couldn't reach the fixtures server right now. The stage overview above is still
          accurate — match-by-match kickoff times need the live connection.
        </p>
      )}

      {!loading && !error && (
        <div className="flex flex-col gap-2">
          {groupMatches.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-line bg-panel px-4 py-3"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <span className="font-mono text-[9px] text-gold-dim uppercase tracking-widest w-7 shrink-0">
                  {m.group}
                </span>
                <span className="text-[13px] font-semibold text-ivory truncate">
                  {teamLabel(m.team1Code, m.team1)}
                </span>
                <span className="font-score text-base text-gold-soft shrink-0">
                  {m.played ? `${m.score.ft[0]}–${m.score.ft[1]}` : "vs"}
                </span>
                <span className="text-[13px] font-semibold text-ivory truncate">
                  {teamLabel(m.team2Code, m.team2)}
                </span>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono text-[10px] text-mist">
                  {formatKickoff(m.date, m.time)}
                </div>
                <div className="font-mono text-[9px] text-mist/70">{m.ground}</div>
              </div>
            </div>
          ))}
          {groupMatches.length === 0 && (
            <p className="text-center text-mist font-mono text-sm py-10">No fixtures found.</p>
          )}
        </div>
      )}
    </div>
  );
}

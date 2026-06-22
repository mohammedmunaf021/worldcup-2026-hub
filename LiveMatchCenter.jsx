import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { TEAMS } from "../data/teams";
import SectionHead from "../components/SectionHead";
import { api } from "../lib/api";
import { playGoalCelebration, unlock } from "../lib/sound";

const POLL_MS = 30000;

function teamLabel(code, fallback) {
  const team = code ? TEAMS[code] : null;
  return team ? { flag: team.flag, name: team.name } : { flag: "🏳️", name: fallback || "TBD" };
}

function StatusBadge({ status, minute }) {
  if (status === "live-estimated") {
    return (
      <span className="flex items-center gap-1.5 font-mono text-[10px] text-live uppercase tracking-widest">
        <span className="w-1.5 h-1.5 rounded-full bg-live animate-flicker" />
        {minute != null ? `${minute}'` : "Live"}
      </span>
    );
  }
  if (status === "awaiting-result") {
    return (
      <span className="font-mono text-[10px] text-gold-soft uppercase tracking-widest">
        Result pending
      </span>
    );
  }
  return <span className="font-mono text-[10px] text-mist uppercase tracking-widest">Finished</span>;
}

function MatchCard({ match, isNewGoal }) {
  const t1 = teamLabel(match.team1Code, match.team1);
  const t2 = teamLabel(match.team2Code, match.team2);
  const score = match.score?.ft || [null, null];
  const allGoals = [
    ...(match.goals1 || []).map((g) => ({ ...g, side: 0 })),
    ...(match.goals2 || []).map((g) => ({ ...g, side: 1 })),
  ].sort((a, b) => parseInt(a.minute) - parseInt(b.minute));

  return (
    <div
      className={`rounded-2xl border bg-panel p-5 transition-all ${
        isNewGoal ? "border-gold shadow-[0_0_24px_rgba(201,164,73,0.35)]" : "border-line"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <StatusBadge status={match.status} minute={match.minute} />
        <span className="font-mono text-[9px] text-mist uppercase tracking-widest">{match.ground}</span>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-2xl">{t1.flag}</span>
          <span className="text-[14px] font-semibold text-ivory truncate">{t1.name}</span>
        </div>
        <div className="font-score text-3xl text-gold-soft shrink-0 px-2">
          {score[0] != null ? `${score[0]} – ${score[1]}` : "vs"}
        </div>
        <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
          <span className="text-[14px] font-semibold text-ivory truncate text-right">{t2.name}</span>
          <span className="text-2xl">{t2.flag}</span>
        </div>
      </div>

      {allGoals.length > 0 && (
        <div className="mt-4 pt-3 border-t border-line flex flex-col gap-1">
          {allGoals.map((g, i) => (
            <div key={i} className="flex items-center gap-2 font-mono text-[11px] text-mist">
              <span className="text-gold-dim w-8">{g.minute}'</span>
              <span className="text-ivory">
                ⚽ {g.name}
                {g.penalty && <span className="text-gold-soft"> (pen.)</span>}
                {g.owngoal && <span className="text-live/80"> (o.g.)</span>}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function LiveMatchCenter() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [newGoalIds, setNewGoalIds] = useState(new Set());
  const prevGoalCounts = useRef({});
  const isFirstLoad = useRef(true);

  useEffect(() => {
    let cancelled = false;

    async function poll() {
      try {
        const res = await api.getLive();
        if (cancelled) return;

        // Detect new goals since last poll to trigger celebration sound.
        if (!isFirstLoad.current) {
          const flashIds = new Set();
          for (const m of res.live) {
            const totalGoals = (m.goals1?.length || 0) + (m.goals2?.length || 0);
            const prevCount = prevGoalCounts.current[m.id] ?? totalGoals;
            if (totalGoals > prevCount) {
              flashIds.add(m.id);
              try {
                unlock();
                playGoalCelebration();
              } catch (e) {
                // audio context may not be available yet — fine to skip
              }
            }
          }
          if (flashIds.size > 0) {
            setNewGoalIds(flashIds);
            setTimeout(() => setNewGoalIds(new Set()), 4000);
          }
        }

        const counts = {};
        for (const m of res.live) {
          counts[m.id] = (m.goals1?.length || 0) + (m.goals2?.length || 0);
        }
        prevGoalCounts.current = counts;
        isFirstLoad.current = false;

        setData(res);
        setError(false);
      } catch (e) {
        if (!cancelled) setError(true);
      }
    }

    poll();
    const interval = setInterval(poll, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-5 py-16">
      <SectionHead
        eyebrow="Live Match Center"
        title="Right Now at the World Cup"
        sub="Match status is estimated from kickoff time against a public results dataset refreshed every 10 minutes — not a sub-second feed. Times and scores are real."
      />

      {error && (
        <p className="text-center font-mono text-[12px] text-live/80 py-10 max-w-md mx-auto">
          Couldn't reach the live server right now. Try the{" "}
          <Link to="/schedule" className="underline">
            full schedule
          </Link>{" "}
          instead.
        </p>
      )}

      {!error && !data && (
        <p className="text-center text-mist font-mono text-sm py-10">Checking for live matches…</p>
      )}

      {!error && data && (
        <>
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="font-display text-2xl text-ivory">
              {data.live.length > 0 ? "Live Now" : "No Matches Live Right Now"}
            </h2>
            <span className="font-mono text-[9px] text-mist uppercase tracking-widest">
              Checked {new Date(data.lastUpdated).toLocaleTimeString()}
            </span>
          </div>

          {data.live.length === 0 && (
            <p className="text-mist text-[13px] mb-12">
              Check the <Link to="/schedule" className="text-gold-soft underline">schedule</Link> for
              upcoming kickoff times, or see recent results below.
            </p>
          )}

          {data.live.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
              {data.live.map((m) => (
                <MatchCard key={m.id} match={m} isNewGoal={newGoalIds.has(m.id)} />
              ))}
            </div>
          )}

          {data.recentlyFinished.length > 0 && (
            <>
              <h2 className="font-display text-xl text-ivory mb-5">Recent Results</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.recentlyFinished.map((m) => (
                  <MatchCard key={m.id} match={m} isNewGoal={false} />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

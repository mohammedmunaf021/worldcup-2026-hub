import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { TOP_SCORERS as STATIC_SCORERS } from "../data/players";
import { TEAMS } from "../data/teams";
import SectionHead from "../components/SectionHead";
import { useFixtures } from "../lib/useFixtures";

function AnimatedGoals({ value }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            let cur = 0;
            const step = setInterval(() => {
              cur++;
              setN(cur);
              if (cur >= value) clearInterval(step);
            }, 160);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return <span ref={ref}>{n}</span>;
}

export default function Players() {
  const { data, loading, error } = useFixtures();

  // Live scorers come back as { rank, name, teamCode, goals }.
  // The static fallback uses { rank, name, code, goals, note }.
  const scorers = !error && data?.topScorers?.length
    ? data.topScorers.map((s) => ({ rank: s.rank, name: s.name, code: s.teamCode, goals: s.goals }))
    : STATIC_SCORERS;

  return (
    <div className="max-w-5xl mx-auto px-5 py-16">
      <SectionHead
        eyebrow="Golden Boot Race"
        title="Top Scorers"
        sub="Awarded to the tournament's top scorer — ties broken first by assists, then by fewest minutes played."
      />

      <p className="text-center font-mono text-[10px] text-mist/70 mb-10">
        {loading
          ? "Refreshing scorer data…"
          : error
          ? "Showing a saved snapshot — couldn't reach the live server just now."
          : `Live as of ${new Date(data.lastUpdated).toLocaleString()}`}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {scorers.slice(0, 12).map((p) => {
          const team = p.code ? TEAMS[p.code] : null;
          return (
            <Link
              to={p.code ? `/teams/${p.code}` : "#"}
              key={`${p.name}-${p.rank}`}
              className="rounded-2xl border border-line bg-panel p-6 text-center hover:border-gold transition-colors"
            >
              <div className="font-mono text-[11px] text-mist">#{p.rank}</div>
              <div className="text-4xl mt-2">{team?.flag || "⚽"}</div>
              <div className="font-display text-xl text-ivory mt-3">{p.name}</div>
              <div className="font-mono text-[10px] text-mist uppercase tracking-wide mt-1">
                {team?.name || "—"}
              </div>
              <div className="font-score text-5xl text-gold-soft mt-3">
                <AnimatedGoals value={p.goals} />
              </div>
              <div className="font-mono text-[10px] text-mist uppercase tracking-widest">Goals</div>
              {p.note && (
                <p className="font-mono text-[10px] text-mist/80 leading-relaxed mt-3">{p.note}</p>
              )}
            </Link>
          );
        })}
      </div>

      <p className="text-center font-mono text-[10px] text-mist/70 mt-12">
        Source: public match data, refreshed periodically — not a sub-second live feed.
      </p>
    </div>
  );
}

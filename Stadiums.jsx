import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { STADIUMS } from "../data/stadiums";
import SectionHead from "../components/SectionHead";
import { useFixtures } from "../lib/useFixtures";

const REGIONS = ["All", "West", "Central", "East"];

export default function Stadiums() {
  const [region, setRegion] = useState("All");
  const { data } = useFixtures();

  const matchCounts = useMemo(() => {
    if (!data?.matches) return {};
    const counts = {};
    for (const m of data.matches) {
      if (!m.ground) continue;
      counts[m.ground] = (counts[m.ground] || 0) + 1;
    }
    return counts;
  }, [data]);

  const list = useMemo(
    () => STADIUMS.filter((s) => region === "All" || s.region === region),
    [region]
  );

  const maxCap = Math.max(...STADIUMS.map((s) => s.capacity));

  return (
    <div className="max-w-[1400px] mx-auto px-5 py-16">
      <SectionHead
        eyebrow="16 Venues · 3 Countries"
        title="Stadium Explorer"
        sub="11 in the United States, 3 in Mexico, 2 in Canada — from the 94,000-seat AT&T Stadium to Toronto's compact, soccer-specific BMO Field."
      />

      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {REGIONS.map((r) => (
          <button
            key={r}
            onClick={() => setRegion(r)}
            className={`px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider border transition-colors ${
              region === r
                ? "border-gold text-gold-soft bg-gold/10"
                : "border-line text-mist hover:text-ivory"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((s) => (
          <Link
            key={s.id}
            to={`/stadiums/${s.id}`}
            className="group rounded-2xl border border-line bg-panel p-6 hover:border-gold transition-colors flex flex-col"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-gold-dim uppercase tracking-widest">
                {s.region} Region
              </span>
              <span className="font-mono text-[10px] text-mist">{s.country}</span>
            </div>
            <h3 className="font-display text-2xl text-ivory mt-3 group-hover:text-gold-soft transition-colors">
              {s.tournamentName}
            </h3>
            <p className="font-mono text-[11px] text-mist mt-1">{s.city}</p>
            {matchCounts[s.ground] !== undefined && (
              <span className="inline-block mt-2 font-mono text-[10px] text-gold-soft border border-gold-dim/50 rounded px-2 py-0.5 w-fit">
                {matchCounts[s.ground]} matches scheduled
              </span>
            )}

            <div className="mt-4">
              <div className="flex justify-between font-mono text-[9px] text-mist uppercase tracking-wider mb-1">
                <span>Capacity</span>
                <span className="text-gold-soft">{s.capacity.toLocaleString()}</span>
              </div>
              <div className="h-1.5 rounded-full bg-panel-soft overflow-hidden">
                <div
                  className="h-full bg-gold"
                  style={{ width: `${(s.capacity / maxCap) * 100}%` }}
                />
              </div>
            </div>

            <p className="text-mist text-[12px] leading-relaxed mt-4 flex-1">{s.role}</p>
            <span className="inline-block mt-3 font-mono text-[11px] text-gold-soft">
              Explore →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

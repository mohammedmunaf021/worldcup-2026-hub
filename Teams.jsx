import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { TEAMS, CONFEDERATIONS, HOST_TEAMS } from "../data/teams";
import SectionHead from "../components/SectionHead";
import ConfederationDot from "../components/ConfederationDot";

export default function Teams() {
  const [query, setQuery] = useState("");
  const [conf, setConf] = useState("ALL");

  const list = useMemo(() => {
    return Object.values(TEAMS)
      .filter((t) => conf === "ALL" || t.confederation === conf)
      .filter((t) => t.name.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => a.fifaRank - b.fifaRank);
  }, [query, conf]);

  return (
    <div className="max-w-[1400px] mx-auto px-5 py-16">
      <SectionHead
        eyebrow="All 48 Nations"
        title="Team Profiles"
        sub="Every qualified nation, ranked by FIFA World Ranking at the time of the December 2025 draw — with confederation, group, and storyline."
      />

      <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-2xl mx-auto">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a team…"
          className="flex-1 bg-panel border border-line rounded-full px-5 py-2.5 text-sm text-ivory placeholder:text-mist outline-none focus:border-gold"
        />
        <select
          value={conf}
          onChange={(e) => setConf(e.target.value)}
          className="bg-panel border border-line rounded-full px-5 py-2.5 text-sm text-ivory outline-none focus:border-gold"
        >
          <option value="ALL">All Confederations</option>
          {Object.entries(CONFEDERATIONS).map(([key, c]) => (
            <option key={key} value={key}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {list.map((t) => (
          <Link
            key={t.code}
            to={`/teams/${t.code}`}
            className="group rounded-xl border border-line bg-panel p-4 flex items-center gap-3 hover:border-gold transition-colors"
          >
            <span className="text-2xl">{t.flag}</span>
            <div className="flex-1 min-w-0">
              <div className="font-display text-base text-ivory truncate group-hover:text-gold-soft">
                {t.name}
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-mist uppercase tracking-wide">
                <ConfederationDot confederation={t.confederation} />
                Group {t.group} · FIFA #{t.fifaRank}
              </div>
            </div>
            {HOST_TEAMS.includes(t.code) && (
              <span className="font-mono text-[8px] text-gold-soft border border-gold-dim rounded px-1.5 py-0.5 uppercase tracking-wider">
                Host
              </span>
            )}
          </Link>
        ))}
      </div>

      {list.length === 0 && (
        <p className="text-center text-mist font-mono text-sm mt-16">No teams match that search.</p>
      )}
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { GROUP_LETTERS, TEAMS } from "../data/teams";
import { computeTable as computeStaticTable } from "../data/standings";
import SectionHead from "../components/SectionHead";
import ConfederationDot from "../components/ConfederationDot";
import { useFixtures } from "../lib/useFixtures";

function GroupTable({ letter, liveStandings }) {
  const table = liveStandings || computeStaticTable(letter);
  const maxPts = Math.max(...table.map((r) => r.pts), 1);

  return (
    <div className="rounded-2xl border border-line bg-panel overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-line">
        <h3 className="font-display text-2xl text-gold-soft">Group {letter}</h3>
        <span className="font-mono text-[9px] text-mist uppercase tracking-widest">
          Top 2 Qualify
        </span>
      </div>
      <table className="w-full text-[13px]">
        <thead>
          <tr className="text-mist font-mono text-[9px] uppercase tracking-wider">
            <th className="text-left pl-5 py-2">Team</th>
            <th className="py-2">P</th>
            <th className="py-2">W</th>
            <th className="py-2">D</th>
            <th className="py-2">L</th>
            <th className="py-2">GD</th>
            <th className="py-2 pr-5">Pts</th>
          </tr>
        </thead>
        <tbody>
          {table.map((row, i) => {
            const team = TEAMS[row.code];
            if (!team) return null;
            return (
              <tr
                key={row.code}
                className={`border-t border-line/60 ${
                  i < 2 ? "shadow-[inset_3px_0_0_var(--color-conf-uefa)]" : ""
                }`}
              >
                <td className="pl-5 py-2.5">
                  <Link
                    to={`/teams/${row.code}`}
                    className="flex items-center gap-2 font-semibold hover:text-gold-soft"
                  >
                    <span>{team.flag}</span>
                    <span className="truncate">{team.name}</span>
                    <ConfederationDot confederation={team.confederation} />
                  </Link>
                  <div className="h-[2px] bg-panel-soft rounded mt-1.5 w-14 overflow-hidden">
                    <div
                      className="h-full bg-gold"
                      style={{ width: `${(row.pts / maxPts) * 100}%` }}
                    />
                  </div>
                </td>
                <td className="text-center">{row.played}</td>
                <td className="text-center">{row.won}</td>
                <td className="text-center">{row.drawn}</td>
                <td className="text-center">{row.lost}</td>
                <td className="text-center">
                  {row.gd > 0 ? "+" : ""}
                  {row.gd}
                </td>
                <td className="text-center pr-5 font-bold text-gold-soft">{row.pts}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function Standings() {
  const [filter, setFilter] = useState("ALL");
  const { data, loading, error } = useFixtures();

  return (
    <div className="max-w-[1400px] mx-auto px-5 py-16">
      <SectionHead
        eyebrow="Group Stage · Matchday Updates"
        title="Live Standings"
        sub="Top 2 in each group advance automatically. The 8 best third-placed teams also progress to a new Round of 32 — the format created for this 48-team expansion."
      />

      <p className="text-center font-mono text-[10px] text-mist/70 mb-8">
        {loading
          ? "Refreshing standings…"
          : error
          ? "Showing a saved snapshot — couldn't reach the live server just now."
          : `Live as of ${new Date(data.lastUpdated).toLocaleString()}`}
      </p>

      <div className="flex flex-wrap gap-2 justify-center mb-10">
        <button
          onClick={() => setFilter("ALL")}
          className={`px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider border transition-colors ${
            filter === "ALL"
              ? "border-gold text-gold-soft bg-gold/10"
              : "border-line text-mist hover:text-ivory"
          }`}
        >
          All Groups
        </button>
        {GROUP_LETTERS.map((l) => (
          <button
            key={l}
            onClick={() => setFilter(l)}
            className={`px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider border transition-colors ${
              filter === l
                ? "border-gold text-gold-soft bg-gold/10"
                : "border-line text-mist hover:text-ivory"
            }`}
          >
            Group {l}
          </button>
        ))}
      </div>

      <div
        className={`grid gap-6 ${
          filter === "ALL" ? "grid-cols-1 lg:grid-cols-2 xl:grid-cols-3" : "grid-cols-1 max-w-xl mx-auto"
        }`}
      >
        {(filter === "ALL" ? GROUP_LETTERS : [filter]).map((l) => (
          <GroupTable key={l} letter={l} liveStandings={data?.standingsByGroup?.[l]} />
        ))}
      </div>

      <p className="text-center font-mono text-[10px] text-mist/70 mt-10">
        Tiebreakers: points → goal difference → goals scored → head-to-head → fair play → lots.
      </p>
    </div>
  );
}

import { useParams, Link, Navigate } from "react-router-dom";
import { TEAMS, CONFEDERATIONS } from "../data/teams";
import { computeTable } from "../data/standings";
import { TOP_SCORERS } from "../data/players";
import ConfederationDot from "../components/ConfederationDot";

export default function TeamDetail() {
  const { code } = useParams();
  const team = TEAMS[code?.toUpperCase()];

  if (!team) return <Navigate to="/teams" replace />;

  const groupTeams = Object.values(TEAMS).filter((t) => t.group === team.group);
  const table = computeTable(team.group);
  const position = table.findIndex((r) => r.code === team.code) + 1;
  const myRow = table.find((r) => r.code === team.code);
  const scorers = TOP_SCORERS.filter((s) => s.code === team.code);
  const conf = CONFEDERATIONS[team.confederation];

  return (
    <div className="max-w-4xl mx-auto px-5 py-16">
      <Link to="/teams" className="font-mono text-[11px] text-mist hover:text-gold-soft">
        ← All Teams
      </Link>

      <div className="flex items-center gap-5 mt-6 mb-10">
        <span className="text-6xl">{team.flag}</span>
        <div>
          <h1 className="font-display text-5xl text-ivory">{team.name}</h1>
          <div className="flex items-center gap-2 font-mono text-[11px] text-mist uppercase tracking-wide mt-2">
            <ConfederationDot confederation={team.confederation} size="lg" />
            {conf.name} · {conf.full} · FIFA Rank #{team.fifaRank}
            {team.host && <span className="text-gold-soft ml-1">· Host Nation</span>}
            {team.defendingChampion && <span className="text-gold-soft ml-1">· Defending Champion</span>}
            {team.debut && <span className="text-gold-soft ml-1">· Debut Appearance</span>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
        {[
          ["Group", team.group],
          ["Position", position ? `${position} of 4` : "—"],
          ["Points", myRow?.pts ?? "—"],
          ["Goal Diff", myRow ? (myRow.gd > 0 ? `+${myRow.gd}` : myRow.gd) : "—"],
        ].map(([l, v]) => (
          <div key={l} className="rounded-xl border border-line bg-panel p-4 text-center">
            <div className="font-score text-3xl text-gold-soft">{v}</div>
            <div className="font-mono text-[9px] text-mist uppercase tracking-widest mt-1">{l}</div>
          </div>
        ))}
      </div>

      <h2 className="font-display text-2xl text-ivory mb-4">Group {team.group} Opponents</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-12">
        {groupTeams
          .filter((t) => t.code !== team.code)
          .map((t) => (
            <Link
              key={t.code}
              to={`/teams/${t.code}`}
              className="rounded-xl border border-line bg-panel p-4 flex items-center gap-3 hover:border-gold transition-colors"
            >
              <span className="text-2xl">{t.flag}</span>
              <div>
                <div className="font-display text-base text-ivory">{t.name}</div>
                <div className="font-mono text-[10px] text-mist uppercase">{CONFEDERATIONS[t.confederation].name}</div>
              </div>
            </Link>
          ))}
      </div>

      {scorers.length > 0 && (
        <>
          <h2 className="font-display text-2xl text-ivory mb-4">Golden Boot Contenders</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {scorers.map((s) => (
              <div key={s.name} className="rounded-xl border border-line bg-panel p-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-lg text-ivory">{s.name}</span>
                  <span className="font-score text-2xl text-gold-soft">{s.goals}</span>
                </div>
                <p className="font-mono text-[10px] text-mist mt-1">{s.note}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

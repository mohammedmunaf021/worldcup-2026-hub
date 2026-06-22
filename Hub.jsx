import { Link } from "react-router-dom";
import { useEffect, useState, Suspense, lazy } from "react";
import SectionHead from "../components/SectionHead";
import { STAGES } from "../data/schedule";
import { TOP_SCORERS } from "../data/players";
import { TEAMS, CONFEDERATIONS } from "../data/teams";
import ConfederationDot from "../components/ConfederationDot";

const TrophyScene = lazy(() => import("../components/TrophyScene"));

const TOURNAMENT_START = new Date("2026-06-11T00:00:00");
const TOURNAMENT_END = new Date("2026-07-19T23:59:59");

function useDayProgress() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);
  const totalDays = Math.ceil((TOURNAMENT_END - TOURNAMENT_START) / 86400000);
  const elapsedDays = Math.min(
    totalDays,
    Math.max(0, Math.floor((now - TOURNAMENT_START) / 86400000))
  );
  return { totalDays, elapsedDays, now };
}

function Hero() {
  const { totalDays, elapsedDays } = useDayProgress();
  const pct = Math.min(100, Math.round((elapsedDays / totalDays) * 100));

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 38px, var(--color-gold) 38px, var(--color-gold) 39px)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(201,164,73,0.14), transparent 60%)",
        }}
      />
      <div className="relative max-w-[1400px] mx-auto px-5 pt-16 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Text column */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-live animate-flicker" />
              <span className="font-mono text-[11px] tracking-[0.22em] text-live uppercase">
                Group Stage Live · Matchday Updates
              </span>
            </div>

            <h1 className="font-display font-light text-[14vw] sm:text-[8vw] lg:text-[5.2rem] leading-[0.92] text-ivory text-balance">
              North America
              <br />
              <span className="text-gold-soft italic">2026</span>
            </h1>

            <p className="max-w-lg text-mist text-[15px] leading-relaxed mt-6">
              The full atlas for football's biggest tournament — 48 nations, 12 groups,
              16 stadiums across three countries, tracked in one place: standings,
              schedule, venues, and the Golden Boot race.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-9">
              <Link
                to="/standings"
                className="bg-gold text-pitch font-bold text-[11px] uppercase tracking-[0.1em] px-7 py-3.5 rounded-full hover:bg-gold-soft transition-colors"
              >
                View Live Standings
              </Link>
              <Link
                to="/predictions"
                className="border border-line text-ivory font-bold text-[11px] uppercase tracking-[0.1em] px-7 py-3.5 rounded-full hover:border-gold transition-colors"
              >
                Make Predictions
              </Link>
            </div>
          </div>

          {/* Trophy + ball showcase column — full-width on mobile, not hidden */}
          <div className="relative h-[340px] sm:h-[420px] lg:h-[520px] w-full">
            <div
              className="absolute inset-0 rounded-full blur-3xl opacity-40"
              style={{ background: "radial-gradient(circle, rgba(201,164,73,0.35), transparent 65%)" }}
            />
            <Suspense
              fallback={
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-mono text-[10px] text-mist uppercase tracking-widest">
                    Loading trophy…
                  </span>
                </div>
              }
            >
              <TrophyScene />
            </Suspense>
            <span className="absolute bottom-2 right-2 font-mono text-[8px] text-mist/50 uppercase tracking-widest">
              Drag to rotate
            </span>
          </div>
        </div>

        {/* Tournament day progress — jumbotron readout */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="flex justify-between font-mono text-[10px] text-mist uppercase tracking-[0.15em] mb-2">
            <span>Jun 11 · Kickoff</span>
            <span className="text-gold-soft">Day {elapsedDays} of {totalDays}</span>
            <span>Jul 19 · Final</span>
          </div>
          <div className="h-[3px] rounded-full bg-panel-soft overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-gold-dim via-gold to-gold-soft transition-all duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Stat strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px mt-14 border border-line rounded-2xl overflow-hidden bg-line">
          {[
            ["48", "Teams"],
            ["12", "Groups"],
            ["16", "Stadiums"],
            ["104", "Matches"],
          ].map(([v, l]) => (
            <div key={l} className="bg-panel py-7 text-center">
              <div className="font-score text-4xl text-gold-soft">{v}</div>
              <div className="font-mono text-[10px] text-mist uppercase tracking-[0.15em] mt-1">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HostNations() {
  const nations = [
    {
      code: "USA",
      flag: "🇺🇸",
      name: "United States",
      cities: "11 host cities",
      color: "var(--color-host-usa)",
      detail: "From SoFi Stadium in LA to MetLife in New Jersey — the most venues of any host.",
    },
    {
      code: "MEX",
      flag: "🇲🇽",
      name: "Mexico",
      cities: "3 host cities",
      color: "var(--color-host-mex)",
      detail: "Estadio Azteca becomes the first venue to host matches across three different World Cups.",
    },
    {
      code: "CAN",
      flag: "🇨🇦",
      name: "Canada",
      cities: "2 host cities",
      color: "var(--color-host-can)",
      detail: "Toronto and Vancouver welcome World Cup matches for the first time in the nation's history.",
    },
  ];

  return (
    <section className="py-20 border-b border-line relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          background:
            "linear-gradient(120deg, var(--color-host-usa) 0%, transparent 35%, var(--color-host-mex) 65%, transparent 80%, var(--color-host-can) 100%)",
        }}
      />
      <div className="relative max-w-[1400px] mx-auto px-5">
        <SectionHead
          eyebrow="A Continent Hosts"
          title="Three Nations, One Tournament"
          sub="The first World Cup hosted across three countries — 16 stadiums, 16 cities, one shared celebration."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {nations.map((n) => (
            <div
              key={n.code}
              className="relative rounded-2xl border border-line bg-panel p-7 overflow-hidden group"
            >
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ background: n.color }}
              />
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{n.flag}</span>
                <div>
                  <div className="font-display text-2xl text-ivory">{n.name}</div>
                  <div
                    className="font-mono text-[10px] uppercase tracking-widest"
                    style={{ color: n.color }}
                  >
                    {n.cities}
                  </div>
                </div>
              </div>
              <p className="text-mist text-[13px] leading-relaxed">{n.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StageRail() {
  return (
    <section className="py-20 border-b border-line">
      <div className="max-w-[1400px] mx-auto px-5">
        <SectionHead
          eyebrow="Road to the Final"
          title="Seven Stages, 39 Days"
          sub="From the 72-match group phase to the new Round of 32 — the format created specifically for this 48-team expansion."
        />
        <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
          {STAGES.map((s, i) => (
            <div
              key={s.id}
              className={`relative rounded-xl border p-4 ${
                i === 0 ? "border-gold bg-gold/[0.06]" : "border-line bg-panel"
              }`}
            >
              <div className="font-mono text-[9px] text-gold-dim uppercase tracking-widest">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="font-display text-lg text-ivory mt-1 leading-tight">
                {s.label}
              </div>
              <div className="font-mono text-[10px] text-mist mt-2">{s.dateRange}</div>
              <div className="font-mono text-[10px] text-gold-soft mt-1">
                {s.matches} {s.matches === 1 ? "match" : "matches"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GoldenBootPreview() {
  const leaders = TOP_SCORERS.slice(0, 4);
  return (
    <section className="py-20 border-b border-line bg-panel/40">
      <div className="max-w-[1400px] mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHead
            align="left"
            eyebrow="Golden Boot Race"
            title="Who's Leading the Scoring Charts"
            sub="Messi and David share the early lead after hat-tricks — with Mbappé, Haaland, and Kane close behind."
          />
          <Link
            to="/players"
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-gold-soft hover:text-gold-soft border-b border-gold-dim pb-1 whitespace-nowrap"
          >
            Full Tracker →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {leaders.map((p) => {
            const team = TEAMS[p.code];
            return (
              <div
                key={p.name}
                className="rounded-xl border border-line bg-panel p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-gold-dim">#{p.rank}</span>
                  <span className="text-xl">{team?.flag}</span>
                </div>
                <div>
                  <div className="font-display text-lg text-ivory leading-tight">
                    {p.name}
                  </div>
                  <div className="font-mono text-[10px] text-mist uppercase tracking-wide mt-0.5">
                    {team?.name}
                  </div>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-score text-3xl text-gold-soft">{p.goals}</span>
                  <span className="font-mono text-[10px] text-mist uppercase">goals</span>
                </div>
                <p className="font-mono text-[10px] text-mist/80 leading-relaxed">{p.note}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ConfederationStrip() {
  const counts = Object.values(TEAMS).reduce((acc, t) => {
    acc[t.confederation] = (acc[t.confederation] || 0) + 1;
    return acc;
  }, {});
  return (
    <section className="py-20">
      <div className="max-w-[1400px] mx-auto px-5">
        <SectionHead
          eyebrow="Global Reach"
          title="All Six Confederations, Represented"
          sub="The first World Cup where every confederation has at least one guaranteed berth — including a first-ever spot for Oceania."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {Object.entries(CONFEDERATIONS).map(([key, conf]) => (
            <div
              key={key}
              className="rounded-xl border border-line bg-panel p-5 text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <ConfederationDot confederation={key} size="lg" />
                <span className="font-display text-lg text-ivory">{conf.name}</span>
              </div>
              <div className="font-mono text-[10px] text-mist uppercase tracking-wide">
                {conf.full}
              </div>
              <div className="font-score text-3xl text-gold-soft mt-3">
                {counts[key] || 0}
              </div>
              <div className="font-mono text-[9px] text-mist uppercase tracking-widest">
                teams
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExploreGrid() {
  const items = [
    { to: "/live", title: "Live Match Center", desc: "Real scores, goal events, and match status as it unfolds.", tag: "Live" },
    { to: "/standings", title: "Live Standings", desc: "All 12 group tables with qualification lines.", tag: "Data" },
    { to: "/teams", title: "Team Profiles", desc: "Every nation — confederation, ranking, group path.", tag: "48 Teams" },
    { to: "/stadiums", title: "Stadium Explorer", desc: "All 16 venues across 3 countries, capacities & history.", tag: "Venues" },
    { to: "/schedule", title: "Tournament Schedule", desc: "Every stage from kickoff to the July 19 final.", tag: "Timeline" },
    { to: "/predictions", title: "Group Predictions", desc: "Call your group winners, saved as you go.", tag: "Interactive" },
    { to: "/shootout", title: "Penalty Shootout", desc: "Beat the keeper in our upgraded mini game.", tag: "Play" },
  ];
  return (
    <section className="py-20 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-5">
        <SectionHead eyebrow="Explore the Hub" title="Everything in One Place" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((it) => (
            <Link
              key={it.to}
              to={it.to}
              className="group rounded-2xl border border-line bg-panel p-7 hover:border-gold transition-colors"
            >
              <span className="font-mono text-[10px] text-gold-dim uppercase tracking-[0.15em]">
                {it.tag}
              </span>
              <h3 className="font-display text-2xl text-ivory mt-2 group-hover:text-gold-soft transition-colors">
                {it.title}
              </h3>
              <p className="text-mist text-[13px] leading-relaxed mt-2">{it.desc}</p>
              <span className="inline-block mt-4 font-mono text-[11px] text-gold-soft">
                Open →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Hub() {
  return (
    <div>
      <Hero />
      <HostNations />
      <StageRail />
      <GoldenBootPreview />
      <ConfederationStrip />
      <ExploreGrid />
    </div>
  );
}

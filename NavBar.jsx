import { NavLink } from "react-router-dom";
import { useState } from "react";

const LINKS = [
  { to: "/", label: "Hub", end: true },
  { to: "/live", label: "Live" },
  { to: "/standings", label: "Standings" },
  { to: "/teams", label: "Teams" },
  { to: "/schedule", label: "Schedule" },
  { to: "/players", label: "Golden Boot" },
  { to: "/stadiums", label: "Stadiums" },
  { to: "/predictions", label: "Predictions" },
  { to: "/shootout", label: "Shootout" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-pitch/85 border-b border-line">
      <div className="max-w-[1400px] mx-auto px-5 flex items-center justify-between h-16">
        <NavLink to="/" className="flex items-center gap-2.5 group">
          <span className="font-score text-xl tracking-wide text-gold-soft leading-none">
            26
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-sm tracking-[0.18em] uppercase text-ivory">
              World Cup
            </span>
            <span className="font-mono text-[9px] tracking-[0.2em] text-mist uppercase">
              Atlas &amp; Tracker
            </span>
          </span>
        </NavLink>

        <nav className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] rounded-md transition-colors ${
                  isActive
                    ? "text-gold-soft bg-gold/10"
                    : "text-mist hover:text-ivory"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="lg:hidden text-ivory p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-line bg-pitch-soft px-5 py-3 flex flex-col gap-1">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] rounded-md ${
                  isActive ? "text-gold-soft bg-gold/10" : "text-mist"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

import { useEffect, useState } from "react";
import { GROUP_LETTERS, TEAMS } from "../data/teams";
import SectionHead from "../components/SectionHead";
import { api, getDeviceId } from "../lib/api";

const LOCAL_KEY = "wc26-predictions-fallback";

export default function Predictions() {
  const [picks, setPicks] = useState({});
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [backendOk, setBackendOk] = useState(true);
  const [leaderboard, setLeaderboard] = useState([]);
  const [decidedGroups, setDecidedGroups] = useState([]);
  const deviceId = getDeviceId();

  useEffect(() => {
    (async () => {
      try {
        const saved = await api.getPredictions(deviceId);
        if (saved) {
          setPicks(saved.picks || {});
          setName(saved.name || "");
        }
        setBackendOk(true);
      } catch (e) {
        setBackendOk(false);
        try {
          const local = localStorage.getItem(LOCAL_KEY);
          if (local) {
            const parsed = JSON.parse(local);
            setPicks(parsed.picks || {});
            setName(parsed.name || "");
          }
        } catch (e2) {
          // no local fallback either
        }
      }
      setLoaded(true);
      loadLeaderboard();
    })();
  }, []);

  async function loadLeaderboard() {
    try {
      const data = await api.getLeaderboard();
      setLeaderboard(data.leaderboard || []);
      setDecidedGroups(data.decidedGroups || []);
    } catch (e) {
      // leave leaderboard empty — error state shown separately if needed
    }
  }

  function pick(letter, code) {
    setPicks((p) => ({ ...p, [letter]: code }));
  }

  async function save() {
    try {
      await api.savePredictions(deviceId, name, picks);
      setStatus(`Saved${name ? " for " + name : ""} — ${Object.keys(picks).length}/12 groups picked.`);
      setBackendOk(true);
      loadLeaderboard();
    } catch (e) {
      // Backend unreachable — fall back to local-only save so nothing is lost.
      try {
        localStorage.setItem(LOCAL_KEY, JSON.stringify({ name, picks }));
        setStatus("Server unreachable — saved on this device only. It'll sync once the server is back.");
      } catch (e2) {
        setStatus("Could not save right now. Try again.");
      }
      setBackendOk(false);
    }
  }

  const count = Object.keys(picks).length;

  return (
    <div className="max-w-[1400px] mx-auto px-5 py-16">
      <SectionHead
        eyebrow="Group Stage"
        title="Predict the Winners"
        sub="Tap a team in each group to call who finishes top. Saved to the shared leaderboard under your name."
      />

      {!backendOk && (
        <p className="text-center font-mono text-[11px] text-live/80 mb-6 max-w-xl mx-auto">
          Can't reach the predictions server right now — picks will save to this device
          and sync once it's back.
        </p>
      )}

      <div className="flex items-center gap-4 max-w-xl mx-auto mb-12">
        <span className="font-mono text-[10px] text-mist uppercase tracking-wider whitespace-nowrap">
          Progress
        </span>
        <div className="flex-1 h-1.5 rounded-full bg-panel-soft overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-gold-dim to-gold-soft transition-all duration-500"
            style={{ width: `${(count / 12) * 100}%` }}
          />
        </div>
        <span className="font-mono text-[11px] text-gold-soft whitespace-nowrap">{count} / 12</span>
      </div>

      {!loaded ? (
        <p className="text-center text-mist font-mono text-sm">Loading…</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GROUP_LETTERS.map((letter) => {
            const teams = Object.values(TEAMS).filter((t) => t.group === letter);
            const decided = decidedGroups.includes(letter);
            return (
              <div key={letter} className="rounded-2xl border border-line bg-panel p-5">
                <div className="flex items-baseline justify-between mb-4">
                  <h3 className="font-display text-2xl text-gold-soft">Group {letter}</h3>
                  {decided ? (
                    <span className="font-mono text-[9px] text-gold-soft uppercase tracking-widest">
                      Decided
                    </span>
                  ) : picks[letter] ? (
                    <span className="font-mono text-[9px] text-mist uppercase tracking-widest">Picked</span>
                  ) : null}
                </div>
                <div className="flex flex-col gap-2">
                  {teams.map((t) => {
                    const selected = picks[letter] === t.code;
                    return (
                      <button
                        key={t.code}
                        onClick={() => pick(letter, t.code)}
                        disabled={decided}
                        className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-[13px] font-semibold transition-colors border disabled:cursor-default ${
                          selected
                            ? "border-gold bg-gold/10 text-gold-soft"
                            : "border-transparent bg-white/[0.02] text-ivory hover:bg-gold/5"
                        }`}
                      >
                        <span>{t.flag}</span>
                        <span className="flex-1 truncate">{t.name}</span>
                        {selected && <span className="text-gold-soft">✓</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="rounded-2xl border border-line bg-panel p-10 text-center mt-14 max-w-2xl mx-auto">
        <span className="font-mono text-[11px] text-gold-dim uppercase tracking-widest">Your Bracket</span>
        <h2 className="font-display text-3xl text-ivory mt-2 mb-6">Prediction Summary</h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-8">
          {GROUP_LETTERS.map((l) => {
            const code = picks[l];
            const team = code ? TEAMS[code] : null;
            return (
              <div key={l} className="rounded-lg border border-line bg-white/[0.02] py-3 px-1">
                <div className="font-mono text-[9px] text-mist">{l}</div>
                <div className="text-[12px] font-bold text-gold-soft mt-1 truncate">
                  {team ? `${team.flag} ${team.code}` : "—"}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-3 justify-center mb-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Your name"
            className="bg-panel-soft border border-line rounded-lg px-4 py-3 text-sm text-ivory placeholder:text-mist outline-none focus:border-gold min-w-[220px]"
          />
          <button
            onClick={save}
            className="bg-gold text-pitch font-bold text-[11px] uppercase tracking-[0.1em] px-7 py-3 rounded-lg hover:bg-gold-soft transition-colors"
          >
            Save Predictions
          </button>
        </div>
        <p className="font-mono text-[11px] text-mist min-h-[16px]">{status}</p>
      </div>

      <div className="rounded-2xl border border-line bg-panel p-6 mt-8 max-w-2xl mx-auto">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-display text-xl text-ivory">Leaderboard</h2>
          <span className="font-mono text-[9px] text-mist uppercase tracking-widest">
            {decidedGroups.length} of 12 groups decided
          </span>
        </div>
        {leaderboard.length === 0 ? (
          <p className="font-mono text-[12px] text-mist text-center py-6">
            No groups have finished yet — the leaderboard fills in as group winners
            are confirmed.
          </p>
        ) : (
          <ol className="flex flex-col gap-1.5">
            {leaderboard.slice(0, 10).map((row, i) => (
              <li
                key={i}
                className="flex items-center justify-between rounded-lg px-3 py-2 bg-white/[0.02]"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-gold-dim w-5">{i + 1}</span>
                  <span className="text-[13px] font-semibold text-ivory">{row.name}</span>
                </span>
                <span className="font-mono text-[12px] text-gold-soft">
                  {row.correct} / {row.totalDecided} correct
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

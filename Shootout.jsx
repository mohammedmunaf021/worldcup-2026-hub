import { useEffect, useRef, useState } from "react";
import SectionHead from "../components/SectionHead";
import Keeper from "../components/Keeper";
import Goalpost from "../components/Goalpost";
import MatchBall from "../components/MatchBall";
import StadiumBackdrop from "../components/StadiumBackdrop";
import { api, getDeviceId } from "../lib/api";
import { unlock, playWhistle, playGoalCelebration, playSaveThud } from "../lib/sound";

const X_POS = [18, 50, 82]; // percent, left/center/right
const ZONE_LABEL = ["left", "center", "right"];

export default function Shootout() {
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [shooting, setShooting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [celebrating, setCelebrating] = useState(false);
  const [ballX, setBallX] = useState(50);
  const [ballUp, setBallUp] = useState(false);
  const [diveZone, setDiveZone] = useState(null);
  const [ready, setReady] = useState(true);
  const [name, setName] = useState("");
  const [bestLoaded, setBestLoaded] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");
  const timeouts = useRef([]);
  const deviceId = useRef(null);

  useEffect(() => {
    deviceId.current = getDeviceId();
    const savedName = localStorage.getItem("wc26-player-name");
    if (savedName) setName(savedName);

    (async () => {
      try {
        const data = await api.getShootoutBest(deviceId.current);
        if (data?.best) setBest(data.best);
      } catch (e) {
        // no saved best yet, or server unreachable — fine to start fresh
      }
      setBestLoaded(true);
    })();

    return () => timeouts.current.forEach(clearTimeout);
  }, []);

  function shoot(zone) {
    if (shooting) return;
    unlock();
    setShooting(true);
    setFeedback(null);
    setReady(false);
    playWhistle();

    const keeperZone = Math.floor(Math.random() * 3);

    const t0 = setTimeout(() => {
      setBallX(X_POS[zone]);
      setBallUp(true);
      setDiveZone(ZONE_LABEL[keeperZone]);
    }, 250);
    timeouts.current.push(t0);

    const t1 = setTimeout(() => {
      const isGoal = zone !== keeperZone;
      setFeedback(isGoal ? "goal" : "saved");

      if (isGoal) {
        playGoalCelebration();
        setCelebrating(true);
        setScore((s) => s + 1);
        setStreak((st) => {
          const next = st + 1;
          if (next > best) {
            setBest(next);
            submitBest(next);
          }
          return next;
        });
      } else {
        playSaveThud();
        setStreak(0);
      }

      const t2 = setTimeout(() => {
        setBallX(50);
        setBallUp(false);
        setDiveZone(null);
        setFeedback(null);
        setCelebrating(false);
        setReady(true);
        setShooting(false);
      }, 1400);
      timeouts.current.push(t2);
    }, 630);
    timeouts.current.push(t1);
  }

  async function submitBest(value) {
    try {
      await api.submitShootoutScore(deviceId.current, name || "Anonymous", value);
      setSubmitStatus("");
    } catch (e) {
      setSubmitStatus("Couldn't reach the server — your best is still tracked on this device.");
    }
  }

  function handleNameBlur() {
    localStorage.setItem("wc26-player-name", name);
  }

  return (
    <div className="max-w-3xl mx-auto px-5 py-16">
      <SectionHead
        eyebrow="Mini Game"
        title="Penalty Shootout"
        sub="Click a third of the goal to place your shot. The keeper reacts in real time — beat them to score and build a streak."
      />

      <div className="flex flex-wrap items-center justify-center gap-3 mb-8 max-w-sm mx-auto">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={handleNameBlur}
          placeholder="Your name"
          maxLength={40}
          className="flex-1 bg-panel border border-line rounded-full px-4 py-2 text-sm text-ivory placeholder:text-mist outline-none focus:border-gold"
        />
      </div>

      <div className="flex justify-center gap-10 mb-6">
        {[
          ["Score", score],
          ["Streak", streak],
        ].map(([l, v]) => (
          <div key={l} className="text-center">
            <div className="font-score text-4xl text-gold-soft">{v}</div>
            <div className="font-mono text-[10px] text-mist uppercase tracking-widest">{l}</div>
          </div>
        ))}
      </div>

      <div
        className="relative w-full aspect-[2/1] rounded-lg overflow-hidden mb-3 cursor-crosshair"
        style={{ boxShadow: "inset 0 0 90px rgba(0,0,0,0.55)" }}
      >
        <StadiumBackdrop celebrating={celebrating} />

        {/* Pitch stripes */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "repeating-linear-gradient(90deg, transparent 0 9%, #fff 9% 9.4%)",
          }}
        />

        {/* Goal frame + net */}
        <div className="absolute left-[6%] right-[6%] top-[6%] h-[68%]">
          <Goalpost />
          <div
            className="absolute bottom-2 transition-transform duration-300 ease-out"
            style={{
              left: "50%",
              transform: `translateX(-50%) ${
                diveZone === "left"
                  ? "translateX(-78px) rotate(-10deg)"
                  : diveZone === "right"
                  ? "translateX(78px) rotate(10deg)"
                  : ""
              }`,
            }}
          >
            <Keeper diving={diveZone} ready={ready} />
          </div>
        </div>

        {/* Shot zones */}
        {[0, 1, 2].map((z) => (
          <button
            key={z}
            onClick={() => shoot(z)}
            aria-label={`Shoot ${ZONE_LABEL[z]}`}
            disabled={shooting}
            className="absolute top-0 bottom-0 hover:bg-gold/[0.07] transition-colors disabled:cursor-default"
            style={{ left: `${z * 33.333}%`, width: "33.333%" }}
          />
        ))}

        {/* Ball */}
        <div
          className="absolute transition-all ease-out"
          style={{
            left: `${ballX}%`,
            bottom: ballUp ? "58%" : "8%",
            transform: "translateX(-50%)",
            transitionDuration: "380ms",
          }}
        >
          <MatchBall size={24} spinning={ballUp} />
        </div>

        {feedback && (
          <div
            className={`absolute top-4 left-1/2 -translate-x-1/2 font-score text-4xl tracking-wide drop-shadow-lg ${
              feedback === "goal" ? "text-gold-soft" : "text-live"
            }`}
          >
            {feedback === "goal" ? "GOAL!" : "SAVED!"}
          </div>
        )}
      </div>

      <p className="text-center font-mono text-[11px] text-mist mb-2">
        Click left, center, or right of the goal to shoot.
      </p>
      {submitStatus && (
        <p className="text-center font-mono text-[10px] text-live/80 mb-6">{submitStatus}</p>
      )}

      {/* High score — single clean display, no public leaderboard */}
      <div className="rounded-2xl border border-gold/40 bg-gradient-to-b from-gold/[0.08] to-transparent p-8 text-center mt-8">
        <span className="font-mono text-[10px] text-gold-dim uppercase tracking-[0.2em]">
          Personal Best
        </span>
        <div className="font-score text-6xl text-gold-soft mt-2">{bestLoaded ? best : "—"}</div>
        <div className="font-display text-lg text-ivory mt-1">
          {name || "Anonymous"}
        </div>
        <p className="font-mono text-[10px] text-mist mt-3">
          Your best streak, saved to this device and synced to the server.
        </p>
      </div>
    </div>
  );
}

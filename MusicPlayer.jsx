import { useEffect, useState } from "react";
import {
  unlock,
  isUnlocked,
  startAmbient,
  stopAmbient,
  isAmbientPlaying,
  nextTrack,
  getTrackList,
  getCurrentTrackIndex,
} from "../lib/sound";

const TRACKS = getTrackList();

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(getCurrentTrackIndex());
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    // First click anywhere on the site unlocks audio and starts the ambient
    // loop, satisfying "starts when the user clicks any button" while
    // respecting browser autoplay restrictions (which block sound before
    // any user gesture).
    function handleFirstInteraction() {
      if (!isUnlocked()) {
        unlock();
        startAmbient(trackIndex);
        setPlaying(true);
      }
      window.removeEventListener("pointerdown", handleFirstInteraction);
    }
    window.addEventListener("pointerdown", handleFirstInteraction);
    return () => window.removeEventListener("pointerdown", handleFirstInteraction);
  }, [trackIndex]);

  function toggle() {
    unlock();
    if (playing) {
      stopAmbient();
      setPlaying(false);
    } else {
      startAmbient(trackIndex);
      setPlaying(true);
    }
  }

  function skip() {
    unlock();
    const next = nextTrack();
    setTrackIndex(next);
    if (!playing) {
      setPlaying(true);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <div
        className={`flex items-center gap-2 rounded-full border border-line bg-panel/95 backdrop-blur-md shadow-lg transition-all ${
          expanded ? "px-4 py-2.5" : "px-2.5 py-2.5"
        }`}
      >
        <button
          onClick={toggle}
          aria-label={playing ? "Pause music" : "Play music"}
          className="w-8 h-8 rounded-full bg-gold text-pitch flex items-center justify-center shrink-0 hover:bg-gold-soft transition-colors"
        >
          {playing ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <rect x="2" y="1" width="3" height="10" />
              <rect x="7" y="1" width="3" height="10" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <polygon points="2,1 11,6 2,11" />
            </svg>
          )}
        </button>

        {expanded && (
          <>
            <div className="flex flex-col leading-none px-1 min-w-[110px]">
              <span className="font-mono text-[9px] text-mist uppercase tracking-widest">
                {playing ? "Now Playing" : "Paused"}
              </span>
              <span className="text-[12px] font-semibold text-ivory truncate">
                {TRACKS[trackIndex]?.name}
              </span>
            </div>
            <button
              onClick={skip}
              aria-label="Next track"
              className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-ivory shrink-0"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <polygon points="1,1 8,6 1,11" />
                <rect x="9" y="1" width="2" height="10" />
              </svg>
            </button>
          </>
        )}

        <button
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? "Collapse player" : "Expand player"}
          className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-mist shrink-0"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            {expanded ? (
              <path d="M1 6 L5 2 L9 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            ) : (
              <path d="M1 4 L5 8 L9 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}

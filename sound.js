// A small synthesized sound engine built on the Web Audio API.
// No audio files are used — everything here is generated in-browser at
// runtime, which sidesteps both the "no real FIFA audio" constraint and the
// need to ship/host any media files.
//
// Browsers require a user gesture before audio can play, so `unlock()` must
// be called from a click handler before anything else will make sound.

let ctx = null;
let masterGain = null;
let unlocked = false;

function getCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.8;
    masterGain.connect(ctx.destination);
  }
  return ctx;
}

export function unlock() {
  const c = getCtx();
  if (c.state === "suspended") c.resume();
  unlocked = true;
}

export function isUnlocked() {
  return unlocked;
}

function envGain(ctx, attack, decay, peak = 1) {
  const g = ctx.createGain();
  const now = ctx.currentTime;
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(peak, now + attack);
  g.gain.exponentialRampToValueAtTime(0.001, now + attack + decay);
  return g;
}

// Short referee whistle — two quick high tones
export function playWhistle() {
  const c = getCtx();
  [2200, 2600].forEach((freq, i) => {
    const osc = c.createOscillator();
    osc.type = "square";
    osc.frequency.value = freq;
    const g = envGain(c, 0.01, 0.18, 0.18);
    osc.connect(g).connect(masterGain);
    const start = c.currentTime + i * 0.22;
    osc.start(start);
    osc.stop(start + 0.25);
  });
}

// Low brass-like goal horn swell, descending pitch bend at the end
export function playGoalHorn() {
  const c = getCtx();
  const osc = c.createOscillator();
  const osc2 = c.createOscillator();
  osc.type = "sawtooth";
  osc2.type = "square";
  osc.frequency.value = 220;
  osc2.frequency.value = 221; // slight detune for thickness
  const g = c.createGain();
  const now = c.currentTime;
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(0.5, now + 0.05);
  g.gain.setValueAtTime(0.5, now + 0.5);
  g.gain.exponentialRampToValueAtTime(0.001, now + 1.4);
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(160, now + 1.3);
  osc2.frequency.setValueAtTime(221, now);
  osc2.frequency.exponentialRampToValueAtTime(161, now + 1.3);

  const filter = c.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1400;

  osc.connect(filter);
  osc2.connect(filter);
  filter.connect(g).connect(masterGain);
  osc.start(now);
  osc2.start(now);
  osc.stop(now + 1.5);
  osc2.stop(now + 1.5);
}

// Crowd roar — filtered noise burst that swells and fades, for goals/saves
export function playCrowdRoar(intensity = 1) {
  const c = getCtx();
  const duration = 2.2;
  const bufferSize = c.sampleRate * duration;
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.6;
  }
  const noise = c.createBufferSource();
  noise.buffer = buffer;

  const filter = c.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 900;
  filter.Q.value = 0.6;

  const g = c.createGain();
  const now = c.currentTime;
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(0.35 * intensity, now + 0.3);
  g.gain.linearRampToValueAtTime(0.22 * intensity, now + 1.0);
  g.gain.exponentialRampToValueAtTime(0.001, now + duration);

  noise.connect(filter).connect(g).connect(masterGain);
  noise.start(now);
  noise.stop(now + duration);
}

// Soft thud + low murmur for a keeper save (crowd "ohh")
export function playSaveThud() {
  const c = getCtx();
  const osc = c.createOscillator();
  osc.type = "sine";
  osc.frequency.value = 90;
  const g = envGain(c, 0.005, 0.25, 0.6);
  osc.connect(g).connect(masterGain);
  const now = c.currentTime;
  osc.start(now);
  osc.stop(now + 0.3);
  playCrowdRoar(0.35);
}

// Goal celebration: horn + roar together
export function playGoalCelebration() {
  playGoalHorn();
  playCrowdRoar(1);
}

// --- Ambient background music: a slow generative pad loop ---
// Not a real song — a small set of detuned oscillator chords that fade
// in/out, cycling through simple progressions. Loops indefinitely until
// stopped.

const TRACK_PROGRESSIONS = [
  {
    name: "Matchday Morning",
    chords: [
      [196.0, 246.94, 293.66],
      [174.61, 220.0, 261.63],
      [220.0, 277.18, 329.63],
      [196.0, 233.08, 293.66],
    ],
  },
  {
    name: "Stadium Lights",
    chords: [
      [220.0, 261.63, 329.63],
      [196.0, 246.94, 311.13],
      [174.61, 220.0, 277.18],
      [164.81, 207.65, 246.94],
    ],
  },
  {
    name: "Final Whistle",
    chords: [
      [146.83, 184.99, 220.0],
      [164.81, 207.65, 246.94],
      [174.61, 220.0, 261.63],
      [196.0, 246.94, 293.66],
    ],
  },
];

let ambientState = null;
let currentTrackIndex = 0;

export function getTrackList() {
  return TRACK_PROGRESSIONS.map((t, i) => ({ index: i, name: t.name }));
}

export function getCurrentTrackIndex() {
  return currentTrackIndex;
}

export function startAmbient(trackIndex = currentTrackIndex) {
  const c = getCtx();
  currentTrackIndex = trackIndex;
  if (ambientState) {
    stopAmbientInternal();
  }

  const ambientGain = c.createGain();
  ambientGain.gain.value = 0.16;
  ambientGain.connect(masterGain);

  let chordIndex = 0;
  let oscillators = [];
  const chords = TRACK_PROGRESSIONS[trackIndex].chords;

  function playChord() {
    oscillators.forEach((o) => {
      try {
        o.stop(c.currentTime + 2);
      } catch (e) {
        // already stopped
      }
    });
    oscillators = [];

    const chord = chords[chordIndex % chords.length];
    const chordGain = c.createGain();
    const now = c.currentTime;
    chordGain.gain.setValueAtTime(0, now);
    chordGain.gain.linearRampToValueAtTime(1, now + 1.5);
    chordGain.gain.linearRampToValueAtTime(1, now + 5.5);
    chordGain.gain.linearRampToValueAtTime(0, now + 7.5);
    chordGain.connect(ambientGain);

    chord.forEach((freq, i) => {
      const osc = c.createOscillator();
      osc.type = i === 0 ? "sine" : "triangle";
      osc.frequency.value = freq;
      osc.detune.value = (Math.random() - 0.5) * 6;
      osc.connect(chordGain);
      osc.start(now);
      oscillators.push(osc);
    });

    chordIndex++;
  }

  playChord();
  const interval = setInterval(playChord, 7000);

  ambientState = { interval, ambientGain, getOscillators: () => oscillators };
}

export function nextTrack() {
  const next = (currentTrackIndex + 1) % TRACK_PROGRESSIONS.length;
  if (ambientState) {
    startAmbient(next);
  } else {
    currentTrackIndex = next;
  }
  return next;
}

function stopAmbientInternal() {
  if (!ambientState) return;
  clearInterval(ambientState.interval);
  ambientState.getOscillators().forEach((o) => {
    try {
      o.stop();
    } catch (e) {
      // already stopped
    }
  });
  ambientState = null;
}

export function stopAmbient() {
  if (!ambientState) return;
  clearInterval(ambientState.interval);
  const now = getCtx().currentTime;
  const state = ambientState;
  state.ambientGain.gain.linearRampToValueAtTime(0, now + 1.2);
  setTimeout(() => {
    state.getOscillators().forEach((o) => {
      try {
        o.stop();
      } catch (e) {
        // already stopped
      }
    });
  }, 1300);
  ambientState = null;
}

export function isAmbientPlaying() {
  return Boolean(ambientState);
}

export function setMasterVolume(value) {
  if (masterGain) masterGain.gain.value = Math.max(0, Math.min(1, value));
}

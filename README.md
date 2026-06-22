# World Cup 2026 — Atlas & Tracker

A premium, data-rich hub for the 2026 FIFA World Cup: standings, team
profiles, a stadium explorer, real fixture schedule, a Golden Boot tracker,
group predictions with a shared leaderboard, and a penalty shootout game with
its own leaderboard — built on Vite + React + Tailwind v4, talking to a small
companion backend (see `../worldcup-2026-server`).

## This project has two parts

1. **This folder** — the frontend (what people see and click around).
2. **`worldcup-2026-server`** — a small backend API that the frontend calls
   for live-ish fixture data, predictions, and leaderboards. **It needs to be
   running (locally or deployed) for those features to work.** Without it,
   the site still works — standings/scorers/schedule fall back to a static
   snapshot, predictions save to your browser only, and you'll see small
   "couldn't reach the server" notices where relevant.

## Getting started

```bash
npm install
npm run dev      # local dev server, http://localhost:5173
```

By default the frontend looks for the backend at `http://localhost:4000`.
To point it elsewhere (e.g. a deployed backend), copy `.env.example` to `.env`
and set `VITE_API_URL`.

```bash
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## What's "live" here, honestly

- **Standings, fixtures, Golden Boot**: pulled from a real public World Cup
  2026 dataset via the backend, refreshed every 10 minutes — not sub-second,
  but real and clearly timestamped ("Live as of …").
- **Live Match Center**: match status (live/scheduled/finished) is an
  *estimate* derived from kickoff time vs. current time, since the data
  source has no true in-play flag. Goals, scorers, and final scores are real.
- **Predictions leaderboard**: real, shared across everyone using the site,
  scored automatically once a group's results are final.
- **Shootout**: personal best only — no public leaderboard, by design.

See `worldcup-2026-server/README.md` for exactly which data source is used
and why no "real-time" API was wired up (short version: nothing trustworthy
and free exists for this yet).

## A note on originality

The trophy, match ball, and goalkeeper in this project are **original
designs inspired by the World Cup** — not reproductions of FIFA's actual
trophy, the official match ball, or any real player's likeness. Those are
real intellectual property and aren't something this project can copy. The
ambient music and sound effects are synthesized in-browser via the Web Audio
API (`src/lib/sound.js`) rather than using any licensed audio.

## Stack

- **Vite + React 19** — app shell and routing (`react-router-dom`)
- **Tailwind CSS v4** — CSS-first theme tokens in `src/index.css` under `@theme`
- **@react-three/fiber + drei** — the rotating trophy/ball hero (lazy-loaded,
  only downloaded on the homepage)
- **No other external API** — team/stadium/schedule reference data lives in
  `src/data/*.js`; live figures come from the backend

## Project structure

```
src/
  data/        teams.js, stadiums.js, standings.js, schedule.js, players.js
               (static reference data + fallback snapshots)
  lib/         api.js (backend client), useFixtures.js (data hook),
               sound.js (Web Audio synth engine — goal horn, crowd, whistle,
               ambient music loop)
  components/  NavBar, Footer, ScoreTicker, SectionHead, ConfederationDot,
               TrophyScene (3D trophy + ball), Keeper, Goalpost, MatchBall,
               StadiumBackdrop, MusicPlayer
  pages/       Hub, LiveMatchCenter, Standings, Teams, TeamDetail, Schedule,
               Players, Stadiums, StadiumDetail, Predictions, Shootout
```

## Deploying

The frontend is static — deploy `dist/` to Netlify, Vercel, or similar, same
as before. The backend is a long-running Node process and needs separate
hosting (Render free tier works well) — see `worldcup-2026-server/README.md`
for step-by-step instructions. Remember to set `VITE_API_URL` to your
deployed backend's URL and rebuild before redeploying the frontend.

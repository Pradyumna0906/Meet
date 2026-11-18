# const us = forever;

A private, interactive birthday experience. React + TypeScript + Vite + Tailwind v4 + Framer Motion + GSAP ScrollTrigger + Lenis. No backend, no tracking.

## Run locally
```
npm install
npm run dev        # http://localhost:5173  (add --host to open on your phone via your Wi-Fi IP)
npm run build      # static output in dist/
```

## Flow (a K-drama in 6 episodes)
Loading heart → **"now streaming" lock screen** (secret question + countdown) → opening credits (terminal boot, title card, "Starring…") → hero → together-counter →
**Ep 1 The Meeting** (timeline) → **Ep 2 Plot Twist: You** → **Ep 3 Side Quests** (little world, git log, secret terminal `>_`) → **Ep 4 Reasons** (12 flip cards + 100 hearts) →
**Ep 5 The Red Thread** (memory stars → heart + the Rohini line, then the future) → **Ep 6 Open When…** → **Birthday Special** (cake, mic/tap blow-out, fireworks, lanterns, letter + voice note) → final question → end credits (soundtrack, "Season 2: loading…").

The cake, letter and final question unlock on **Dec 10 (Asia/Kolkata)**; before that the special shows a countdown. Everything else stays open year-round.
Test any time: `?birthday=1` (birthday mode) or `?birthday=0` (countdown).

## Edit your content (all in `src/data/`)
| File | What |
|---|---|
| `config.ts` | names, nickname, anniversary date, **secret question/answer/hint**, music + voice-note paths |
| `memories.ts` | timeline (date, photo, title, text) |
| `commits.ts` | the "git log of us" terminal |
| `constellation.ts` | memory stars (positions auto-form a heart) |
| `universe-message.ts` | "You changed my universe" text |
| `world.ts` | little-world cards, "miss me" messages, easter-egg text |
| `songs.ts` | songs (links only, no audio) |
| `reasons12.ts` / `reasons.ts` | 12 flip cards (+bonus) / 100 reasons |
| `future.ts` | future tabs |
| `openWhen.ts` | "Open when…" letters |
| `letter.ts` | the handwritten letter |
| `terminal.ts` | secret-terminal replies |

Everything marked `PLACEHOLDER` is yours to replace. The moon's hidden message is in `src/components/chapters/Hero.tsx`.

## Photos & audio
- Photos: put files in `public/photos/` using the names referenced in the data files (or change the names). Missing photos show a labelled placeholder, never a broken image.
- Music: `public/music/ambient.mp3` (optional; a soft generated pad plays if absent). Starts only after a tap.
- Voice note: `public/audio/voice-note.mp3` (optional; the player is hidden if the file is missing).

## Easter eggs
Type `forever` (secret note) · type `iloveyou` (heart rain) · tap the moon 5× · tap the footer ✦ 7× · open the `>_` terminal (or press `` ` ``) · open the browser console.

## Deploy (Vercel)
1. Push this folder to a **private** GitHub repo. 2. vercel.com → New Project → import it (framework: Vite, defaults are fine). 3. Share the unlisted `*.vercel.app` URL.
Heads-up: the secret gate is a fun lock, not security — the answer is readable in the JS, and anything in `public/` is reachable by URL. Don't upload anything truly private.

## Rollback
`git tag` lists saved versions (`v1-baseline`, `v2-features`, `v3-gate-and-more`). Restore one with `git checkout <tag> -- .`

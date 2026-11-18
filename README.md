# const us = forever;

An interactive birthday experience. React + TypeScript + Vite + Tailwind v4 + Framer Motion + GSAP ScrollTrigger + Lenis.

```
npm install
npm run dev        # develop
npm run build      # production build -> dist/ (deploy anywhere static: Netlify, Vercel, GitHub Pages)
```

## Personalise (all content lives in `src/data/`)
| File | What |
|---|---|
| `config.ts` | names, birthday, tagline, music file, easter-egg word |
| `milestones.ts` | Chapter 2 timeline (date, photo, title, text) |
| `universe-message.ts` | Chapter 3 message |
| `world.ts` | Chapter 4 cards, "miss me" messages, easter-egg text |
| `gallery.ts` | lightbox gallery |
| `reasons.ts` | Chapter 5 — 100 reasons |
| `future-dreams.ts` | Chapter 6 |
| `birthday-letter.ts` | Chapter 7 letter |

Everything marked `PLACEHOLDER` is yours to replace. Put photos in `public/photos/` (names match the data files; missing photos show a labelled placeholder). Put music at `public/music/ambient.mp3` (otherwise a soft generated pad plays).

## Birthday logic
Uses `Asia/Kolkata`. Before Dec 10 the finale shows a countdown; on Dec 10 it switches to birthday mode (cake, mic/tap blow-out, fireworks, envelope letter).
Test: `?birthday=1` forces birthday mode, `?birthday=0` forces the countdown.

## Easter egg
Type `forever` anywhere, or tap the small ✦ in the footer 7 times.

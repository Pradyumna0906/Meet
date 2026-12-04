// ============================================================
//  SITE CONFIG — edit me first ✏️
//  (Other content lives next to this file in src/data/: milestones, reasons, git-commits, etc.)
// ============================================================
export const config = {
  herName: "Prachi",                 // ← EDIT
  nickname: "Meet",                 // what you call her (typewriter + birthday reveal)
  yourName: "Mann",                  // what she calls you — signs the letter + footer
  birthday: { month: 12, day: 10 }, // December 10
  timezone: "Asia/Kolkata",
  anniversaryDate: "2025-08-04",    // 4 August 2025 — "together since"
  tagline: "Some things are written in code. Some things are written in the stars. Ours was written in both.",

  // Secret gate. NOTE: this is a fun lock, not security — the answer is readable in the site's JS.
  secretQuestion: "What are the two of us called, together?",
  secretAnswer: "mannmeet",                                         // case-insensitive, spaces ignored
  secretHint: "Hint: my name for you + your name for me, as one word 💜",

  // Audio. Put files in /public. Missing files are handled gracefully.
  musicFile: "/music/ambient.mp3",        // optional; a gentle generated pad plays if missing
  voiceNoteFile: "/audio/voice-note.mp3", // optional; the voice-note player is hidden if missing

  binaryPortraits: [
    { src: "/photos/portrait-gold.jpg", label: "The golden evening", crop: { x: 0.04, y: 0.01, width: 0.92, height: 0.96 }, focus: { x: 0.62, y: 0.20 } },
    { src: "/photos/portrait-blue.jpg", label: "The blue chapter", crop: { x: 0.04, y: 0.01, width: 0.92, height: 0.96 }, focus: { x: 0.38, y: 0.20 } },
  ],
  easterEggWord: "forever",               // type anywhere → secret message
};

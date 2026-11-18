// ============================================================
//  SITE CONFIG — edit me first ✏️
//  (Other content lives next to this file in src/data/: milestones, reasons, git-commits, etc.)
// ============================================================
export const config = {
  herName: "Her Name",              // ← EDIT
  nickname: "Love",                 // ← EDIT: what you call her (used in the typewriter + birthday reveal)
  yourName: "Your Name",            // ← EDIT: signs the letter + footer
  birthday: { month: 12, day: 10 }, // December 10
  timezone: "Asia/Kolkata",
  anniversaryDate: "2025-01-01",    // ← EDIT (YYYY-MM-DD): "together since" — PLACEHOLDER date
  tagline: "Some things are written in code. Some things are written in the stars. Ours was written in both.",

  // Secret gate. NOTE: this is a fun lock, not security — the answer is readable in the site's JS.
  secretQuestion: "What's the one word that's written in our code?", // ← EDIT
  secretAnswer: "forever",                                         // ← EDIT (case-insensitive)
  secretHint: "Hint: it's the last word of our favourite line… const us = ____;", // ← EDIT

  // Audio. Put files in /public. Missing files are handled gracefully.
  musicFile: "/music/ambient.mp3",        // optional; a gentle generated pad plays if missing
  voiceNoteFile: "/audio/voice-note.mp3", // optional; the voice-note player is hidden if missing

  easterEggWord: "forever",               // type anywhere → secret message
};

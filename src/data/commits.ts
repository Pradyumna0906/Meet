// "Git log of us" terminal. ✏️ Add/replace commits. Keep the funny + sincere mix.
export interface Commit { hash: string; message: string; date: string }
export const gitCommits: Commit[] = [
  { hash: "a1b2c3d", message: "init: first hello (PLACEHOLDER — the day we met)", date: "PLACEHOLDER" },
  { hash: "e4f5a6b", message: "feat: late-night calls, now with 100% more laughing", date: "PLACEHOLDER" },
  { hash: "c7d8e9f", message: "feat: added her to my list of favourite people", date: "PLACEHOLDER" },
  { hash: "1a2b3c4", message: "fix: healed a broken heart (thanks to you)", date: "PLACEHOLDER" },
  { hash: "5d6e7f8", message: "fix: trust issues — resolved, no workaround needed", date: "PLACEHOLDER" },
  { hash: "9a0b1c2", message: "refactor: rebuilt my idea of 'home' around one person", date: "PLACEHOLDER" },
  { hash: "3d4e5f6", message: "feat: our first anniversary (PLACEHOLDER)", date: "PLACEHOLDER" },
  { hash: "7a8b9c0", message: "docs: wrote down every reason I love you (it's 100+)", date: "PLACEHOLDER" },
  { hash: "d1e2f3a", message: "perf: every day with you runs faster than the last", date: "PLACEHOLDER" },
];

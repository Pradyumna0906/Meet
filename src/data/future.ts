// Chapter 6 — Our Future. ✏️ Editable.
export const futureIntro: string[] = [
  "We've already written so many beautiful chapters together.",
  "But our story isn't finished.",
  "There are still places to explore, dreams to chase, sunsets to watch, and countless memories to create.",
  "The best chapters are still ahead of us.",
];

export interface FutureTab { id: string; label: string; items: string[] }
export const futureTabs: FutureTab[] = [
  { id: "places", label: "Places to visit", items: [
    "PLACEHOLDER — a city you both want to see",
    "PLACEHOLDER — a beach, a mountain, a train ride",
    "PLACEHOLDER — somewhere you'd get lost together",
  ]},
  { id: "experiences", label: "Experiences to share", items: [
    "PLACEHOLDER — a concert, a festival, a late-night drive",
    "PLACEHOLDER — cooking something badly together",
    "PLACEHOLDER — watching the sunrise after an all-nighter",
  ]},
  { id: "dreams", label: "Future dreams", items: [
    "PLACEHOLDER — the career you'll build side by side",
    "PLACEHOLDER — the little home you imagine",
    "PLACEHOLDER — the person you want to grow into together",
  ]},
  { id: "promises", label: "Little promises", items: [
    "I promise to listen — really listen.",
    "I promise to choose you on easy days and hard ones.",
    "I promise to keep making you laugh.",
    "PLACEHOLDER — add a promise that is only yours",
  ]},
];

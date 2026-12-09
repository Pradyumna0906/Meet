import { image, video, type MemoryMedia } from "./media";

export interface Milestone {
  id: string;
  date: string;
  title: string;
  description: string;
  media: MemoryMedia;
  tag: string;
}

export const milestones: Milestone[] = [
  {
    id: "m1", tag: "The beginning", date: "Our first chapter", title: "First meet, first interaction",
    description: "The first meeting and the first little interaction that started our story.",
    media: image("first meet first interaction.jpg", "Our first meet and first interaction"),
  },
  {
    id: "m2", tag: "Firsts", date: "02 Jun 2025", title: "Our first unofficial date",
    description: "Our first unofficial date, saved just as it happened.",
    media: image("our first unofficeal date.jpg", "Our first unofficial date"),
  },
  {
    id: "m3", tag: "A night out", date: "A concert memory", title: "Our first concert",
    description: "One of those nights that belongs in the story of us.",
    media: image("first consert.jpg", "Our first concert"),
  },
  {
    id: "m4", tag: "The little things", date: "02 Jun 2025", title: "The moment I started loving you",
    description: "Looking back, this is where I can trace that feeling to.",
    media: image("the moment i started loving you.jpg", "The moment I started loving you"),
  },
  {
    id: "m5", tag: "Festival nights", date: "27 Sep 2025", title: "Our first Love Ratri",
    description: "A bright, lively night—and a moment together in the middle of it all.",
    media: video("VID_20250927_123538_461.mp4", "A festive dance at Love Ratri"),
  },
  {
    id: "m6", tag: "A little drama", date: "10 Dec 2025", title: "A public confession",
    description: "A real-life scene with a little filmy-proposal energy.",
    media: video("a public confession.mp4", "A public confession"),
  },
  {
    id: "m7", tag: "Out and about", date: "11 Dec 2025", title: "The long walk day",
    description: "A day out, a long walk, and a memory worth keeping.",
    media: video("VID_20251211_062324_310.mp4", "A clip from our December outing"),
  },
  {
    id: "m8", tag: "A shared win", date: "30 Apr 2026", title: "Our first win together",
    description: "A shared win at Oriental TechHack 2.0.",
    media: image("our first win.JPG", "Our first win together"),
  },
];

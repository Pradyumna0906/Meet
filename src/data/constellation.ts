import { image, video, type MemoryMedia } from "./media";

export const redThreadQuote = "Of every star in the sky, the moon always returned to Rohini.";

export interface MemoryStar {
  id: string;
  x: number;
  y: number;
  date: string;
  title: string;
  message: string;
  media: MemoryMedia;
}

type Base = Omit<MemoryStar, "x" | "y" | "id">;

const base: Base[] = [
  { date: "The beginning", title: "Our first hello", message: "The first meeting and the first little interaction that started our story.", media: image("first meet first interaction.jpg", "Our first hello") },
  { date: "02 Jun 2025", title: "Our first unofficial date", message: "A first date that still feels like one of our own little milestones.", media: image("our first unofficeal date.jpg", "Our first unofficial date") },
  { date: "A date to remember", title: "Doraemon on the big screen", message: "A movie date, a familiar favorite, and a memory we kept.", media: image("movie date doraemon.jpg", "Our Doraemon movie date") },
  { date: "Late-night calls", title: "A little closer, even from afar", message: "A call that made the night feel a little less far apart.", media: image("late night video call.png", "A late-night video call") },
  { date: "27 Sep 2025", title: "Love Ratri lights", message: "Music, movement, celebration—and a moment together in the middle of it all.", media: image("our first love ratri.jpg", "Our first Love Ratri") },
  { date: "11 Dec 2025", title: "The long walk day", message: "A day out, a long walk, and no need to hurry through it.", media: video("VID_20251211_115728_305.mp4", "A clip from our December outing") },
  { date: "02 Jun 2025", title: "The moment I started loving you", message: "Looking back, this is where I can trace that feeling to.", media: image("the moment i started loving you.jpg", "The moment I started loving you") },
  { date: "30 Apr 2026", title: "Winning together", message: "A shared win is even better when we get to celebrate it together.", media: image("winning togater.JPG", "Winning together with the team") },
];

function heartPoint(i: number, n: number) {
  const t = (i / n) * Math.PI * 2;
  const hx = 16 * Math.pow(Math.sin(t), 3);
  const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return { x: 50 + hx * 2.6, y: 40 - hy * 2.2 };
}

export const memoryStars: MemoryStar[] = base.map((memory, i) => ({
  ...memory,
  id: `s${i + 1}`,
  ...heartPoint(i, base.length),
}));

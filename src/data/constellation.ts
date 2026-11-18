// Memory constellation. ✏️ Add/remove memories (8–12 looks best).
// Star positions are generated automatically along a heart outline, so when she finds them all
// the lines join up into a heart. Photos: /public/photos/star-N.jpg
// Shown when she has found every star. ✏️ Edit freely.
export const redThreadQuote = "Of every star in the sky, the moon always returned to Rohini.";

export interface MemoryStar { id: string; x: number; y: number; date: string; title: string; message: string; photo?: string }
type Base = Omit<MemoryStar, "x" | "y" | "id">;

const base: Base[] = [
  { date: "PLACEHOLDER · date", title: "The first hello", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-1.jpg" },
  { date: "PLACEHOLDER · date", title: "A day we laughed too much", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-2.jpg" },
  { date: "PLACEHOLDER · date", title: "That one walk", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-3.jpg" },
  { date: "PLACEHOLDER · date", title: "Late-night call", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-4.jpg" },
  { date: "PLACEHOLDER · date", title: "When it became official", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-5.jpg" },
  { date: "PLACEHOLDER · date", title: "Our silliest fight", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-6.jpg" },
  { date: "PLACEHOLDER · date", title: "Our first anniversary", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-7.jpg" },
  { date: "PLACEHOLDER · date", title: "Today", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-8.jpg" },
];

function heartPoint(i: number, n: number) {
  const t = (i / n) * Math.PI * 2;
  const hx = 16 * Math.pow(Math.sin(t), 3);
  const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return { x: 50 + hx * 2.6, y: 40 - hy * 2.2 };
}

// Stars are listed in heart order (index order = outline order).
export const memoryStars: MemoryStar[] = base.map((m, i) => ({ ...m, id: `s${i + 1}`, ...heartPoint(i, base.length) }));

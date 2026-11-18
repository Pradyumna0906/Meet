// Memory constellation: each star is a memory. ✏️ Add as many as you like — x/y are percentages (0–100).
export interface MemoryStar { id: string; x: number; y: number; date: string; title: string; message: string; photo?: string }
export const memoryStars: MemoryStar[] = [
  { id: "s1", x: 12, y: 62, date: "PLACEHOLDER · date", title: "The first hello", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-1.jpg" },
  { id: "s2", x: 28, y: 30, date: "PLACEHOLDER · date", title: "A day we laughed too much", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-2.jpg" },
  { id: "s3", x: 44, y: 68, date: "PLACEHOLDER · date", title: "That one walk", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-3.jpg" },
  { id: "s4", x: 58, y: 28, date: "PLACEHOLDER · date", title: "Late-night call", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-4.jpg" },
  { id: "s5", x: 72, y: 60, date: "PLACEHOLDER · date", title: "Our anniversary", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-5.jpg" },
  { id: "s6", x: 88, y: 34, date: "PLACEHOLDER · date", title: "Today", message: "PLACEHOLDER — a memory and what it meant.", photo: "/photos/star-6.jpg" },
];

// Local audio files for the personal soundtrack, shown in story order.
export interface Song {
  title: string;
  file: string;
  why: string;
  color: string;
}

export const soundtrack: Song[] = [
  {
    title: "The First Meet (MULAKAT)",
    file: "/music/the-first-meet-mulakat.wav",
    why: "Our first hello, set to music.",
    color: "#7c4dff",
  },
  {
    title: "The Day I Fell for You",
    file: "/music/the-day-i-fell-for-you.wav",
    why: "Wednesday, 1:25 PM — the moment I realized how I felt.",
    color: "#e86fa3",
  },
  {
    title: "U Are Finally My Beloved Once",
    file: "/music/you-are-finally-my-beloved-once.wav",
    why: "The song that feels like coming home to you.",
    color: "#d9a441",
  },
];

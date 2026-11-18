// "The Soundtrack of Us". ✏️ Add songs. `url` is optional — paste a Spotify/YouTube link (no audio is embedded).
export interface Song { title: string; artist: string; why: string; url?: string; color: string }
export const soundtrack: Song[] = [
  { title: "PLACEHOLDER — Song title", artist: "Artist", why: "The song that was playing when…", color: "#7c4dff" },
  { title: "PLACEHOLDER — Song title", artist: "Artist", why: "The one that reminds me of our first few weeks.", color: "#e86fa3" },
  { title: "PLACEHOLDER — Song title", artist: "Artist", why: "Her favourite, which became ours.", color: "#d9a441" },
  { title: "PLACEHOLDER — Song title", artist: "Artist", why: "The song for late-night calls.", color: "#3f7fd9" },
];

// Timeline milestones. ✏️ Replace every PLACEHOLDER with your real story.
// photo: put images in /public/photos/ and reference as "/photos/first-meeting.jpg".
// If the file is missing, a tasteful placeholder is shown automatically.
export interface Milestone {
  id: string;
  date: string;        // free text, e.g. "14 Feb 2024"
  title: string;
  description: string;
  photo?: string;
  tag: string;         // small label
}

export const milestones: Milestone[] = [
  { id: "m1", tag: "The beginning", date: "PLACEHOLDER · date", title: "The day we first met", description: "PLACEHOLDER — Write about where you were, what she wore, what you noticed first.", photo: "/photos/first-meeting.jpg" },
  { id: "m2", tag: "Hello, world", date: "PLACEHOLDER · date", title: "Our first conversation", description: "PLACEHOLDER — What did you talk about? Who texted first? What made you smile?", photo: "/photos/first-conversation.jpg" },
  { id: "m3", tag: "Milestone", date: "PLACEHOLDER · date", title: "When it became official", description: "PLACEHOLDER — The moment things became 'us'.", photo: "/photos/official.jpg" },
  { id: "m4", tag: "Favourite", date: "PLACEHOLDER · date", title: "A favourite memory", description: "PLACEHOLDER — A day you would replay again and again.", photo: "/photos/favourite.jpg" },
  { id: "m5", tag: "Laughter", date: "PLACEHOLDER · date", title: "That funny moment", description: "PLACEHOLDER — The one you both still laugh about.", photo: "/photos/funny.jpg" },
  { id: "m6", tag: "Special date", date: "PLACEHOLDER · date", title: "A date to remember", description: "PLACEHOLDER — A trip, a dinner, a walk — whatever made it special.", photo: "/photos/special-date.jpg" },
  { id: "m7", tag: "Anniversary", date: "PLACEHOLDER · date", title: "Our first anniversary", description: "PLACEHOLDER — One whole year. How did it feel?", photo: "/photos/anniversary.jpg" },
  { id: "m8", tag: "Little things", date: "PLACEHOLDER · date", title: "An ordinary day that felt special", description: "PLACEHOLDER — Late-night calls, shared playlists, debugging together…", photo: "/photos/ordinary.jpg" },
];

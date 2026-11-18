// "Open when…" time capsule. ✏️ Write one real letter per situation.
export interface CapsuleLetter { id: string; label: string; emoji: string; text: string }
export const capsuleTitle = "Open this when you need a little extra love.";
export const capsule: CapsuleLetter[] = [
  { id: "sad", label: "When you're sad", emoji: "🌧️", text: "PLACEHOLDER — Write the letter you'd want her to read on a heavy day." },
  { id: "miss", label: "When you miss me", emoji: "💌", text: "PLACEHOLDER — Tell her where you are in your heart when she misses you." },
  { id: "stress", label: "When you're stressed about studies", emoji: "📚", text: "PLACEHOLDER — Remind her she is more than a grade, and that you believe in her." },
  { id: "doubt", label: "When you doubt yourself", emoji: "🌱", text: "PLACEHOLDER — List the things you see in her that she forgets." },
  { id: "smile", label: "When you need a smile", emoji: "😊", text: "PLACEHOLDER — A joke, an inside reference, something that always works." },
  { id: "us", label: "When you want to remember us", emoji: "✨", text: "PLACEHOLDER — Your favourite memory of the two of you, retold." },
];

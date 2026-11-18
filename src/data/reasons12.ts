// 12 flip cards (+ a bonus 13th that unlocks when all 12 are opened). ✏️ Edit text; icons: heart|smile|ear|sun|shield|sparkles|star|coffee|music|moon|hand|flame
export interface Reason12 { icon: string; title: string; text: string }
export const reasons12: Reason12[] = [
  { icon: "smile", title: "Your smile", text: "It resets my whole day. No patch notes needed." },
  { icon: "ear", title: "You listen", text: "Even to my nonsense — especially to my nonsense." },
  { icon: "shield", title: "You're my safe place", text: "With you I never have to pretend." },
  { icon: "sun", title: "Ordinary days", text: "You make a plain Tuesday feel like a highlight." },
  { icon: "heart", title: "Your kindness", text: "Quiet, constant, and never for show." },
  { icon: "sparkles", title: "Your little expressions", text: "I could read your face like my favourite book." },
  { icon: "star", title: "You believe in me", text: "Even on days I forget how." },
  { icon: "coffee", title: "Easy silence", text: "We can say nothing and it still feels like a conversation." },
  { icon: "music", title: "Your laugh", text: "My favourite sound. Higher priority than any alarm." },
  { icon: "moon", title: "You stayed", text: "Through the late nights, the bad moods, the deadlines." },
  { icon: "hand", title: "You make me gentler", text: "With the world, and with myself." },
  { icon: "flame", title: "Simply you", text: "No reason needed. Just because you're you." },
];
export const bonusReason = { icon: "heart", title: "Bonus: 13th reason", text: "Because I get to love you tomorrow too. And the day after that. (PLACEHOLDER — make it yours.)" };

// Chapter 4 — Our Little World cards + the "Click when you miss me" messages. ✏️ Editable.
export interface WorldCard {
  id: string;
  title: string;
  icon: "laugh" | "image" | "sparkles" | "smile" | "zap" | "message" | "heart";
  hint: string;
  items: string[];
  photos?: string[]; // only used by the "favourite pictures" card
}

export const worldCards: WorldCard[] = [
  { id: "jokes", title: "Our Inside Jokes", icon: "laugh", hint: "tap to decode", items: [
    "PLACEHOLDER — an inside joke only you two understand",
    "PLACEHOLDER — a phrase that makes her laugh instantly",
    "PLACEHOLDER — a nickname and its origin story",
  ]},
  { id: "pictures", title: "Our Favourite Pictures", icon: "image", hint: "tap to peek", items: [
    "PLACEHOLDER — caption for photo one",
    "PLACEHOLDER — caption for photo two",
    "PLACEHOLDER — caption for photo three",
  ], photos: ["/photos/fav-1.jpg", "/photos/fav-2.jpg", "/photos/fav-3.jpg"] },
  { id: "remind", title: "Things That Remind Me of You", icon: "sparkles", hint: "tap to see", items: [
    "PLACEHOLDER — a song that is secretly 'her song'",
    "PLACEHOLDER — a smell, a place, a colour",
    "PLACEHOLDER — a random thing that makes you think of her",
  ]},
  { id: "fights", title: "Our Silly Fights", icon: "zap", hint: "tap to review the case", items: [
    "PLACEHOLDER — the silliest thing you ever argued about",
    "PLACEHOLDER — who was actually right (it was her)",
    "PLACEHOLDER — how it ended (probably with laughing)",
  ]},
  { id: "funny", title: "Our Funny Moments", icon: "smile", hint: "tap to relive", items: [
    "PLACEHOLDER — the time something went hilariously wrong",
    "PLACEHOLDER — a misunderstanding that became a legend",
    "PLACEHOLDER — a bug in real life",
  ]},
  { id: "talks", title: "Our Conversations", icon: "message", hint: "tap to open", items: [
    "PLACEHOLDER — a late-night conversation you'll never forget",
    "PLACEHOLDER — a message she sent that you saved",
    "PLACEHOLDER — something she said that stayed with you",
  ]},
  { id: "love", title: "Things I Love About You", icon: "heart", hint: "tap to know", items: [
    "PLACEHOLDER — the way she laughs",
    "PLACEHOLDER — the way she cares",
    "PLACEHOLDER — the way she makes ordinary days feel special",
  ]},
];

// "CLICK WHEN YOU MISS ME" — random every click.
export const missYouMessages: string[] = [
  "I'm right here. Always a thought away. 💜",
  "Close your eyes. Take a breath. I'm smiling because of you.",
  "Missing you is just love with nowhere to go yet.",
  "Whatever today looks like, you're doing beautifully.",
  "If I could, I'd pause every busy day just to sit next to you.",
  "You are my favourite notification.",
  "Somewhere, someone is thinking of you. It's me. It's always me.",
  "Distance is only a temporary exception. Our love has no try/catch for goodbye.",
  "You're my safe place — even through a screen.",
  "Hold on to this: you are deeply, quietly, endlessly loved.",
  "I miss you too. Let's make the next hug count.",
  "Fun fact: my best moments all have you in the background.",
  "Drink some water, smile a little, and know that I'm proud of you.",
  "You are the reason ordinary Tuesdays feel like small celebrations.",
  "No matter the timezone, my heart's local time is you.",
];

// Easter egg secret
export const easterEgg = {
  title: "You found it 🌌",
  body: "PLACEHOLDER — a secret note that only the curious find. Write something tiny and tender here.",
};

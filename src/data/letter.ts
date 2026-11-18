// The letter (handwritten reveal). ✏️ Editable — write it in your own voice.
import { config } from "./config";

export const birthdayLetter = {
  greeting: `My dearest ${config.herName},`,
  paragraphs: [
    "I don't know if you realize this, but you came into my life when I had almost forgotten what it felt like to trust someone, to smile without pretending, and to look forward to tomorrow.",
    "You never had to fix me. You simply made me feel that love could be gentle, and safe, and beautiful again. Thank you for helping me trust again.",
    "PLACEHOLDER — Add a memory from this past year that you'll never forget, and what it meant to you.",
    "PLACEHOLDER — Add what you wish for her this birthday: peace, laughter, big dreams coming true.",
    "Somewhere along the way, you became my favourite part of every day. I'm so lucky to love you.",
  ],
  closing: "Forever yours,",
  signature: config.yourName,
  ps: "P.S. PLACEHOLDER — one last tiny secret or inside joke.",
};

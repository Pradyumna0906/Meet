// Chapter 7 — the birthday letter. Use blank lines between paragraphs. ✏️ Editable.
import { config } from "./config";

export const birthdayLetter = {
  greeting: `My dearest ${config.herName},`,
  paragraphs: [
    "Happy Birthday. Today the world got the person who made mine softer, warmer and so much more fun.",
    "PLACEHOLDER — Write what this past year has meant to you. A memory, a thank-you, a moment you're proud of her for.",
    "PLACEHOLDER — Write what you hope for her this year: peace, laughter, big dreams coming true.",
    "Thank you for being exactly who you are. I'm so lucky to love you.",
  ],
  closing: "Forever yours,",
  signature: config.yourName,
  ps: "P.S. PLACEHOLDER — one last tiny secret or inside joke.",
};

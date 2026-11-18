import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { birthdayLetter as L } from "../../data/birthday-letter";

/** Interactive envelope that opens to reveal the personalised birthday letter. */
export default function Envelope({ onOpen }: { onOpen?: () => void }) {
  const [open, setOpen] = useState(false);
  const [letter, setLetter] = useState(false);

  const toggle = () => {
    if (open) return;
    setOpen(true); onOpen?.();
    setTimeout(() => setLetter(true), 1100);
  };

  return (
    <div className="mx-auto w-full max-w-xl px-2">
      <AnimatePresence mode="wait">
        {!letter ? (
          <motion.button key="env" onClick={toggle} aria-label="Open the secret letter" exit={{ opacity: 0, y: 20, scale: 0.95 }} whileHover={{ y: -4 }}
            className="relative mx-auto block h-44 w-72 sm:h-52 sm:w-80" style={{ perspective: 800 }}>
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#4a2c82] to-[#2a1458] shadow-2xl shadow-black/60" />
            <motion.div animate={open ? { y: -80, opacity: 1 } : { y: 0 }} transition={{ duration: 0.9, delay: 0.5 }}
              className="absolute inset-x-4 top-3 h-32 rounded bg-[#f6f0e6]" />
            <div className="absolute inset-0 overflow-hidden rounded-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-[#5b3a9c] to-[#34196a]" style={{ clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)", opacity: 0.0 }} />
              <div className="absolute inset-0" style={{ clipPath: "polygon(0 100%, 50% 45%, 100% 100%)", background: "linear-gradient(to top,#3a1d78,#5a3aa0)" }} />
              <div className="absolute inset-0" style={{ clipPath: "polygon(0 0, 0 100%, 50% 48%)", background: "#47267f" }} />
              <div className="absolute inset-0" style={{ clipPath: "polygon(100% 0, 100% 100%, 50% 48%)", background: "#4d2b88" }} />
            </div>
            <motion.div animate={{ rotateX: open ? 180 : 0 }} transition={{ duration: 0.8 }}
              className="absolute inset-x-0 top-0 h-[55%] origin-top" style={{ transformStyle: "preserve-3d", zIndex: open ? 0 : 2 }}>
              <div className="h-full w-full bg-gradient-to-b from-[#6a46b0] to-[#55338f]" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", backfaceVisibility: "hidden" }} />
            </motion.div>
            {!open && (
              <span className="absolute left-1/2 top-[48%] z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 animate-pulse items-center justify-center rounded-full bg-gradient-to-br from-gold to-rose text-lg shadow-lg">♥</span>
            )}
            {!open && <span className="absolute -bottom-9 left-0 right-0 font-mono text-[11px] uppercase tracking-[.25em] text-gold/80">tap to open</span>}
          </motion.button>
        ) : (
          <motion.article key="letter" initial={{ opacity: 0, y: 40, rotate: -1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1 }}
            className="rounded-2xl bg-[#f6f0e6] p-7 text-[#3a2a55] shadow-2xl shadow-black/50 sm:p-10">
            <p className="font-serif text-2xl italic">{L.greeting}</p>
            <div className="mt-5 space-y-4 font-serif text-lg leading-relaxed sm:text-xl">
              {L.paragraphs.map((p, i) => (
                <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.7, duration: 0.8 }}>{p}</motion.p>
              ))}
            </div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 + L.paragraphs.length * 0.7 }} className="mt-6">
              <p className="font-serif text-lg italic">{L.closing}</p>
              <p className="font-serif text-2xl">{L.signature} ♥</p>
              {L.ps && <p className="mt-4 text-sm italic opacity-70">{L.ps}</p>}
            </motion.div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}

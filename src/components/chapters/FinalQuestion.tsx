import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { config } from "../../data/config";
import { fx } from "../../lib/fx";

const NO_TEXTS = ["No", "Are you sure?", "Really?", "Think again 🥺", "Pretty please?", "Last chance…", "Yes"];

/** "Will you keep being my person?" — No dodges, Yes grows. */
export default function FinalQuestion() {
  const [tries, setTries] = useState(0);
  const [yes, setYes] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const box = useRef<HTMLDivElement>(null);

  const noIsYes = tries >= NO_TEXTS.length - 1;
  const dodge = () => {
    if (noIsYes) return;
    setTries((t) => t + 1);
    const w = box.current?.clientWidth ?? 300;
    setPos({ x: (Math.random() - 0.5) * Math.min(w - 120, 260), y: (Math.random() - 0.5) * 120 });
  };
  const sayYes = () => {
    setYes(true);
    fx("hearts"); fx("confetti"); fx("fireworks");
    for (let i = 0; i < 5; i++) setTimeout(() => fx("hearts"), i * 900);
  };

  return (
    <section id="final" className="relative z-10 flex min-h-[80svh] flex-col items-center justify-center px-6 py-24 text-center">
      <AnimatePresence mode="wait">
        {!yes ? (
          <motion.div key="q" exit={{ opacity: 0, scale: 0.9 }} className="w-full max-w-md">
            <p className="chapter-label">// one last question</p>
            <h2 className="h-serif text-gold-grad mt-4 text-4xl sm:text-5xl">Will you keep being my person?</h2>
            <div ref={box} className="relative mt-12 flex min-h-[10rem] items-center justify-center gap-4">
              <motion.button onClick={sayYes} animate={{ scale: 1 + tries * 0.18 }} className="glow-btn !px-8 !py-3 !text-sm" style={{ zIndex: 2 }}>Yes</motion.button>
              <motion.button onClick={noIsYes ? sayYes : dodge} onMouseEnter={dodge} onTouchStart={(e) => { if (!noIsYes) { e.preventDefault(); dodge(); } }}
                animate={{ x: pos.x, y: pos.y }} transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="rounded-full border border-white/20 px-6 py-3 font-mono text-xs uppercase tracking-wider text-lavender/80">
                {NO_TEXTS[Math.min(tries, NO_TEXTS.length - 1)]}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="a" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }} className="w-full max-w-md">
            <h2 className="h-serif text-gold-grad text-5xl italic sm:text-6xl">Always. ❤️</h2>
            <p className="h-serif mt-6 text-2xl italic text-white">Then it's settled — the best chapters are still ahead of us.</p>
            <div className="mt-12" role="progressbar" aria-label="Next chapter loading" aria-valuetext="loading, never finishes">
              <p className="font-mono text-xs text-lavender/70">Next chapter: loading...</p>
              <div className="mx-auto mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                {/* Slows down forever and never reaches 100% */}
                <motion.div initial={{ width: "0%" }} animate={{ width: "99%" }} transition={{ duration: 40, ease: [0.05, 0.6, 0.2, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-gold via-rose to-lavender" />
              </div>
            </div>
            <p className="mt-20 font-hand text-2xl text-lavender/80">Made with love, and a lot of code, by {config.yourName}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

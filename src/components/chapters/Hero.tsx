import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { config } from "../../data/config";
import { prefersReducedMotion } from "../../lib/utils";
import { fx } from "../../lib/fx";
import SkyLayers from "../ui/SkyLayers";

/** First screen after entering: typewriter greeting, title, tagline, tappable moon (easter egg). */
export default function Hero() {
  const full = `Hey ${config.nickname}... I made something for you.`;
  const [n, setN] = useState(prefersReducedMotion() ? full.length : 0);
  const [moonTaps, setMoonTaps] = useState(0);
  const [moonMsg, setMoonMsg] = useState(false);

  useEffect(() => {
    fx("hearts");
    if (n >= full.length) return;
    const id = setInterval(() => setN((v) => (v >= full.length ? v : v + 1)), 85);
    return () => clearInterval(id);
  }, []); // eslint-disable-line

  const tapMoon = (e: React.MouseEvent) => {
    fx("sparkle", e.clientX, e.clientY);
    setMoonTaps((t) => {
      if (t + 1 >= 5) { setMoonMsg(true); setTimeout(() => setMoonMsg(false), 6000); return 0; }
      return t + 1;
    });
  };

  return (
    <section className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
      <SkyLayers />
      <button onClick={tapMoon} aria-label="The moon" className="absolute right-6 top-20 h-12 w-12 rounded-full transition hover:scale-110 sm:right-16 sm:top-24">
        <span className="block h-full w-full rounded-full" style={{ background: "radial-gradient(circle at 35% 35%, #fff8e1, #e8c98a 60%, #b48f4f)", boxShadow: "0 0 40px rgba(232,201,138,.55)" }} />
        <span className="absolute -right-1 -top-1 h-11 w-11 rounded-full bg-midnight" style={{ transform: "translate(25%,-10%)", background: "#120a34" }} />
      </button>
      <AnimatePresence>
        {moonMsg && (
          <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status"
            className="font-hand glass absolute right-5 top-36 max-w-[14rem] rounded-2xl p-4 text-xl text-gold sm:right-14 sm:top-40">
            I'd still pick you if you were on the dark side of the moon. 🌙 {/* ← EDIT in Hero.tsx */}
          </motion.p>
        )}
      </AnimatePresence>

      <p className="font-hand min-h-[2.5rem] text-3xl text-rose sm:text-4xl" aria-label={full}>
        {full.slice(0, n)}<span className="ml-0.5 inline-block w-[2px] animate-pulse bg-rose align-middle" style={{ height: "1em" }} />
      </p>

      <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1.4 }}
        className="h-serif text-gold-grad mt-10 text-[2.4rem] sm:text-6xl md:text-7xl">
        <span className="font-mono text-[0.78em]"><span className="text-lavender/80">const</span> us = <span className="font-serif italic">forever</span>;</span>
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1.4 }}
        className="h-serif mt-6 max-w-xl text-xl italic text-lavender/90 sm:text-2xl">{config.tagline}</motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 1 }} className="absolute bottom-8 flex flex-col items-center gap-1 text-lavender/60">
        <span className="font-mono text-[10px] tracking-[.3em]">SCROLL</span>
        <ChevronDown className="animate-bounce" size={18} />
      </motion.div>
    </section>
  );
}

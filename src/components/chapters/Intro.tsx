import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { music } from "../../lib/audio";
import { prefersReducedMotion } from "../../lib/utils";
import { config } from "../../data/config";

const LINES: { text: string; status?: string; delay: number }[] = [
  { text: "Initializing something special...", delay: 500 },
  { text: "Loading memories...", status: "SUCCESS", delay: 1200 },
  { text: "Loading smiles...", status: "SUCCESS", delay: 1000 },
  { text: "Loading our little moments...", status: "SUCCESS", delay: 1000 },
  { text: "Loading little fights...", status: "SUCCESS", delay: 1000 },
  { text: "Loading endless love...", status: "SUCCESS", delay: 1100 },
  { text: "System successfully initialized.", delay: 900 },
];

export default function Intro({ onEnter }: { onEnter: () => void }) {
  const fast = prefersReducedMotion();
  const [shown, setShown] = useState(fast ? LINES.length : 0);
  const [detected, setDetected] = useState(fast);
  const [ready, setReady] = useState(fast);

  useEffect(() => {
    if (fast) return;
    let i = 0; let t: number;
    const next = () => {
      if (i < LINES.length) { setShown(++i); t = window.setTimeout(next, LINES[i - 1].delay); }
      else { setDetected(true); t = window.setTimeout(() => setReady(true), 1600); }
    };
    t = window.setTimeout(next, 900);
    return () => clearTimeout(t);
  }, [fast]);

  const enter = () => { music.start(); onEnter(); };

  return (
    <motion.section className="relative z-10 flex min-h-[100svh] flex-col items-center justify-end px-5 pb-[8svh] sm:justify-center sm:pb-0"
      exit={{ opacity: 0, scale: 1.08, filter: "blur(12px)" }} transition={{ duration: 1.1 }}>
      <div className="w-full max-w-md font-mono text-[12px] leading-relaxed sm:text-[13px]" aria-live="polite">
        <div className="glass rounded-2xl p-5 sm:p-6" style={{ background: "rgba(10,5,35,.55)" }}>
          <div className="mb-4 flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-rose/70" /><span className="h-2.5 w-2.5 rounded-full bg-gold/70" /><span className="h-2.5 w-2.5 rounded-full bg-lavender/70" />
          </div>
          {LINES.slice(0, shown).map((l, i) => (
            <motion.p key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="text-lavender/90">
              <span className="text-gold">&gt; </span>{l.text}
              {l.status && <span className="ml-1 text-emerald-300/90">{l.status}</span>}
            </motion.p>
          ))}
          {detected && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="mt-4 border-t border-white/10 pt-4">
              <p className="text-rose">One special person detected.</p>
              <p className="mt-2 text-lavender/90">Identity: <span className="text-white">YOU ❤️</span></p>
              <p className="text-lavender/90">Status: <span className="text-gold">IRREPLACEABLE</span></p>
            </motion.div>
          )}
          {!detected && <span className="mt-1 inline-block h-3.5 w-2 animate-pulse bg-gold/80" />}
        </div>
      </div>

      {ready && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} className="mt-8 text-center">
          <p className="font-mono text-2xl text-gold-grad sm:text-4xl"><span className="text-lavender/80">const</span> us = <span className="font-serif italic">forever</span>;</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[.3em] text-lavender/70">Starring {config.herName} &amp; {config.yourName}</p>
        </motion.div>
      )}
      <div className="mt-6 h-16">
        {ready && (
          <motion.button initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
            onClick={enter} className="glow-btn">
            Enter our universe
          </motion.button>
        )}
      </div>
    </motion.section>
  );
}

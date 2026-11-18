import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { futureIntro, futureTabs } from "../../data/future-dreams";
import ChapterHeader from "../ui/ChapterHeader";
import Reveal from "../ui/Reveal";

// Constellation path between the two "us" stars. Coordinates in a 400x220 viewBox.
const STAR_A = { x: 40, y: 150 }, STAR_B = { x: 360, y: 70 };
const MID = [{ x: 105, y: 110 }, { x: 170, y: 150 }, { x: 235, y: 90 }, { x: 300, y: 125 }];
const PATH = [STAR_A, ...MID, STAR_B];
const d = PATH.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");

function Constellation() {
  return (
    <motion.svg viewBox="0 0 400 220" className="mx-auto w-full max-w-2xl overflow-visible" role="img" aria-label="Two stars connected by a constellation"
      initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -15% 0px" }}>
      <defs>
        <radialGradient id="starGlow"><stop offset="0%" stopColor="#fff" /><stop offset="40%" stopColor="#f2a6c4" stopOpacity=".7" /><stop offset="100%" stopColor="#f2a6c4" stopOpacity="0" /></radialGradient>
        <linearGradient id="lineGrad" x1="0" x2="1"><stop offset="0" stopColor="#e8c98a" /><stop offset="1" stopColor="#c9b6ff" /></linearGradient>
      </defs>
      <motion.path d={d} fill="none" stroke="url(#lineGrad)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
        variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 0.9, transition: { duration: 4, delay: 0.8, ease: "easeInOut" } } }} />
      {MID.map((p, i) => (
        <motion.circle key={i} cx={p.x} cy={p.y} r="2.2" fill="#fff"
          variants={{ hidden: { opacity: 0, scale: 0 }, show: { opacity: 1, scale: 1, transition: { delay: 1.2 + i * 0.7 } } }} />
      ))}
      {[STAR_A, STAR_B].map((p, i) => (
        <motion.g key={i} variants={{ hidden: { opacity: 0, scale: 0 }, show: { opacity: 1, scale: 1, transition: { delay: i * 0.4, duration: 1.2 } } }} style={{ transformOrigin: `${p.x}px ${p.y}px`, transformBox: "fill-box" }}>
          <motion.circle cx={p.x} cy={p.y} r="22" fill="url(#starGlow)" animate={{ r: [18, 26, 18] }} transition={{ duration: 3, repeat: Infinity, delay: i * 1.2 }} />
          <circle cx={p.x} cy={p.y} r="4" fill="#fff" />
          <text x={p.x} y={p.y + 30} textAnchor="middle" fill="#c9b6ff" fontSize="9" fontFamily="JetBrains Mono, monospace">{i === 0 ? "you" : "me"}</text>
        </motion.g>
      ))}
    </motion.svg>
  );
}

export default function Future() {
  const [tab, setTab] = useState(futureTabs[0].id);
  const active = futureTabs.find((t) => t.id === tab)!;

  return (
    <section id="future" className="relative z-10 py-24 md:py-32">
      <ChapterHeader no="06" kicker="our future" title="Our Future" />
      <Constellation />
      <div className="mx-auto mt-14 max-w-2xl space-y-5 px-6 text-center">
        {futureIntro.map((t, i) => (
          <Reveal key={i} delay={0.05}><p className={`h-serif text-2xl italic leading-snug sm:text-3xl ${i === futureIntro.length - 1 ? "text-gold-grad" : "text-lavender/90"}`}>{t}</p></Reveal>
        ))}
      </div>

      <Reveal className="mx-auto mt-16 max-w-2xl px-5">
        <div role="tablist" aria-label="Our future" className="flex flex-wrap justify-center gap-2">
          {futureTabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
              className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition ${tab === t.id ? "border-gold bg-gold/15 text-white" : "border-white/15 text-lavender/70 hover:text-white"}`}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="glass mt-6 min-h-[12rem] rounded-3xl p-6 sm:p-8" role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.ul key={active.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
              {active.items.map((it, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex gap-3 text-base text-lavender/90">
                  <span className="text-gold">✦</span>{it}
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { memoryStars } from "../../data/constellation";
import ChapterHeader from "../ui/ChapterHeader";
import Photo from "../ui/Photo";

/** A galaxy where every star is a memory. Tap one to open it. */
export default function MemoryStars() {
  const [active, setActive] = useState<string | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const star = memoryStars.find((s) => s.id === active);
  const pts = memoryStars.map((s) => `${s.x},${s.y}`).join(" ");

  const pick = (id: string) => { setActive(id); setSeen((v) => new Set(v).add(id)); };

  return (
    <section id="stars" className="relative z-10 py-20 md:py-28">
      <ChapterHeader no="02·b" kicker="memory constellation" title="Every Star Is a Memory" sub="Tap a star. Light them all." />
      <div className="relative mx-auto aspect-[4/5] w-[calc(100%-2.5rem)] max-w-4xl overflow-hidden rounded-3xl border border-white/10 sm:aspect-[16/9]"
        style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(124,77,255,.18), rgba(10,5,35,.6))" }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <motion.polyline points={pts} fill="none" stroke="rgba(201,182,255,.35)" strokeWidth="0.25" vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 3 }} />
        </svg>
        {memoryStars.map((s, i) => (
          <motion.button key={s.id} aria-label={`Memory: ${s.title}`} onClick={() => pick(s.id)}
            initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.3, type: "spring" }}
            whileHover={{ scale: 1.4 }} className="absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}>
            <span className="absolute h-8 w-8 animate-pulse rounded-full" style={{ background: seen.has(s.id) ? "radial-gradient(#e8c98a88,transparent 70%)" : "radial-gradient(#f2a6c488,transparent 70%)", animationDelay: `${i * 0.4}s` }} />
            <span className={`h-2.5 w-2.5 rounded-full ${seen.has(s.id) ? "bg-gold" : "bg-white"}`} style={{ boxShadow: "0 0 10px #fff" }} />
          </motion.button>
        ))}
      </div>
      <p className="mt-4 text-center font-mono text-xs tracking-widest text-gold/80">{seen.size} / {memoryStars.length} stars lit</p>

      <AnimatePresence>
        {star && (
          <motion.div role="dialog" aria-modal="true" aria-label={star.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-[#05020f]/75 p-5 backdrop-blur-sm" onClick={() => setActive(null)}>
            <motion.div initial={{ scale: 0.7, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", stiffness: 190, damping: 18 }}
              onClick={(e) => e.stopPropagation()} className="glass max-h-[90svh] w-full max-w-sm overflow-y-auto rounded-3xl p-5">
              <div className="bg-[#f6f0e6] p-2 pb-6 shadow-xl"><Photo src={star.photo} alt={star.title} className="aspect-square w-full" label={`PHOTO · ${star.title}`} /></div>
              <p className="chapter-label mt-4 !text-[10px]">{star.date}</p>
              <h3 className="h-serif mt-1 text-2xl text-white">{star.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-lavender/85">{star.message}</p>
              <button onClick={() => setActive(null)} className="mt-4 font-mono text-xs text-gold">close ✕</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

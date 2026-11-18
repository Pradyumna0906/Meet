import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, X } from "lucide-react";
import { reasons } from "../../data/reasons";
import ChapterHeader from "../ui/ChapterHeader";
import Burst, { type BurstHandle } from "../ui/Burst";

export default function Reasons() {
  const [current, setCurrent] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const burst = useRef<BurstHandle>(null);

  const open = (i: number, e: React.MouseEvent) => {
    setCurrent(i);
    setSeen((s) => new Set(s).add(i));
    burst.current?.sparkle(e.clientX, e.clientY);
  };

  return (
    <section id="reasons" className="relative z-10 py-24 md:py-32">
      <Burst ref={burst} />
      <ChapterHeader no="05" kicker="100 reasons" title={`${reasons.length} Reasons`} sub="Why I love you — one tiny heart at a time." />
      <p className="mb-8 text-center font-mono text-xs tracking-widest text-gold/80" aria-live="polite">
        {seen.size.toString().padStart(2, "0")} / {reasons.length} discovered
      </p>

      <div className="mx-auto grid max-w-4xl grid-cols-5 gap-2 px-5 sm:grid-cols-8 sm:gap-3 md:grid-cols-10">
        {reasons.map((_, i) => {
          const isSeen = seen.has(i);
          return (
            <motion.button key={i} aria-label={`Reason ${i + 1}${isSeen ? " (opened)" : ""}`}
              initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "0px 0px -5% 0px" }}
              transition={{ delay: (i % 10) * 0.04 + Math.floor(i / 10) * 0.02, type: "spring", stiffness: 220, damping: 16 }}
              whileHover={{ scale: 1.18 }} whileTap={{ scale: 0.9 }} onClick={(e) => open(i, e)}
              className="relative flex aspect-square items-center justify-center rounded-xl border transition-colors"
              style={{
                borderColor: isSeen ? "rgba(232,201,138,.6)" : "rgba(255,255,255,.12)",
                background: isSeen ? "rgba(232,201,138,.14)" : "rgba(255,255,255,.05)",
                boxShadow: isSeen ? "0 0 14px rgba(232,201,138,.3)" : undefined,
              }}>
              <Heart size={18} strokeWidth={1.5} className={isSeen ? "fill-gold/70 text-gold" : "text-rose/80"} />
              <span className="absolute bottom-0.5 right-1 font-mono text-[8px] text-white/40">{i + 1}</span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {current !== null && (
          <motion.div role="dialog" aria-modal="true" aria-label={`Reason ${current + 1}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-[#05020f]/70 p-5 backdrop-blur-sm" onClick={() => setCurrent(null)}>
            <motion.div initial={{ scale: 0.8, y: 30, rotate: -2 }} animate={{ scale: 1, y: 0, rotate: 0 }} exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }} onClick={(e) => e.stopPropagation()}
              className="glass relative w-full max-w-md rounded-3xl p-8 text-center">
              <button aria-label="Close" onClick={() => setCurrent(null)} className="absolute right-3 top-3 p-2 text-lavender/60 hover:text-white"><X size={18} /></button>
              <p className="chapter-label">{`reason_${String(current + 1).padStart(3, "0")}`}</p>
              <p className="h-serif mt-5 text-2xl italic leading-snug text-white sm:text-3xl">{reasons[current]}</p>
              <div className="mt-6 flex justify-center gap-3">
                <button onClick={() => setCurrent((c) => (c! - 1 + reasons.length) % reasons.length)} className="font-mono text-xs text-lavender/70 hover:text-white">← prev</button>
                <span className="text-white/20">|</span>
                <button onClick={(e) => { const n = (current + 1) % reasons.length; setSeen((s) => new Set(s).add(n)); setCurrent(n); burst.current?.sparkle(e.clientX, e.clientY); }} className="font-mono text-xs text-lavender/70 hover:text-white">next →</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

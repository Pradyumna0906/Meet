import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, X } from "lucide-react";
import { capsule, capsuleTitle } from "../../data/openWhen";
import ChapterHeader from "../ui/ChapterHeader";
import Reveal from "../ui/Reveal";

export default function Capsule() {
  const [open, setOpen] = useState<string | null>(null);
  const letter = capsule.find((c) => c.id === open);
  return (
    <section id="capsule" className="relative z-10 py-20 md:py-28">
      <ChapterHeader no="06·b" kicker="time capsule" title="Open When…" sub={capsuleTitle} />
      <div className="mx-auto grid max-w-3xl gap-3 px-5 sm:grid-cols-2">
        {capsule.map((c, i) => (
          <Reveal key={c.id} delay={(i % 2) * 0.08}>
            <button onClick={() => setOpen(c.id)} className="glass flex w-full items-center gap-4 rounded-2xl p-4 text-left transition hover:-translate-y-1">
              <span className="text-2xl" aria-hidden>{c.emoji}</span>
              <span className="flex-1 font-serif text-lg text-white">{c.label}</span>
              <Mail size={16} className="text-gold" aria-hidden />
            </button>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>
        {letter && (
          <motion.div role="dialog" aria-modal="true" aria-label={letter.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-[#05020f]/75 p-5 backdrop-blur-sm" onClick={() => setOpen(null)}>
            <motion.article initial={{ y: 60, rotate: -2, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85svh] w-full max-w-md overflow-y-auto rounded-2xl bg-[#f6f0e6] p-8 text-[#3a2a55] shadow-2xl">
              <button aria-label="Close" onClick={() => setOpen(null)} className="absolute right-3 top-3 p-2 opacity-60"><X size={18} /></button>
              <p className="font-mono text-[11px] uppercase tracking-widest opacity-60">open {letter.label.toLowerCase()}</p>
              <motion.p initial={{ opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }} transition={{ delay: 0.4, duration: 1.2 }}
                className="font-hand mt-4 text-2xl leading-8">{letter.text}</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="font-hand mt-6 text-2xl">— always yours, ♥</motion.p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

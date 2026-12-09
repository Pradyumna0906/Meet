import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { memoryStars, redThreadQuote } from "../../data/constellation";
import { fx } from "../../lib/fx";
import ChapterHeader from "../ui/ChapterHeader";
import MemoryMediaView from "../ui/MemoryMediaView";

/** Night sky where each star is a memory. Tapped stars join the previous one; finding all reveals a heart. */
export default function MemoryStars() {
  const [active, setActive] = useState<string | null>(null);
  const [order, setOrder] = useState<string[]>([]);
  const star = memoryStars.find((s) => s.id === active);
  const complete = order.length === memoryStars.length;
  const byId = (id: string) => memoryStars.find((s) => s.id === id)!;

  const pick = (id: string) => { setActive(id); setOrder((o) => (o.includes(id) ? o : [...o, id])); };

  useEffect(() => {
    if (complete && active === null) for (let i = 0; i < 4; i++) setTimeout(() => fx("sparkle", innerWidth / 2, innerHeight / 2), i * 200);
  }, [complete, active]);

  const trail = order.slice(1).map((id, i) => ({ a: byId(order[i]), b: byId(id), key: order[i] + id }));
  const heartPath = memoryStars.map((s, i) => `${i ? "L" : "M"}${s.x} ${s.y}`).join(" ") + " Z";

  return (
    <section id="stars" className="relative z-10 py-20 md:py-28">
      <ChapterHeader no="05" kicker="constellation of memories" title="The Red Thread" sub="Tap a star. Light them all, and see what we've drawn." />
      <div className="relative mx-auto aspect-square w-[calc(100%-2.5rem)] max-w-xl overflow-hidden rounded-3xl border border-white/10"
        style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(124,77,255,.2), rgba(10,5,35,.65))" }}>
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          {trail.map((t) => (
            <motion.line key={t.key} x1={t.a.x} y1={t.a.y} x2={t.b.x} y2={t.b.y} stroke="#e8c98a" strokeOpacity=".7" strokeWidth=".4" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} />
          ))}
          {complete && (
            <motion.path d={heartPath} fill="rgba(242,166,196,.12)" stroke="#f2a6c4" strokeWidth=".6" strokeLinejoin="round"
              initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }} transition={{ duration: 2.2 }} />
          )}
        </svg>
        {memoryStars.map((s, i) => {
          const found = order.includes(s.id);
          return (
            <motion.button key={s.id} aria-label={`Memory star: ${s.title}`} onClick={() => pick(s.id)}
              initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.15, type: "spring" }}
              whileHover={{ scale: 1.4 }} className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <span className="absolute h-8 w-8 animate-pulse rounded-full" style={{ background: found ? "radial-gradient(#e8c98a99,transparent 70%)" : "radial-gradient(#ffffff55,transparent 70%)", animationDelay: `${i * 0.35}s` }} />
              <span className={`h-2.5 w-2.5 rounded-full ${found ? "bg-gold" : "bg-white"}`} style={{ boxShadow: "0 0 10px #fff" }} />
            </motion.button>
          );
        })}
      </div>
      <p className="mt-4 text-center font-mono text-xs tracking-widest text-gold/80" aria-live="polite">{order.length} / {memoryStars.length} stars found</p>

      <AnimatePresence>
        {complete && active === null && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 1.2 }} className="mt-8 px-6 text-center">
            <p className="h-serif text-gold-grad text-4xl italic sm:text-5xl">Our universe.</p>
            <p className="mt-3 text-lavender/80">Every memory, one star at a time — and together they spell a heart.</p>
            <p className="font-hand mt-6 text-3xl text-rose sm:text-4xl">“{redThreadQuote}”</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {star && (
          <motion.div role="dialog" aria-modal="true" aria-label={star.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-[#05020f]/75 p-5 backdrop-blur-sm" onClick={() => setActive(null)}>
            <motion.div initial={{ scale: 0.7, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", stiffness: 190, damping: 18 }}
              onClick={(e) => e.stopPropagation()} className="glass max-h-[90svh] w-full max-w-sm overflow-y-auto rounded-3xl p-5">
              <div className="bg-[#f6f0e6] p-2 pb-6 shadow-xl"><MemoryMediaView media={star.media} className="aspect-square w-full" label={`PHOTO · ${star.title}`} /></div>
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

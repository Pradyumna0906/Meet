import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { gallery } from "../../data/gallery";
import Photo from "./Photo";
import MemoryMediaView from "./MemoryMediaView";
import Reveal from "./Reveal";

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, move]);

  return (
    <div className="mx-auto mt-24 max-w-5xl px-5">
      <Reveal className="mb-8 text-center">
        <p className="chapter-label">// gallery</p>
        <h3 className="h-serif text-gold-grad mt-3 text-3xl sm:text-4xl">Frames we kept</h3>
      </Reveal>
      <div className="columns-2 gap-3 sm:columns-3 sm:gap-4">
        {gallery.map((g, i) => (
          <Reveal key={i} delay={(i % 3) * 0.08} className="mb-3 sm:mb-4">
            <button onClick={() => setOpen(i)} aria-label={`Open ${g.media.kind}: ${g.caption}`} className="group relative block w-full overflow-hidden rounded-2xl border border-white/10">
              {g.media.kind === "image" ? (
                <Photo src={g.media.src} alt={g.caption} label={`PHOTO ${i + 1}`}
                  className={`w-full transition duration-700 group-hover:scale-105 ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"}`} />
              ) : (
                <span className="relative block">
                  <Photo src={g.media.poster} alt={`Preview: ${g.caption}`} label={`VIDEO ${i + 1}`}
                    className={`w-full transition duration-700 group-hover:scale-105 ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"}`} />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/15 text-white">
                    <span className="flex items-center gap-2 rounded-full border border-white/30 bg-black/55 px-3 py-2 text-xs font-mono tracking-widest"><Play size={14} fill="currentColor" /> VIDEO</span>
                  </span>
                </span>
              )}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-xs text-white/90 opacity-0 transition group-hover:opacity-100">{g.caption}</span>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#05020f]/90 p-4 backdrop-blur-md" onClick={() => setOpen(null)}>
            <button aria-label="Close" onClick={() => setOpen(null)} className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white"><X size={22} /></button>
            <button aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); move(-1); }} className="absolute left-2 rounded-full bg-white/10 p-2 text-white sm:left-6"><ChevronLeft size={24} /></button>
            <button aria-label="Next photo" onClick={(e) => { e.stopPropagation(); move(1); }} className="absolute right-2 rounded-full bg-white/10 p-2 text-white sm:right-6"><ChevronRight size={24} /></button>
            <motion.figure key={open} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} onClick={(e) => e.stopPropagation()} className="max-h-full max-w-3xl">
              <MemoryMediaView media={gallery[open].media} label={`MEDIA ${open + 1}`} className="max-h-[75svh] min-h-[40svh] w-full rounded-xl object-contain sm:min-w-[28rem]" />
              <figcaption className="mt-3 text-center font-serif text-lg italic text-lavender">{gallery[open].caption}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

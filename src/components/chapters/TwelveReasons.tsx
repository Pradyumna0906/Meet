import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Smile, Ear, Sun, ShieldCheck, Sparkles, Star, Coffee, Music, Moon, Hand, Flame, type LucideIcon } from "lucide-react";
import { reasons12, bonusReason } from "../../data/reasons12";
import { fx } from "../../lib/fx";
import ChapterHeader from "../ui/ChapterHeader";

const ICON: Record<string, LucideIcon> = { heart: Heart, smile: Smile, ear: Ear, sun: Sun, shield: ShieldCheck, sparkles: Sparkles, star: Star, coffee: Coffee, music: Music, moon: Moon, hand: Hand, flame: Flame };

function FlipCard({ r, i, flipped, onFlip, bonus }: { r: (typeof reasons12)[number]; i: number; flipped: boolean; onFlip: (e: React.MouseEvent) => void; bonus?: boolean }) {
  const Icon = ICON[r.icon] ?? Heart;
  return (
    <motion.button onClick={onFlip} aria-pressed={flipped} aria-label={flipped ? `${r.title}: ${r.text}` : `Reason ${i + 1}, tap to flip`}
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -5% 0px" }} transition={{ delay: (i % 3) * 0.12, duration: 0.7 }}
      className="relative aspect-[3/4] w-full [perspective:900px]">
      <motion.div animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.7, type: "spring", stiffness: 110, damping: 16 }} className="relative h-full w-full [transform-style:preserve-3d]">
        <div className="glass absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl [backface-visibility:hidden]">
          <Icon className={bonus ? "text-gold" : "text-rose"} size={30} strokeWidth={1.3} />
          <span className="font-mono text-xs tracking-widest text-lavender/70">{bonus ? "BONUS" : String(i + 1).padStart(2, "0")}</span>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl p-3 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]"
          style={{ background: "linear-gradient(145deg, rgba(242,166,196,.22), rgba(124,77,255,.2))", border: "1px solid rgba(232,201,138,.4)" }}>
          <Icon className="text-gold" size={20} />
          <p className="h-serif text-lg leading-tight text-white sm:text-xl">{r.title}</p>
          <p className="text-[11px] leading-snug text-lavender/90 sm:text-sm">{r.text}</p>
        </div>
      </motion.div>
    </motion.button>
  );
}

export default function TwelveReasons() {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const [bonusOpen, setBonusOpen] = useState(false);
  const all = flipped.size === reasons12.length;

  return (
    <section id="twelve" className="relative z-10 py-20 md:py-28">
      <ChapterHeader no="06" kicker="12 reasons" title="12 Reasons I Love You" sub="Tap a card. There's a surprise if you open them all." />
      <p className="mb-6 text-center font-mono text-xs tracking-widest text-gold/80" aria-live="polite">{flipped.size} / {reasons12.length} opened</p>
      <div className="mx-auto grid max-w-3xl grid-cols-3 gap-3 px-4 sm:grid-cols-4 sm:gap-4">
        {reasons12.map((r, i) => (
          <FlipCard key={i} r={r} i={i} flipped={flipped.has(i)}
            onFlip={(e) => { setFlipped((s) => new Set(s).add(i)); fx("sparkle", e.clientX, e.clientY); }} />
        ))}
        <AnimatePresence>
          {all && (
            <motion.div key="bonus" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}>
              <FlipCard r={bonusReason} i={12} bonus flipped={bonusOpen} onFlip={(e) => { setBonusOpen(true); fx("hearts"); fx("sparkle", e.clientX, e.clientY); }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {all && !bonusOpen && <p className="mt-6 animate-pulse text-center font-hand text-2xl text-gold">A bonus card just appeared ✨</p>}
    </section>
  );
}

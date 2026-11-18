import { useRef, useState } from "react";
import { AnimatePresence, motion, type TargetAndTransition } from "framer-motion";
import { Heart, Zap, Image as ImageIcon, MessageCircle, Smile, Sparkles, Laugh, type LucideIcon } from "lucide-react";
import { missYouMessages, worldCards, type WorldCard } from "../../data/world";
import { pick } from "../../lib/utils";
import ChapterHeader from "../ui/ChapterHeader";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";
import Gallery from "../ui/Gallery";
import Burst, { type BurstHandle } from "../ui/Burst";

const ICONS: Record<WorldCard["icon"], LucideIcon> = { laugh: Laugh, image: ImageIcon, sparkles: Sparkles, smile: Smile, zap: Zap, message: MessageCircle, heart: Heart };

// Each card has its own idle animation for the icon.
const IDLE: Record<WorldCard["icon"], TargetAndTransition> = {
  laugh: { rotate: [-8, 8, -8] },
  image: { scale: [1, 1.15, 1] },
  sparkles: { rotate: [0, 180, 360], scale: [1, 1.2, 1] },
  smile: { y: [0, -5, 0] },
  zap: { rotate: [-12, 12, -12], scale: [1, 1.2, 1] },
  message: { x: [-2, 3, -2] },
  heart: { scale: [1, 1.25, 1, 1.18, 1] },
};

function Card({ card, i }: { card: WorldCard; i: number }) {
  const [open, setOpen] = useState(false);
  const Icon = ICONS[card.icon];
  return (
    <Reveal delay={(i % 3) * 0.1}>
      <motion.button onClick={() => setOpen(!open)} aria-expanded={open} whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }} layout
        className="glass group relative w-full overflow-hidden rounded-3xl p-6 text-left">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-rose/10 blur-2xl transition group-hover:bg-rose/25" />
        <motion.div animate={IDLE[card.icon]} transition={{ duration: 3 + i * 0.3, repeat: Infinity, ease: "easeInOut" }} className="mb-4 inline-flex text-gold">
          <Icon size={30} strokeWidth={1.4} />
        </motion.div>
        <h3 className="h-serif text-2xl text-white">{card.title}</h3>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-lavender/60">{open ? "tap to close" : card.hint}</p>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45 }} className="overflow-hidden">
              <div className="space-y-3 pt-5">
                {card.photos && (
                  <div className="grid grid-cols-3 gap-2">
                    {card.photos.map((p, k) => <Photo key={k} src={p} alt={card.items[k] ?? "photo"} label={`PHOTO ${k + 1}`} className="aspect-square w-full rounded-lg" />)}
                  </div>
                )}
                {card.items.map((t, k) => (
                  <motion.li key={k} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + k * 0.12 }}
                    className="flex gap-2 text-sm leading-relaxed text-lavender/90">
                    <span className="mt-0.5 text-rose">✦</span><span>{t}</span>
                  </motion.li>
                ))}
              </div>
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.button>
    </Reveal>
  );
}

export default function World() {
  const [msg, setMsg] = useState<string | null>(null);
  const [count, setCount] = useState(0);
  const burst = useRef<BurstHandle>(null);

  const miss = (e: React.MouseEvent) => {
    setMsg((m) => pick(missYouMessages, m ?? undefined));
    setCount((c) => c + 1);
    burst.current?.sparkle(e.clientX, e.clientY);
  };

  return (
    <section id="world" className="relative z-10 py-24 md:py-32">
      <Burst ref={burst} />
      <ChapterHeader no="04" kicker="our little world" title="Our Little World" sub="Tap a card. Every one of them is a small door." />
      <div className="mx-auto grid max-w-5xl items-start gap-4 px-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {worldCards.map((c, i) => <Card key={c.id} card={c} i={i} />)}
      </div>

      <Reveal className="mx-auto mt-20 flex max-w-xl flex-col items-center px-5 text-center">
        <button onClick={miss} className="glow-btn !px-7 !py-4">Click if you miss me 🥺</button>
        <div className="mt-8 min-h-[7rem] w-full" aria-live="polite">
          <AnimatePresence mode="wait">
            {msg && (
              <motion.p key={count} initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }}
                className="h-serif text-gold-grad text-2xl italic sm:text-3xl">{msg}</motion.p>
            )}
          </AnimatePresence>
        </div>
      </Reveal>

      <Gallery />
    </section>
  );
}

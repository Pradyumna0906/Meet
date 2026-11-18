import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { config } from "../../data/config";
import ChapterHeader from "../ui/ChapterHeader";
import Reveal from "../ui/Reveal";

function Flip({ value, label }: { value: number; label: string }) {
  const s = String(value).padStart(2, "0");
  return (
    <div className="glass rounded-2xl px-1 py-4 text-center sm:py-6">
      <div className="relative h-10 overflow-hidden font-mono text-3xl text-white sm:h-14 sm:text-5xl" aria-hidden>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={s} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.35 }} className="block leading-[2.5rem] sm:leading-[3.5rem]">{s}</motion.span>
        </AnimatePresence>
      </div>
      <span className="sr-only">{value} {label}</span>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-lavender/60">{label}</p>
    </div>
  );
}

/** Live "together since" counter (anniversaryDate in config.ts, IST). */
export default function Together() {
  const since = new Date(`${config.anniversaryDate}T00:00:00+05:30`).getTime();
  const calc = () => Math.max(0, Math.floor((Date.now() - since) / 1000));
  const [s, setS] = useState(calc);
  useEffect(() => { const id = setInterval(() => setS(calc()), 1000); return () => clearInterval(id); }, []); // eslint-disable-line

  return (
    <section id="together" className="relative z-10 py-20 md:py-28">
      <ChapterHeader no="01·b" kicker="uptime" title="Together, Live" sub="System uptime since the day we became us." />
      <div className="mx-auto grid max-w-2xl grid-cols-4 gap-2 px-4 sm:gap-4" role="timer" aria-live="off">
        <Flip value={Math.floor(s / 86400)} label="days" />
        <Flip value={Math.floor((s % 86400) / 3600)} label="hours" />
        <Flip value={Math.floor((s % 3600) / 60)} label="min" />
        <Flip value={s % 60} label="sec" />
      </div>
      <Reveal className="mt-10 px-6 text-center"><p className="font-hand text-3xl text-rose sm:text-4xl">…and I'd choose you in every one of them.</p></Reveal>
    </section>
  );
}

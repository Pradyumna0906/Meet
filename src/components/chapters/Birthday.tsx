import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mic, Wind, PartyPopper, Lock } from "lucide-react";
import { config } from "../../data/config";
import { useBirthday } from "../../hooks/useBirthday";
import { useBlow } from "../../hooks/useBlow";
import { splitMs } from "../../lib/birthday";
import ChapterHeader from "../ui/ChapterHeader";
import Cake from "../ui/Cake";
import Envelope from "../ui/Envelope";
import Lanterns from "../ui/Lanterns";
import Burst, { type BurstHandle } from "../ui/Burst";

function Countdown({ ms }: { ms: number }) {
  const t = splitMs(ms);
  const cells: [string, number][] = [["days", t.days], ["hours", t.hours], ["min", t.minutes], ["sec", t.seconds]];
  return (
    <div className="mx-auto max-w-xl px-5 text-center">
      <p className="chapter-label flex items-center justify-center gap-2"><Lock size={12} /> the surprise unlocks on december 10</p>
      <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-4" role="timer" aria-live="off">
        {cells.map(([l, v]) => (
          <div key={l} className="glass rounded-2xl py-4 sm:py-6">
            <p className="font-mono text-3xl text-white sm:text-5xl">{String(v).padStart(2, "0")}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-lavender/60">{l}</p>
          </div>
        ))}
      </div>
      <p className="h-serif mt-8 text-2xl italic text-lavender/80">Something is being compiled just for you…</p>
    </div>
  );
}

type Stage = "wish" | "cake" | "out" | "celebrate";

export default function Birthday() {
  const { birthday, ms } = useBirthday();
  const [stage, setStage] = useState<Stage>("wish");
  const burst = useRef<BurstHandle>(null);

  const stageRef = useRef<Stage>("wish");
  stageRef.current = stage;
  const blowOut = () => {
    if (stageRef.current !== "cake") return;
    stageRef.current = "out";
    setStage("out");
    setTimeout(() => celebrate(), 1600);
  };

  const mic = useBlow(blowOut);

  function celebrate() {
    setStage("celebrate");
    burst.current?.fireworks(); burst.current?.confetti(); burst.current?.hearts();
  }

  // Birthday celebration mode: shower of confetti when the finale first scrolls into view.
  const sec = useRef<HTMLElement>(null);
  const fired = useRef(false);
  useEffect(() => {
    if (!birthday || !sec.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !fired.current) { fired.current = true; burst.current?.confetti(); }
    }, { threshold: 0.3 });
    io.observe(sec.current);
    return () => io.disconnect();
  }, [birthday]);

  return (
    <section ref={sec} id="birthday" className="relative z-10 min-h-[100svh] py-24 md:py-32">
      <Burst ref={burst} />
      {stage === "celebrate" && <Lanterns />}
      <ChapterHeader no="07" kicker={birthday ? "the birthday surprise" : "countdown"} title={birthday ? "The Birthday Surprise" : "Almost time"} />

      {!birthday ? <Countdown ms={ms} /> : (
        <div className="mx-auto max-w-3xl px-5 text-center">
          <motion.h3 initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }}
            className="h-serif text-gold-grad text-4xl uppercase leading-tight tracking-wide sm:text-6xl">
            Happy Birthday,<br />my favourite human!
          </motion.h3>

          <div className="mt-12"><Cake lit={stage === "cake"} candles={stage !== "wish"} /></div>

          <div className="mt-8 min-h-[9rem]">
            <AnimatePresence mode="wait">
              {stage === "wish" && (
                <motion.div key="wishbtn" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <button onClick={() => setStage("cake")} className="glow-btn !px-8 !py-4">Make a wish, my love ❤️</button>
                </motion.div>
              )}
              {stage === "cake" && (
                <motion.div key="blow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-4">
                  <p className="h-serif text-xl italic text-lavender/90">Make a wish… then blow out the candles.</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    {mic.state !== "listening" && mic.state !== "unsupported" && mic.state !== "denied" && (
                      <button onClick={mic.start} className="glow-btn flex items-center gap-2"><Mic size={14} /> Use microphone</button>
                    )}
                    <button onClick={blowOut} className="glow-btn flex items-center gap-2"><Wind size={14} /> Tap to blow</button>
                  </div>
                  {mic.state === "listening" && <p className="animate-pulse font-mono text-xs text-gold" role="status">Listening… blow towards your microphone 🌬️</p>}
                  {mic.state === "denied" && <p className="font-mono text-xs text-lavender/60" role="status">Microphone unavailable — no worries, just tap to blow.</p>}
                  {mic.state === "unsupported" && <p className="font-mono text-xs text-lavender/60" role="status">Microphone isn’t supported here — tap to blow instead.</p>}
                </motion.div>
              )}
              {stage === "out" && (
                <motion.div key="wish" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-5">
                  <p className="h-serif text-2xl italic text-white">May every wish you made come true. ✨</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {stage === "celebrate" && (
            <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, type: "spring", bounce: 0.3 }} className="mt-6">
              <p className="h-serif text-gold-grad text-4xl sm:text-6xl">Happy Birthday, {config.nickname}! 🎂</p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 2 }} className="mt-14">
                <p className="font-mono text-2xl text-gold-grad sm:text-5xl"><span className="text-lavender/80">const</span> us = <span className="font-serif italic">forever</span>;</p>
                <p className="h-serif mt-6 text-2xl italic text-white sm:text-3xl">Happy Birthday, my love. Here’s to us, today and always. ❤️</p>
                <button onClick={() => { burst.current?.fireworks(); burst.current?.hearts(); burst.current?.confetti(); }} className="glow-btn mt-10">Again ✨</button>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5, duration: 1.5 }} className="mt-28">
                <p className="mb-10 font-hand text-3xl text-lavender">One more thing — a letter, just for you…</p>
                <Envelope />
              </motion.div>
            </motion.div>
          )}
        </div>
      )}
      <p className="mt-24 text-center font-mono text-[10px] tracking-widest text-lavender/30">made with love · {config.timezone}</p>
    </section>
  );
}

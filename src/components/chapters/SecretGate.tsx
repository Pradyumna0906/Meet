import { useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { Lock, Unlock } from "lucide-react";
import { config } from "../../data/config";
import { useBirthday } from "../../hooks/useBirthday";
import { splitMs } from "../../lib/birthday";
import { fx } from "../../lib/fx";

export default function SecretGate({ onUnlock }: { onUnlock: () => void }) {
  const [val, setVal] = useState("");
  const [wrong, setWrong] = useState(0);
  const [open, setOpen] = useState(false);
  const shake = useAnimation();
  const { birthday, ms } = useBirthday();
  const t = splitMs(ms);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (open) return;
    const norm = (x: string) => x.toLowerCase().replace(/\s+/g, "");
    if (norm(val) === norm(config.secretAnswer)) {
      setOpen(true);
      const r = document.getElementById("lock")?.getBoundingClientRect();
      const x = r ? r.left + r.width / 2 : innerWidth / 2, y = r ? r.top + r.height / 2 : innerHeight / 2;
      for (let i = 0; i < 6; i++) setTimeout(() => fx("sparkle", x, y), i * 120);
      setTimeout(() => fx("hearts"), 300);
      setTimeout(onUnlock, 1800);
    } else {
      setWrong((w) => w + 1);
      await shake.start({ x: [0, -14, 14, -10, 10, -4, 0], transition: { duration: 0.5 } });
    }
  };

  return (
    <motion.section exit={{ opacity: 0, filter: "blur(10px)" }} transition={{ duration: 1 }}
      className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <motion.div id="lock" animate={open ? { scale: [1, 1.3, 0], opacity: [1, 1, 0], rotate: [0, 0, 20] } : { y: [0, -6, 0] }}
        transition={open ? { duration: 1.4 } : { duration: 4, repeat: Infinity }}
        className="flex h-24 w-24 items-center justify-center rounded-full border border-gold/50 text-gold"
        style={{ boxShadow: "0 0 50px rgba(242,166,196,.45), inset 0 0 25px rgba(232,201,138,.2)" }}>
        {open ? <Unlock size={38} strokeWidth={1.3} /> : <Lock size={38} strokeWidth={1.3} />}
      </motion.div>

      <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-rose/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[.3em] text-rose">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose" /> now streaming
      </p>
      <p className="chapter-label mt-4">const us = forever; — a K-drama in 6 episodes</p>
      <h1 className="h-serif text-gold-grad mt-3 text-3xl sm:text-5xl">Only one person can watch this.</h1>

      {!birthday && (
        <p className="mt-5 font-mono text-xs tracking-wider text-lavender/70" role="timer" aria-live="off">
          birthday in {t.days}d {String(t.hours).padStart(2, "0")}h {String(t.minutes).padStart(2, "0")}m {String(t.seconds).padStart(2, "0")}s
        </p>
      )}

      <motion.form animate={shake} onSubmit={submit} className="mt-8 w-full max-w-sm">
        <label htmlFor="secret" className="block text-sm text-lavender/90">{config.secretQuestion}</label>
        <input id="secret" value={val} onChange={(e) => setVal(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false}
          className="mt-3 w-full rounded-full border border-white/20 bg-white/5 px-5 py-3 text-center text-white outline-none backdrop-blur placeholder:text-white/30 focus:border-gold"
          placeholder="type your answer…" />
        <button type="submit" className="glow-btn mt-5">Unlock</button>
        {wrong > 0 && !open && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="status" className="mt-4 text-sm text-rose">
            Hmm, not quite 🥺 {wrong >= 1 && config.secretHint}
          </motion.p>
        )}
      </motion.form>
    </motion.section>
  );
}

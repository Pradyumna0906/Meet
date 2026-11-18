import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/** Pretty loading screen: a heart filling up while fonts load (min ~1.8s so it feels intentional). */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [p, setP] = useState(0);
  const done = useRef(onDone);
  done.current = onDone; // keep the effect stable even if the parent re-renders every second
  useEffect(() => {
    let fontsReady = false; const start = performance.now();
    (document.fonts?.ready ?? Promise.resolve()).then(() => { fontsReady = true; });
    const id = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / 1800);
      setP(fontsReady || t < 0.9 ? t * (fontsReady ? 1 : 0.9) : 0.9);
      if (fontsReady && t >= 1) { clearInterval(id); setTimeout(() => done.current(), 250); }
      if (performance.now() - start > 5000) { clearInterval(id); done.current(); } // never block on slow fonts
    }, 50);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="fixed inset-0 z-[500] flex flex-col items-center justify-center bg-midnight">
      <svg viewBox="0 0 100 90" className="w-28" role="img" aria-label="Loading">
        <defs>
          <clipPath id="fillClip"><rect x="0" y={90 - p * 90} width="100" height="90" /></clipPath>
        </defs>
        <path id="h" d="M50 85 C10 55 0 30 15 15 C28 3 45 10 50 25 C55 10 72 3 85 15 C100 30 90 55 50 85Z" fill="none" stroke="#f2a6c4" strokeWidth="2" />
        <path d="M50 85 C10 55 0 30 15 15 C28 3 45 10 50 25 C55 10 72 3 85 15 C100 30 90 55 50 85Z" fill="#f2a6c4" clipPath="url(#fillClip)" />
      </svg>
      <p className="mt-6 font-mono text-xs tracking-[.3em] text-lavender/70">LOADING {Math.round(p * 100)}%</p>
    </motion.div>
  );
}

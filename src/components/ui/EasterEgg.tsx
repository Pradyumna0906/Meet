import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { config } from "../../data/config";
import { easterEgg } from "../../data/world";
import { fx } from "../../lib/fx";

/** Hidden surprise: type the secret word anywhere, or tap the footer star 7 times. */
export default function EasterEgg({ tapSignal }: { tapSignal: number }) {
  const [open, setOpen] = useState(false);
  const buf = useRef("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.length !== 1) return;
      if ((e.target as HTMLElement)?.tagName === "INPUT") return; // don't trigger while answering the gate / terminal
      buf.current = (buf.current + e.key.toLowerCase()).slice(-24);
      if (buf.current.endsWith(config.easterEggWord.toLowerCase())) { setOpen(true); buf.current = ""; }
      else if (buf.current.endsWith("iloveyou")) { fx("hearts"); fx("hearts"); buf.current = ""; }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => { if (tapSignal > 0 && tapSignal % 7 === 0) setOpen(true); }, [tapSignal]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div role="dialog" aria-modal="true" aria-label="Secret message" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-[#05020f]/85 p-6 backdrop-blur-md" onClick={() => setOpen(false)}>
          <motion.div initial={{ scale: 0.7, rotate: -4 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 160, damping: 14 }}
            onClick={(e) => e.stopPropagation()} className="glass relative max-w-md rounded-3xl p-8 text-center">
            <button aria-label="Close" onClick={() => setOpen(false)} className="absolute right-3 top-3 p-2 text-lavender/60 hover:text-white"><X size={18} /></button>
            <p className="chapter-label">// secret.unlocked</p>
            <h3 className="h-serif text-gold-grad mt-3 text-3xl">{easterEgg.title}</h3>
            <p className="mt-4 text-lavender/90">{easterEgg.body}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

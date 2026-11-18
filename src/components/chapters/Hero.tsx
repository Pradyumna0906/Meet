import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { config } from "../../data/config";

/** First screen after entering: the title, the tagline and a scroll cue. */
export default function Hero() {
  return (
    <section className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1.2 }} className="chapter-label">// a story in progress</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1.4 }}
        className="h-serif text-gold-grad mt-5 text-[2.6rem] sm:text-6xl md:text-7xl">
        <span className="font-mono text-[0.78em]"><span className="text-lavender/80">const</span> us = <span className="italic font-serif">forever</span>;</span>
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1.4 }}
        className="h-serif mt-8 max-w-xl text-xl italic text-lavender/90 sm:text-2xl">
        {config.tagline}
      </motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 1 }} className="absolute bottom-8 flex flex-col items-center gap-1 text-lavender/60">
        <span className="font-mono text-[10px] tracking-[.3em]">SCROLL</span>
        <ChevronDown className="animate-bounce" size={18} />
      </motion.div>
    </section>
  );
}

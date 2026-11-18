import { motion } from "framer-motion";

/** Cinematic episode title card: letterbox bars, fade-in title and a subtitle-style caption. */
export default function TitleCard({ ep, title, caption }: { ep: string; title: string; caption?: string }) {
  return (
    <section className="relative z-10 flex min-h-[70svh] flex-col items-center justify-center overflow-hidden px-6 text-center" aria-label={`${ep}: ${title}`}>
      <motion.div className="absolute inset-x-0 top-0 h-10 bg-black" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} style={{ originY: 0 }} transition={{ duration: 1 }} />
      <motion.div className="absolute inset-x-0 bottom-0 h-10 bg-black" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} style={{ originY: 1 }} transition={{ duration: 1 }} />
      <motion.p initial={{ opacity: 0, letterSpacing: "0.1em" }} whileInView={{ opacity: 1, letterSpacing: "0.45em" }} viewport={{ once: true }} transition={{ duration: 2 }}
        className="font-mono text-xs uppercase text-gold">{ep}</motion.p>
      <motion.h2 initial={{ opacity: 0, filter: "blur(14px)", y: 10 }} whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }} viewport={{ once: true }} transition={{ duration: 1.8, delay: 0.5 }}
        className="h-serif text-gold-grad mt-5 text-5xl italic sm:text-7xl">{title}</motion.h2>
      {caption && (
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.5, delay: 1.8 }}
          className="mt-8 max-w-md rounded bg-black/55 px-4 py-2 text-sm text-white/90 sm:text-base">{caption}</motion.p>
      )}
    </section>
  );
}

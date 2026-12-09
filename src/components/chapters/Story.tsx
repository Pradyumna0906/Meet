import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { milestones } from "../../data/memories";
import ChapterHeader from "../ui/ChapterHeader";
import MemoryMediaView from "../ui/MemoryMediaView";

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  // The glowing spine draws itself as you scroll.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(line.current, { scaleY: 0 }, {
        scaleY: 1, ease: "none", transformOrigin: "top",
        scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom 70%", scrub: 0.6 },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" className="relative z-10 py-24 md:py-32">
      <ChapterHeader no="02" kicker="our story" title="Our Story" sub="Every great repository starts with a first commit." />
      <div ref={root} className="relative mx-auto max-w-5xl px-5">
        <div className="absolute bottom-0 left-[1.6rem] top-0 w-px bg-white/10 md:left-1/2" aria-hidden />
        <div ref={line} className="absolute bottom-0 left-[1.6rem] top-0 w-px bg-gradient-to-b from-gold via-rose to-lavender md:left-1/2" style={{ boxShadow: "0 0 12px #f2a6c4" }} aria-hidden />

        <ol className="space-y-14 md:space-y-24">
          {milestones.map((m, i) => {
            const left = i % 2 === 0;
            return (
              <li key={m.id} className="relative pl-12 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                <span className="absolute left-[1.6rem] top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-gold md:left-1/2" style={{ boxShadow: "0 0 0 5px rgba(232,201,138,.15), 0 0 18px #e8c98a" }} aria-hidden />
                <motion.div initial={{ opacity: 0, x: left ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className={`${left ? "" : "md:col-start-2"}`}>
                  <div className="glass rounded-3xl p-4 sm:p-5">
                    <motion.div whileHover={{ rotate: 0, scale: 1.03 }} initial={{ rotate: left ? -2.5 : 2.5 }}
                      animate={{ y: [0, -5, 0] }} transition={{ y: { duration: 5 + i * 0.4, repeat: Infinity, ease: "easeInOut" } }}
                      className="mx-auto w-full max-w-[18rem] bg-[#f6f0e6] p-2.5 pb-9 shadow-2xl shadow-black/50 sm:max-w-xs">
                      <MemoryMediaView media={m.media} className="aspect-square w-full" label={`PHOTO · ${m.title}`} />
                      <p className="mt-2 text-center font-serif text-sm italic text-[#4a3a60]">{m.title}</p>
                    </motion.div>
                    <div className="mt-5 px-1">
                      <p className="chapter-label !text-[10px]">{m.tag} · {m.date}</p>
                      <h3 className="h-serif mt-2 text-2xl text-white sm:text-3xl">{m.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-lavender/80">{m.description}</p>
                    </div>
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

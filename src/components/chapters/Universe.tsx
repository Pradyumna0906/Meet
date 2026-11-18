import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { universeMessage } from "../../data/universe-message";

gsap.registerPlugin(ScrollTrigger);

function Line({ text, i, n, progress }: { text: string; i: number; n: number; progress: MotionValue<number> }) {
  const start = 0.06 + (i / n) * 0.8, end = start + 0.09;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [26, 0]);
  const blur = useTransform(progress, [start, end], ["blur(8px)", "blur(0px)"]);
  return <motion.p style={{ opacity, y, filter: blur }} className="h-serif text-[1.6rem] italic leading-snug text-white sm:text-4xl md:text-5xl">{text}</motion.p>;
}

/** Chapter 3 — tall scroll scene: background warms from midnight to luminous while lines appear one by one. */
export default function Universe() {
  const section = useRef<HTMLElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const n = universeMessage.length;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(glow.current, { opacity: 0 }, {
        opacity: 1, ease: "none",
        scrollTrigger: { trigger: section.current, start: "top 80%", end: "bottom bottom", scrub: 0.5 },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} id="universe" className="relative z-10" style={{ height: `${Math.max(320, n * 70)}svh` }}>
      <div ref={glow} className="pointer-events-none absolute inset-0" aria-hidden
        style={{ background: "linear-gradient(to bottom, rgba(11,6,32,0) 0%, rgba(122,52,110,.55) 45%, rgba(214,134,130,.5) 80%, rgba(232,201,138,.45) 100%)" }} />
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center px-6 text-center">
        <p className="chapter-label mb-8">{"// chapter_03 · you changed my universe"}</p>
        <div className="mx-auto max-w-3xl space-y-6 sm:space-y-8">
          {universeMessage.map((t, i) => <Line key={i} text={t} i={i} n={n} progress={scrollYProgress} />)}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40" style={{ background: "linear-gradient(to bottom, transparent, #0b0620)" }} aria-hidden />
    </section>
  );
}

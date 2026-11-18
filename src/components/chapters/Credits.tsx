import { motion } from "framer-motion";
import { config } from "../../data/config";
import Soundtrack from "./Soundtrack";
import TitleCard from "../ui/TitleCard";
import Reveal from "../ui/Reveal";

/** End credits: soundtrack cards, director credit, and the post-credit "Season 2" scene. */
export default function Credits() {
  return (
    <section id="credits" className="relative z-10">
      <TitleCard ep="End credits" title="Fin… for now" caption="Every story deserves a soundtrack." />
      <Soundtrack />
      <div className="mx-auto max-w-xl space-y-10 px-6 py-24 text-center">
        <Reveal><p className="chapter-label">starring</p><p className="h-serif mt-2 text-3xl text-white">{config.herName} &amp; {config.yourName}</p></Reveal>
        <Reveal><p className="chapter-label">written &amp; directed by</p><p className="h-serif mt-2 text-3xl text-white">{config.yourName}</p></Reveal>
        <Reveal><p className="chapter-label">with special thanks to</p><p className="mt-2 text-lavender/80">every late-night call, every inside joke,<br />and every ordinary day that felt special.</p></Reveal>
        <Reveal><p className="font-mono text-sm text-gold-grad"><span className="text-lavender/70">const</span> us = <span className="font-serif italic">forever</span>;</p></Reveal>
      </div>

      <div className="px-6 pb-32 pt-10 text-center" aria-label="Post-credit scene">
        <Reveal>
          <p className="chapter-label">// post-credit scene</p>
          <h3 className="h-serif mt-3 text-4xl italic text-white sm:text-5xl">Season 2</h3>
          <div className="mx-auto mt-8 max-w-sm" role="progressbar" aria-label="Season 2 loading" aria-valuetext="loading, never finishes">
            <p className="font-mono text-xs text-lavender/70">loading...</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div initial={{ width: "0%" }} whileInView={{ width: "99%" }} viewport={{ once: true }} transition={{ duration: 60, ease: [0.05, 0.6, 0.2, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-gold via-rose to-lavender" />
            </div>
          </div>
          <p className="font-hand mt-16 text-2xl text-lavender/80">Made with love, and a lot of code, by {config.yourName}</p>
        </Reveal>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { gitCommits } from "../../data/git-commits";
import { prefersReducedMotion } from "../../lib/utils";
import ChapterHeader from "../ui/ChapterHeader";

type Line = { kind: "cmd" | "commit" | "out"; text: string; hash?: string; date?: string };

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Terminal that "types" a romantic git history when scrolled into view. */
export default function GitLog() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;
    const fast = prefersReducedMotion();

    const type = async (text: string) => {
      if (fast) { setLines((l) => [...l, { kind: "cmd", text }]); return; }
      for (let i = 1; i <= text.length; i++) { if (cancelled) return; setTyping(text.slice(0, i)); await wait(38); }
      await wait(250);
      setTyping(""); setLines((l) => [...l, { kind: "cmd", text }]);
    };

    (async () => {
      await type("git log --oneline --graph");
      for (const c of gitCommits) {
        if (cancelled) return;
        setLines((l) => [...l, { kind: "commit", text: c.message, hash: c.hash, date: c.date }]);
        if (!fast) await wait(650);
      }
      await wait(fast ? 0 : 700);
      await type("git push origin forever");
      for (const o of ["Enumerating memories... done.", "Writing objects: 100% (∞/∞), done.", "To github.com:us/forever.git", " * [new branch]  main -> forever"]) {
        if (cancelled) return; setLines((l) => [...l, { kind: "out", text: o }]); if (!fast) await wait(420);
      }
      setDone(true);
    })();
    return () => { cancelled = true; };
  }, [inView]);

  return (
    <section id="gitlog" className="relative z-10 py-20 md:py-28">
      <ChapterHeader no="03·b" kicker="nerd section" title="Git Log of Us" sub="Every relationship is a repository." />
      <div ref={ref} className="mx-auto w-[calc(100%-2.5rem)] max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#080418]/90 font-mono text-[11px] leading-relaxed shadow-2xl sm:text-[13px]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-rose/70" /><span className="h-2.5 w-2.5 rounded-full bg-gold/70" /><span className="h-2.5 w-2.5 rounded-full bg-lavender/70" />
          <span className="ml-3 text-lavender/50">us@universe: ~/forever</span>
        </div>
        <div className="min-h-[22rem] p-4" aria-label="Git log of our relationship">
          {lines.map((l, i) =>
            l.kind === "cmd" ? <p key={i} className="text-white"><span className="text-gold">$ </span>{l.text}</p>
            : l.kind === "commit" ? <p key={i} className="break-words text-lavender/90"><span className="text-rose">*</span> <span className="text-gold">{l.hash}</span> {l.text} <span className="text-lavender/40">({l.date})</span></p>
            : <p key={i} className="text-emerald-300/80">{l.text}</p>)}
          {typing && <p className="text-white"><span className="text-gold">$ </span>{typing}</p>}
          <p className="text-white"><span className="text-gold">$ </span><span className={`inline-block h-3.5 w-2 translate-y-0.5 bg-gold ${done || !typing ? "animate-pulse" : ""}`} /></p>
        </div>
      </div>
    </section>
  );
}

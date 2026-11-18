import { Music2, ExternalLink } from "lucide-react";
import { soundtrack } from "../../data/soundtrack";
import ChapterHeader from "../ui/ChapterHeader";
import Reveal from "../ui/Reveal";

export default function Soundtrack() {
  return (
    <section id="soundtrack" className="relative z-10 py-20 md:py-28">
      <ChapterHeader no="04·b" kicker="playlist" title="The Soundtrack of Us" sub="Every song is a memory with a melody." />
      <div className="mx-auto grid max-w-4xl gap-4 px-5 sm:grid-cols-2">
        {soundtrack.map((s, i) => {
          const Wrap: any = s.url ? "a" : "div";
          const props = s.url ? { href: s.url, target: "_blank", rel: "noopener noreferrer" } : {};
          return (
            <Reveal key={i} delay={(i % 2) * 0.1}>
              <Wrap {...props} className="glass group flex gap-4 rounded-2xl p-4 transition hover:-translate-y-1">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl shadow-lg" style={{ background: `linear-gradient(135deg, ${s.color}, #0e1233)` }}>
                  <Music2 className="text-white/80" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-serif text-xl text-white">{s.title}</p>
                  <p className="font-mono text-[11px] text-gold/80">{s.artist}</p>
                  <p className="mt-1 text-sm text-lavender/75">{s.why}</p>
                  {s.url && <span className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] text-lavender/60"><ExternalLink size={10} /> listen</span>}
                </div>
              </Wrap>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

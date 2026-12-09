import { useEffect, useRef } from "react";
import { Music2 } from "lucide-react";
import { soundtrack } from "../../data/songs";
import ChapterHeader from "../ui/ChapterHeader";
import Reveal from "../ui/Reveal";

export default function Soundtrack() {
  const audioRefs = useRef<(HTMLAudioElement | null)[]>([]);

  useEffect(() => () => {
    audioRefs.current.forEach((audio) => audio?.pause());
  }, []);

  return (
    <section id="soundtrack" className="relative z-10 py-20 md:py-28">
      <ChapterHeader no="04·b" kicker="playlist" title="The Soundtrack of Us" sub="Every song is a memory with a melody." />
      <div className="mx-auto grid max-w-4xl gap-4 px-5 sm:grid-cols-2">
        {soundtrack.map((s, i) => (
          <Reveal key={s.file} delay={(i % 2) * 0.1}>
              <div className="glass group flex flex-col gap-4 rounded-2xl p-4 transition hover:-translate-y-1 sm:flex-row">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl shadow-lg" style={{ background: `linear-gradient(135deg, ${s.color}, #0e1233)` }}>
                  <Music2 className="text-white/80" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="break-words font-serif text-lg leading-tight text-white">{s.title}</p>
                  <p className="mt-1 text-sm text-lavender/75">{s.why}</p>
                  <audio
                    ref={(audio) => { audioRefs.current[i] = audio; }}
                    src={s.file}
                    controls
                    preload="none"
                    aria-label={`Audio player for ${s.title}`}
                    className="mt-3 h-10 w-full min-w-0"
                    onPlay={(event) => {
                      const activeAudio = event.currentTarget;
                      audioRefs.current.forEach((audio) => {
                        if (audio && audio !== activeAudio) audio.pause();
                      });
                    }}
                  />
                </div>
              </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

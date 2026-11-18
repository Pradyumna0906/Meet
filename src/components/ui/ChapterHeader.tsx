import Reveal from "./Reveal";

export default function ChapterHeader({ no, kicker, title, sub }: { no: string; kicker?: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl px-5 text-center md:mb-16">
      <Reveal><p className="chapter-label">{`// chapter_${no}${kicker ? " · " + kicker : ""}`}</p></Reveal>
      <Reveal delay={0.1}><h2 className="h-serif text-gold-grad mt-4 text-4xl sm:text-5xl md:text-6xl">{title}</h2></Reveal>
      {sub && <Reveal delay={0.2}><p className="mt-4 text-sm text-lavender/70 md:text-base">{sub}</p></Reveal>}
    </div>
  );
}

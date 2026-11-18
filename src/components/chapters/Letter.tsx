import ChapterHeader from "../ui/ChapterHeader";
import Envelope from "../ui/Envelope";

export default function Letter() {
  return (
    <section id="letter" className="relative z-10 py-24 md:py-32">
      <ChapterHeader no="07" kicker="the letter" title="A Letter, Just for You" />
      <Envelope />
    </section>
  );
}

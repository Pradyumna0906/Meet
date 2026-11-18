import { Volume2, VolumeX } from "lucide-react";
import { useMusic } from "../../hooks/useMusic";

export default function MusicButton() {
  const { playing, toggle } = useMusic();
  return (
    <button onClick={toggle} aria-label={playing ? "Mute music" : "Play music"} aria-pressed={playing}
      className="glass fixed right-4 z-[90] flex h-11 w-11 items-center justify-center rounded-full text-lavender transition hover:text-white"
      style={{ top: "max(1rem, env(safe-area-inset-top))" }}>
      {playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
      {playing && <span className="absolute inset-0 animate-ping rounded-full border border-gold/30" style={{ animationDuration: "2.5s" }} />}
    </button>
  );
}

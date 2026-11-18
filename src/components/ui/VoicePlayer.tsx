import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { config } from "../../data/config";

/** Voice-note player with a waveform. Hidden if the audio file doesn't exist (see README). */
export default function VoicePlayer() {
  const [exists, setExists] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const bars = useMemo(() => Array.from({ length: 40 }, (_, i) => 20 + Math.abs(Math.sin(i * 1.7) * 50) + ((i * 37) % 17)), []);

  useEffect(() => {
    if (config.voiceNoteFile) {
      fetch(config.voiceNoteFile, { method: "HEAD" })
        .then((r) => setExists(r.ok && (r.headers.get("content-type") || "").startsWith("audio")))
        .catch(() => {});
    }
    return () => { audio.current?.pause(); };
  }, []);

  if (!exists) return null;
  const toggle = async () => {
    if (!audio.current) {
      const a = new Audio(config.voiceNoteFile);
      a.ontimeupdate = () => setProgress(a.duration ? a.currentTime / a.duration : 0);
      a.onended = () => { setPlaying(false); setProgress(0); };
      audio.current = a;
    }
    try {
      if (playing) { audio.current.pause(); setPlaying(false); }
      else { await audio.current.play(); setPlaying(true); }
    } catch { setPlaying(false); }
  };
  return (
    <div className="glass mx-auto mt-8 flex max-w-md items-center gap-4 rounded-full p-3 pr-6">
      <button onClick={toggle} aria-label={playing ? "Pause voice note" : "Play my voice note"} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-midnight">
        {playing ? <Pause size={20} /> : <Play size={20} className="translate-x-px" />}
      </button>
      <div className="flex h-10 flex-1 items-center gap-[2px]" aria-hidden>
        {bars.map((h, i) => <span key={i} className="w-[3px] rounded-full transition-colors" style={{ height: `${h}%`, background: i / bars.length < progress ? "#e8c98a" : "rgba(255,255,255,.3)" }} />)}
      </div>
      <span className="font-hand text-lg text-lavender">my voice note</span>
    </div>
  );
}

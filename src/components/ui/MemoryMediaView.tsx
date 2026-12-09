import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { MemoryMedia } from "../../data/media";
import Photo from "./Photo";

interface Props { media: MemoryMedia; className?: string; label?: string }

/** Responsive still/video renderer. Videos only play after a visitor presses play. */
export default function MemoryMediaView({ media, className = "", label }: Props) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (media.kind === "image") {
    return <Photo src={media.src} alt={media.alt} className={className} label={label} />;
  }

  if (videoFailed) {
    return <Photo src={media.poster} alt={media.alt} className={className} label={label ?? "VIDEO PREVIEW"} />;
  }

  const startPlayback = () => {
    setStarted(true);
    void videoRef.current?.play().catch(() => {
      // Native controls remain available if playback needs another user gesture.
    });
  };

  return (
    <div className={`relative w-full overflow-hidden bg-black ${className}`}>
      <video
        ref={videoRef}
        controls={started}
        autoPlay={false}
        playsInline
        preload={started ? "metadata" : "none"}
        poster={media.poster}
        aria-label={media.alt}
        onError={() => setVideoFailed(true)}
        className="absolute inset-0 h-full w-full bg-black object-contain"
      >
        <source src={media.src} type="video/mp4" />
        Your browser cannot play this video.
      </video>
      {!started && (
        <button type="button" aria-label={`Play video: ${media.alt}`} onClick={startPlayback}
          className="absolute inset-0 flex items-center justify-center text-white">
          <Photo src={media.poster} alt="" className="absolute inset-0 h-full w-full" />
          <span className="relative flex items-center gap-2 rounded-full border border-white/30 bg-black/65 px-4 py-2 font-mono text-xs tracking-widest shadow-lg">
            <Play size={15} fill="currentColor" /> PLAY VIDEO
          </span>
        </button>
      )}
    </div>
  );
}

import { useState } from "react";
import { ImageIcon } from "lucide-react";

interface Props { src?: string; alt: string; className?: string; label?: string }

/** Image with lazy loading and a graceful placeholder if the file is missing. */
export default function Photo({ src, alt, className = "", label }: Props) {
  const [failed, setFailed] = useState(!src);
  if (failed) {
    return (
      <div role="img" aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-plum via-navy to-[#3b1a4f] p-3 text-center text-lavender/70 ${className}`}>
        <ImageIcon size={26} strokeWidth={1.3} />
        <span className="font-mono text-[10px] leading-tight tracking-wider opacity-80">
          {label ?? "ADD YOUR PHOTO"}
          {src && <><br /><span className="break-all opacity-60">{src}</span></>}
        </span>
      </div>
    );
  }
  return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}

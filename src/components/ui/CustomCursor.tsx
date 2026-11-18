import { useEffect, useRef } from "react";

/** Glowing cursor — only on fine-pointer (desktop) devices. */
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      const t = e.target as HTMLElement | null;
      const hot = !!t?.closest?.("button,a,[data-hot]");
      ring.current?.style.setProperty("--s", hot ? "1.8" : "1");
    };
    const tick = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%) scale(var(--s,1))`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); document.documentElement.classList.remove("has-cursor"); };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden [@media(hover:hover)_and_(pointer:fine)]:block" aria-hidden>
      <div ref={ring} className="fixed left-0 top-0 h-9 w-9 rounded-full border border-gold/60" style={{ boxShadow: "0 0 18px rgba(242,166,196,.35)" }} />
      <div ref={dot} className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-rose" style={{ boxShadow: "0 0 10px #f2a6c4" }} />
    </div>
  );
}

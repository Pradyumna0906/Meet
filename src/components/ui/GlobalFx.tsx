import { useEffect, useRef } from "react";
import Burst, { type BurstHandle } from "./Burst";
import type { FxType } from "../../lib/fx";

/** App-wide particle layer + heart cursor trail (desktop only). */
export default function GlobalFx() {
  const b = useRef<BurstHandle>(null);
  useEffect(() => {
    const on = (e: Event) => {
      const { type, x, y } = (e as CustomEvent<{ type: FxType; x?: number; y?: number }>).detail;
      const h = b.current; if (!h) return;
      if (type === "sparkle") h.sparkle(x ?? innerWidth / 2, y ?? innerHeight / 2);
      else if (type === "heart") h.heart(x ?? innerWidth / 2, y ?? innerHeight / 2);
      else h[type]();
    };
    window.addEventListener("fx", on);

    let last = 0;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const move = (e: MouseEvent) => {
      const now = performance.now();
      if (now - last < 70) return; last = now;
      b.current?.heart(e.clientX, e.clientY);
    };
    if (fine) window.addEventListener("mousemove", move);
    return () => { window.removeEventListener("fx", on); window.removeEventListener("mousemove", move); };
  }, []);
  return <Burst ref={b} />;
}

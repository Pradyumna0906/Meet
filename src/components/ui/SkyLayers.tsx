import { motion, useScroll, useTransform } from "framer-motion";

/** Layered, parallax twilight skyline (Shinkai-inspired): glow on the horizon, hills, a city silhouette, lens flare. */
export default function SkyLayers() {
  const { scrollY } = useScroll();
  const far = useTransform(scrollY, [0, 800], [0, -40]);
  const mid = useTransform(scrollY, [0, 800], [0, -90]);
  const near = useTransform(scrollY, [0, 800], [0, -160]);
  const flare = useTransform(scrollY, [0, 800], [0, 120]);

  // Deterministic skyline: no randomness so SSR/renders are stable.
  const buildings = Array.from({ length: 22 }, (_, i) => ({ x: i * 46 - 10, w: 26 + ((i * 17) % 22), h: 30 + ((i * 53) % 70) }));

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55svh] overflow-hidden" aria-hidden>
      {/* horizon glow */}
      <div className="absolute inset-x-0 bottom-0 h-full" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(242,166,196,.35), rgba(124,77,255,.15) 45%, transparent 70%)" }} />
      {/* lens flare */}
      <motion.div style={{ y: flare }} className="absolute left-[18%] top-[10%] h-40 w-40 rounded-full opacity-60"
        >
        <div className="h-full w-full rounded-full" style={{ background: "radial-gradient(circle, rgba(255,240,200,.55), rgba(242,166,196,.15) 40%, transparent 70%)" }} />
        <div className="absolute left-[140%] top-[60%] h-14 w-14 rounded-full" style={{ background: "radial-gradient(circle, rgba(201,182,255,.35), transparent 70%)" }} />
        <div className="absolute left-[220%] top-[110%] h-8 w-8 rounded-full" style={{ background: "radial-gradient(circle, rgba(232,201,138,.4), transparent 70%)" }} />
      </motion.div>
      {/* far hills */}
      <motion.svg style={{ y: far }} viewBox="0 0 1000 200" preserveAspectRatio="none" className="absolute bottom-0 h-[70%] w-full">
        <path d="M0 120 Q120 60 260 110 T520 90 T780 115 T1000 80 V200 H0Z" fill="#1d1049" opacity=".85" />
      </motion.svg>
      {/* city silhouette with a few lit windows */}
      <motion.svg style={{ y: mid }} viewBox="0 0 1000 200" preserveAspectRatio="none" className="absolute bottom-0 h-[55%] w-full">
        {buildings.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={200 - b.h} width={b.w} height={b.h} fill="#120a34" />
            {i % 3 === 0 && <rect x={b.x + 6} y={200 - b.h + 10} width="3" height="4" fill="#f3dcae" opacity=".8" />}
            {i % 4 === 1 && <rect x={b.x + b.w - 10} y={200 - b.h + 22} width="3" height="4" fill="#f2a6c4" opacity=".7" />}
          </g>
        ))}
      </motion.svg>
      {/* near hill */}
      <motion.svg style={{ y: near }} viewBox="0 0 1000 200" preserveAspectRatio="none" className="absolute bottom-0 h-[30%] w-full">
        <path d="M0 110 Q200 40 420 100 T800 80 T1000 110 V200 H0Z" fill="#0b0620" />
      </motion.svg>
    </div>
  );
}

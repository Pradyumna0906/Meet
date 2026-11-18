import { prefersReducedMotion } from "../../lib/utils";

/** Floating sky lanterns (CSS-only, transform/opacity animation = cheap on phones). */
export default function Lanterns({ count = 14 }: { count?: number }) {
  if (prefersReducedMotion()) return null;
  const items = Array.from({ length: count }, (_, i) => ({
    left: 5 + ((i * 67) % 90), delay: (i * 0.9) % 8, dur: 12 + ((i * 5) % 8), size: 18 + ((i * 7) % 16), dx: ((i % 2 ? 1 : -1) * (10 + ((i * 11) % 40))),
  }));
  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden>
      {items.map((l, i) => (
        <span key={i} className="absolute bottom-[-40px] block rounded-t-full rounded-b-md"
          style={{
            left: `${l.left}%`, width: l.size, height: l.size * 1.3, ["--dx" as any]: `${l.dx}px`,
            background: "linear-gradient(to top, #f6c26b, #f2a6c4)", boxShadow: "0 0 24px 8px rgba(246,194,107,.45)",
            animation: `lantern ${l.dur}s ${l.delay}s ease-in infinite`, opacity: 0,
          }} />
      ))}
    </div>
  );
}

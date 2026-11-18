import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { prefersReducedMotion } from "../../lib/utils";

export interface BurstHandle {
  confetti: () => void;
  fireworks: () => void;
  hearts: () => void;
  sparkle: (x: number, y: number) => void;
  heart: (x: number, y: number) => void;
}

type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; color: string; kind: "rect" | "dot" | "heart"; rot: number; vr: number; g: number };
const COLORS = ["#f2a6c4", "#c9b6ff", "#e8c98a", "#ffffff", "#b79cff", "#ffd1e3"];

/** Full-screen canvas particle layer: confetti, fireworks, floating hearts, sparkles. */
const Burst = forwardRef<BurstHandle>((_, ref) => {
  const cv = useRef<HTMLCanvasElement>(null);
  const parts = useRef<P[]>([]);
  const raf = useRef(0);
  const timers = useRef<number[]>([]);

  const run = () => {
    if (raf.current) return;
    const canvas = cv.current!, ctx = canvas.getContext("2d")!;
    const loop = () => {
      const w = window.innerWidth, h = window.innerHeight;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      ctx.clearRect(0, 0, w, h);
      parts.current = parts.current.filter((p) => p.life < p.max);
      for (const p of parts.current) {
        p.life++; p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.globalAlpha = Math.max(0, 1 - p.life / p.max); ctx.fillStyle = p.color;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        if (p.kind === "rect") ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        else if (p.kind === "dot") { ctx.beginPath(); ctx.arc(0, 0, p.size, 0, 7); ctx.fill(); }
        else {
          const s = p.size; ctx.beginPath(); ctx.moveTo(0, s * 0.3);
          ctx.bezierCurveTo(-s, -s * 0.5, -s * 0.4, -s * 1.1, 0, -s * 0.4);
          ctx.bezierCurveTo(s * 0.4, -s * 1.1, s, -s * 0.5, 0, s * 0.3); ctx.fill();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      if (parts.current.length) raf.current = requestAnimationFrame(loop);
      else { raf.current = 0; ctx.clearRect(0, 0, w, h); }
    };
    raf.current = requestAnimationFrame(loop);
  };

  const add = (p: Partial<P>) => parts.current.push({ x: 0, y: 0, vx: 0, vy: 0, life: 0, max: 120, size: 4, color: "#fff", kind: "dot", rot: 0, vr: 0, g: 0, ...p });
  const cap = () => (window.innerWidth < 768 ? 0.6 : 1);
  const reduce = () => prefersReducedMotion();

  const firework = (x: number, y: number) => {
    const n = Math.floor(60 * cap()); const base = COLORS[Math.floor(Math.random() * COLORS.length)];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, s = 2 + Math.random() * 4;
      add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: 0.05, max: 70 + Math.random() * 30, size: 1.5 + Math.random() * 1.5, color: Math.random() > 0.3 ? base : "#fff" });
    }
  };

  useImperativeHandle(ref, () => ({
    confetti() {
      if (reduce()) return;
      const n = Math.floor(160 * cap()), w = window.innerWidth;
      for (let i = 0; i < n; i++) add({ x: Math.random() * w, y: -20 - Math.random() * 200, vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 3, g: 0.03, max: 260, size: 8 + Math.random() * 6, kind: "rect", color: COLORS[i % COLORS.length], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3 });
      run();
    },
    fireworks() {
      if (reduce()) return;
      for (let i = 0; i < 7; i++) timers.current.push(window.setTimeout(() => {
        firework(window.innerWidth * (0.15 + Math.random() * 0.7), window.innerHeight * (0.15 + Math.random() * 0.4)); run();
      }, i * 450));
    },
    hearts() {
      if (reduce()) return;
      const w = window.innerWidth, h = window.innerHeight;
      const n = Math.floor(36 * cap());
      for (let i = 0; i < n; i++) timers.current.push(window.setTimeout(() => {
        add({ x: Math.random() * w, y: h + 20, vx: (Math.random() - 0.5) * 0.8, vy: -1.5 - Math.random() * 2, max: 300, size: 8 + Math.random() * 12, kind: "heart", color: ["#f2a6c4", "#ffd1e3", "#c9b6ff"][i % 3], rot: (Math.random() - 0.5) * 0.4 });
        run();
      }, i * 110));
    },
    heart(x, y) {
      if (reduce()) return;
      add({ x, y, vx: (Math.random() - 0.5) * 0.6, vy: -0.6 - Math.random() * 0.6, max: 50, size: 4 + Math.random() * 3, kind: "heart", color: Math.random() > 0.5 ? "#f2a6c4" : "#c9b6ff" });
      run();
    },
    sparkle(x, y) {
      if (reduce()) return;
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * 7, s = 0.5 + Math.random() * 2;
        add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 0.5, g: 0.02, max: 40 + Math.random() * 20, size: 1 + Math.random() * 1.5, color: COLORS[Math.floor(Math.random() * COLORS.length)] });
      }
      run();
    },
  }));

  useEffect(() => () => { cancelAnimationFrame(raf.current); timers.current.forEach(clearTimeout); }, []);
  return <canvas ref={cv} aria-hidden className="pointer-events-none fixed inset-0 z-[80]" />;
});
export default Burst;

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/utils";

interface Props { heart?: boolean }

/** Lightweight 2D-canvas galaxy: stars, drifting glow particles, optional heart constellation. */
export default function Starfield({ heart = false }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const heartRef = useRef(heart);
  heartRef.current = heart;

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = prefersReducedMotion();
    let w = 0, h = 0, raf = 0, visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    type Star = { x: number; y: number; r: number; tw: number; sp: number; z: number };
    type Glow = { x: number; y: number; r: number; vx: number; vy: number; hue: number; a: number };
    type Fly = { x: number; y: number; ph: number; sp: number; r: number };
    type Petal = { x: number; y: number; vx: number; vy: number; rot: number; vr: number; s: number };
    let stars: Star[] = [], glows: Glow[] = [], flies: Fly[] = [], petals: Petal[] = [];
    let heartPts: { x: number; y: number }[] = [];
    let heartProgress = 0;

    const build = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const small = w < 768;
      const n = small ? 90 : 190;
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + 0.2,
        tw: Math.random() * Math.PI * 2, sp: 0.005 + Math.random() * 0.02, z: Math.random(),
      }));
      glows = Array.from({ length: small ? 8 : 16 }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: 30 + Math.random() * 70,
        vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.15,
        hue: [265, 300, 330, 40][Math.floor(Math.random() * 4)], a: 0.03 + Math.random() * 0.05,
      }));
      flies = Array.from({ length: small ? 8 : 16 }, () => ({ x: Math.random() * w, y: h * (0.4 + Math.random() * 0.6), ph: Math.random() * 6, sp: 0.001 + Math.random() * 0.002, r: 4 + Math.random() * 4 }));
      petals = Array.from({ length: small ? 6 : 12 }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: 0.2 + Math.random() * 0.3, vy: 0.3 + Math.random() * 0.4, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.02, s: 3 + Math.random() * 3 }));
      const size = Math.min(w, h) * (small ? 0.016 : 0.019);
      const cx = w / 2, cy = h * 0.4;
      heartPts = Array.from({ length: 36 }, (_, i) => {
        const t = (i / 36) * Math.PI * 2;
        return {
          x: cx + size * 16 * Math.pow(Math.sin(t), 3),
          y: cy - size * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)),
        };
      });
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const g of glows) {
        g.x += g.vx; g.y += g.vy;
        if (g.x < -g.r) g.x = w + g.r;
        if (g.x > w + g.r) g.x = -g.r;
        if (g.y < -g.r) g.y = h + g.r;
        if (g.y > h + g.r) g.y = -g.r;
        const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
        grad.addColorStop(0, `hsla(${g.hue},80%,70%,${g.a})`);
        grad.addColorStop(1, `hsla(${g.hue},80%,70%,0)`);
        ctx.fillStyle = grad; ctx.fillRect(g.x - g.r, g.y - g.r, g.r * 2, g.r * 2);
      }
      for (const f of flies) {
        f.x += Math.sin(t * 0.0004 + f.ph) * 0.35; f.y += Math.cos(t * 0.0003 + f.ph) * 0.25;
        if (f.x < 0) f.x = w; if (f.x > w) f.x = 0; if (f.y < h * 0.3) f.y = h; if (f.y > h) f.y = h * 0.3;
        const a = 0.15 + 0.75 * Math.pow(Math.sin(t * f.sp + f.ph), 2);
        const gr = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 3);
        gr.addColorStop(0, `rgba(255,236,170,${a})`); gr.addColorStop(1, "rgba(255,236,170,0)");
        ctx.fillStyle = gr; ctx.fillRect(f.x - f.r * 3, f.y - f.r * 3, f.r * 6, f.r * 6);
      }
      for (const p of petals) {
        p.x += p.vx + Math.sin(t * 0.001 + p.rot) * 0.3; p.y += p.vy; p.rot += p.vr;
        if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; } if (p.x > w + 10) p.x = -10;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = 0.55;
        ctx.fillStyle = "#f5b5cf"; ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
      ctx.globalAlpha = 1;
      for (const s of stars) {
        s.tw += s.sp;
        const a = 0.45 + Math.sin(s.tw) * 0.4;
        const y = (s.y + t * 0.004 * (0.3 + s.z)) % h;
        ctx.globalAlpha = Math.max(0.05, a);
        ctx.fillStyle = s.z > 0.8 ? "#f3dcae" : "#ffffff";
        ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (heartRef.current) heartProgress = Math.min(1, heartProgress + 0.0025);
      else heartProgress = Math.max(0, heartProgress - 0.01);
      if (heartProgress > 0) {
        const count = Math.floor(heartProgress * heartPts.length);
        ctx.lineWidth = 1; ctx.strokeStyle = `rgba(242,166,196,${0.35 * heartProgress + 0.1})`;
        ctx.beginPath();
        for (let i = 0; i <= count && i < heartPts.length; i++) {
          const p = heartPts[i];
          if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        }
        if (heartProgress >= 1) ctx.closePath();
        ctx.stroke();
        for (let i = 0; i < count && i < heartPts.length; i++) {
          const p = heartPts[i];
          const pulse = 2 + Math.sin(t * 0.003 + i) * 0.8;
          const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 10);
          gr.addColorStop(0, "rgba(255,230,240,.9)"); gr.addColorStop(1, "rgba(242,166,196,0)");
          ctx.fillStyle = gr; ctx.fillRect(p.x - 10, p.y - 10, 20, 20);
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(p.x, p.y, pulse * 0.6, 0, Math.PI * 2); ctx.fill();
        }
      }
    };

    const loop = (t: number) => { if (visible) draw(t); raf = requestAnimationFrame(loop); };
    build();
    if (reduce) { heartProgress = heartRef.current ? 1 : 0; draw(0); }
    else raf = requestAnimationFrame(loop);

    let rt: number;
    const onResize = () => { clearTimeout(rt); rt = window.setTimeout(() => { build(); if (reduce) draw(0); }, 150); };
    const onVis = () => { visible = !document.hidden; };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  return <canvas ref={ref} aria-hidden className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} />;
}

import { useCallback, useEffect, useRef, useState } from "react";
import { config } from "../../data/config";
import { prefersReducedMotion } from "../../lib/utils";
import ChapterHeader from "../ui/ChapterHeader";

const CELL_W = 5.5;
const CELL_H = 9.2;
const MAX_COLS = 240;
const MAX_ROWS = 170;

type Crop = { x: number; y: number; width: number; height: number };
type Focus = { x: number; y: number };
type Portrait = (typeof config.binaryPortraits)[number];

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(start: number, end: number, value: number) {
  const t = clamp((value - start) / (end - start), 0, 1);
  return t * t * (3 - 2 * t);
}

function hash(x: number, y: number, time = 0) {
  const n = Math.sin(x * 127.1 + y * 311.7 + time * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function BinaryCanvas({
  src,
  crop,
  focus,
  label,
  active,
  reveal,
  zoom,
  opacity,
  onMissing,
}: {
  src: string;
  crop: Crop;
  focus: Focus;
  label: string;
  active: boolean;
  reveal: number;
  zoom: number;
  opacity: number;
  onMissing: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef<() => void>(() => {});
  const animationRef = useRef({ reveal, zoom });

  useEffect(() => {
    animationRef.current = { reveal, zoom };
    drawRef.current();
  }, [reveal, zoom]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx || !active) return;

    const image = new Image();
    const reducedMotion = prefersReducedMotion();
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let pixels: Uint8ClampedArray | null = null;
    let drawWidth = 0;
    let drawHeight = 0;
    let left = 0;
    let top = 0;
    let stopped = false;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      if (!width || !height || !image.naturalWidth) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const sourceWidth = crop.width * image.naturalWidth;
      const sourceHeight = crop.height * image.naturalHeight;
      const fit = Math.min(width / sourceWidth, height / sourceHeight) * 0.96;
      drawWidth = sourceWidth * fit;
      drawHeight = sourceHeight * fit;
      left = (width - drawWidth) / 2;
      top = (height - drawHeight) / 2;
      cols = Math.max(1, Math.min(MAX_COLS, Math.floor(drawWidth / CELL_W)));
      rows = Math.max(1, Math.min(MAX_ROWS, Math.floor(drawHeight / CELL_H)));

      const sample = document.createElement("canvas");
      sample.width = cols;
      sample.height = rows;
      const sampleContext = sample.getContext("2d", { willReadFrequently: true });
      if (!sampleContext) return;

      sampleContext.drawImage(
        image,
        crop.x * image.naturalWidth,
        crop.y * image.naturalHeight,
        sourceWidth,
        sourceHeight,
        0,
        0,
        cols,
        rows,
      );
      pixels = sampleContext.getImageData(0, 0, cols, rows).data;
    };

    const draw = () => {
      if (stopped || !pixels) return;
      const data = pixels;
      const state = animationRef.current;
      const revealAmount = reducedMotion ? 1 : clamp(state.reveal, 0, 1);
      const cameraZoom = reducedMotion ? 1 : state.zoom;
      const cellWidth = drawWidth / cols;
      const cellHeight = drawHeight / rows;
      const focusX = left + drawWidth * focus.x;
      const focusY = top + drawHeight * focus.y;

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(focusX, focusY);
      ctx.scale(cameraZoom, cameraZoom);
      ctx.translate(-focusX, -focusY);
      // A restrained photo pass beneath the glyphs keeps facial contours legible
      // through the brightest bokeh and light clothing in the supplied pictures.
      ctx.save();
      ctx.globalAlpha = 0.24 * smoothstep(0.04, 0.52, revealAmount);
      ctx.filter = "contrast(1.08) saturate(1.06)";
      ctx.drawImage(
        image,
        crop.x * image.naturalWidth,
        crop.y * image.naturalHeight,
        crop.width * image.naturalWidth,
        crop.height * image.naturalHeight,
        left,
        top,
        drawWidth,
        drawHeight,
      );
      ctx.restore();
      ctx.font = `bold ${cellHeight * 0.96}px "Courier New", ui-monospace, monospace`;
      ctx.textBaseline = "top";

      const maxDistance = Math.hypot(
        Math.max(focus.x, 1 - focus.x),
        Math.max(focus.y, 1 - focus.y),
      );
      const scrambleFrame = Math.floor(revealAmount * 84);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const normalizedX = col / Math.max(1, cols - 1);
          const normalizedY = row / Math.max(1, rows - 1);
          const distance = Math.hypot(normalizedX - focus.x, normalizedY - focus.y) / maxDistance;
          const arrival = 0.045 + distance * 0.82 + hash(col, row) * 0.075;
          const cellProgress = revealAmount - arrival;
          const x = left + col * cellWidth;
          const y = top + row * cellHeight;

          if (cellProgress < 0) {
            if (!reducedMotion && revealAmount > 0.015 && hash(col, row, scrambleFrame) > 0.982) {
              ctx.globalAlpha = 0.6;
              ctx.fillStyle = "#f4d99b";
              ctx.fillText(hash(col, row, scrambleFrame + 7) > 0.5 ? "0" : "1", x, y);
            }
            continue;
          }

          const index = (row * cols + col) * 4;
          const red = data[index];
          const green = data[index + 1];
          const blue = data[index + 2];
          const luminance = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
          const boostedTone = clamp((luminance - 0.06) * 1.32 + 0.2, 0, 1);
          const finalBit = boostedTone > hash(col, row) ? "1" : "0";
          const decode = clamp(cellProgress / 0.13, 0, 1);
          const isScrambling = !reducedMotion && decode < 1;
          const bit = isScrambling
            ? hash(col, row, scrambleFrame + Math.floor(cellProgress * 47)) > 0.5
              ? "0"
              : "1"
            : finalBit;

          // Give each binary value its own ink weight: 1s carry the bright photo colors,
          // while 0s retain a visible, darker shade to bring back facial and fabric detail.
          const lift = (channel: number) => Math.round(38 + 217 * Math.pow(channel / 255, 0.76));
          const shade = (channel: number) => Math.round(72 + channel * 0.34 + luminance * 18);
          const ink = bit === "1" ? lift : shade;
          const r = ink(red);
          const g = ink(green);
          const b = ink(blue);
          ctx.globalAlpha = 0.82 + decode * 0.18;
          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
          ctx.fillText(bit, x, y);
        }
      }

      ctx.restore();
      ctx.globalAlpha = 1;
    };

    drawRef.current = draw;
    image.onload = () => {
      if (stopped) return;
      resize();
      draw();
    };
    image.onerror = onMissing;
    image.src = src;

    const observer = new ResizeObserver(() => {
      if (!image.complete || !image.naturalWidth || stopped) return;
      resize();
      draw();
    });
    observer.observe(canvas);

    return () => {
      stopped = true;
      observer.disconnect();
      image.onload = null;
      image.onerror = null;
      drawRef.current = () => {};
    };
  }, [src, crop, focus, active, onMissing]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`${label}, revealed in bright animated binary digits`}
      className="absolute inset-0 h-full w-full drop-shadow-[0_0_24px_rgba(236,194,255,0.3)]"
      style={{ opacity }}
    />
  );
}

function PortraitLayer({
  portrait,
  active,
  reveal,
  zoom,
  opacity,
}: {
  portrait: Portrait;
  active: boolean;
  reveal: number;
  zoom: number;
  opacity: number;
}) {
  const [missing, setMissing] = useState(false);
  const markMissing = useCallback(() => setMissing(true), []);

  if (missing) return null;
  return (
    <BinaryCanvas
      src={portrait.src}
      crop={portrait.crop}
      focus={portrait.focus}
      label={portrait.label}
      active={active}
      reveal={reveal}
      zoom={zoom}
      opacity={opacity}
      onMissing={markMissing}
    />
  );
}

const backdropBits = Array.from({ length: 72 }, (_, index) => ({
  x: (index * 47.37 + 9) % 100,
  y: (index * 73.13 + 6) % 100,
  delay: `${-(index % 17) * 0.23}s`,
  bit: index % 3 === 0 ? "0" : "1",
}));

export default function BinaryPortrait() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(true);
        observer.disconnect();
      }
    }, { rootMargin: "800px 0px" });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const track = trackRef.current;
        if (!track) return;
        const travel = Math.max(1, track.offsetHeight - window.innerHeight);
        const nextProgress = clamp(-track.getBoundingClientRect().top / travel, 0, 1);
        setProgress((current) => Math.abs(current - nextProgress) < 0.001 ? current : nextProgress);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(frame);
    };
  }, [active]);

  const [first, second] = config.binaryPortraits;
  const transition = smoothstep(0.47, 0.64, progress);
  const firstReveal = clamp(progress / 0.38, 0, 1);
  const secondReveal = clamp((progress - 0.51) / 0.38, 0, 1);
  const firstZoom = 1.68 - smoothstep(0.02, 0.95, firstReveal) * 0.56;
  const secondZoom = 1.68 - smoothstep(0.02, 0.95, secondReveal) * 0.56;
  const currentPortrait = progress < 0.56 ? first : second;

  return (
    <section id="binary-portrait" className="relative z-10 pt-20 md:pt-28">
      <ChapterHeader
        no="after the credits"
        kicker="one last little surprise"
        title="A Portrait, Written in 0s and 1s"
        sub="Keep scrolling. The memories change, one bit at a time."
      />
      <div ref={trackRef} className="relative h-[400svh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#080418]">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 42%, rgba(97,54,128,.35), rgba(35,19,67,.4) 43%, rgba(7,4,22,.96) 100%), linear-gradient(130deg, rgba(239,186,126,.1), transparent 42%, rgba(111,113,255,.1))",
            }}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {backdropBits.map((item, index) => (
              <span
                key={index}
                className="absolute animate-pulse font-mono text-xs text-lavender/35"
                style={{ left: `${item.x}%`, top: `${item.y}%`, animationDelay: item.delay }}
              >
                {item.bit}
              </span>
            ))}
          </div>

          <PortraitLayer
            portrait={first}
            active={active}
            reveal={firstReveal}
            zoom={firstZoom}
            opacity={1 - transition}
          />
          <PortraitLayer
            portrait={second}
            active={active}
            reveal={secondReveal}
            zoom={secondZoom}
            opacity={transition}
          />

          <div className="pointer-events-none absolute inset-x-5 top-5 z-10 flex items-start justify-between gap-4 sm:inset-x-10 sm:top-8">
            <div className="rounded-xl border border-white/15 bg-[#0b0718]/65 px-4 py-3 shadow-[0_8px_40px_rgba(0,0,0,.25)] backdrop-blur-md">
              <p className="font-mono text-[9px] uppercase tracking-[.32em] text-gold sm:text-[10px]">
                // final_reveal · {progress < 0.56 ? "01 / 02" : "02 / 02"}
              </p>
              <p className="h-serif mt-1 text-lg italic text-white sm:text-2xl">{currentPortrait.label}</p>
            </div>
            <div className="rounded-full border border-white/15 bg-[#0b0718]/60 px-4 py-2 font-mono text-[9px] uppercase tracking-[.24em] text-white/80 backdrop-blur-md sm:text-[10px]">
              scroll to decode
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1 bg-white/10">
            <div
              className="h-full origin-left bg-gradient-to-r from-gold via-rose to-lavender shadow-[0_0_18px_rgba(255,205,147,.75)]"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

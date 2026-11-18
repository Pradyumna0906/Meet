import { useCallback, useEffect, useRef, useState } from "react";

export type MicState = "idle" | "listening" | "denied" | "unsupported";

/** Listens to the microphone and calls onBlow when sustained loud breath-like noise is detected. */
export function useBlow(onBlow: () => void) {
  const [state, setState] = useState<MicState>("idle");
  const cleanup = useRef<() => void>(() => {});
  const cb = useRef(onBlow);
  cb.current = onBlow;

  const stop = useCallback(() => { cleanup.current(); cleanup.current = () => {}; setState((s) => (s === "listening" ? "idle" : s)); }, []);

  const start = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) { setState("unsupported"); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AC();
      const src = ctx.createMediaStreamSource(stream);
      const an = ctx.createAnalyser(); an.fftSize = 512;
      src.connect(an);
      const buf = new Uint8Array(an.fftSize);
      let loud = 0, raf = 0, done = false;
      const tick = () => {
        an.getByteTimeDomainData(buf);
        let sum = 0; for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; sum += v * v; }
        const rms = Math.sqrt(sum / buf.length);
        loud = rms > 0.12 ? loud + 1 : Math.max(0, loud - 1);
        if (loud > 14 && !done) { done = true; cb.current(); cleanup.current(); return; }
        raf = requestAnimationFrame(tick);
      };
      cleanup.current = () => { cancelAnimationFrame(raf); stream.getTracks().forEach((t) => t.stop()); ctx.close().catch(() => {}); setState("idle"); };
      setState("listening");
      tick();
    } catch { setState("denied"); }
  }, []);

  useEffect(() => () => cleanup.current(), []);
  return { state, start, stop };
}

import { config } from "../data/config";

/**
 * Music engine. Uses /music/ambient.mp3 if it exists (never autoplays — only after a user click).
 * Otherwise falls back to a soft generated pad via WebAudio so the control always works.
 */
class MusicEngine {
  private el: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private nodes: OscillatorNode[] = [];
  private mode: "file" | "synth" | null = null;
  playing = false;
  private listeners = new Set<() => void>();

  subscribe(fn: () => void) { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; }
  private emit() { this.listeners.forEach((f) => f()); }

  private async fileExists(): Promise<boolean> {
    if (!config.musicFile) return false;
    try {
      const r = await fetch(config.musicFile, { method: "HEAD" });
      return r.ok && (r.headers.get("content-type") || "").startsWith("audio");
    } catch { return false; }
  }

  async start() {
    if (this.playing) return;
    if (!this.mode) this.mode = (await this.fileExists()) ? "file" : "synth";
    try {
      if (this.mode === "file") {
        if (!this.el) { this.el = new Audio(config.musicFile); this.el.loop = true; this.el.volume = 0.5; }
        await this.el.play();
      } else this.startSynth();
      this.playing = true;
    } catch { this.playing = false; }
    this.emit();
  }

  stop() {
    if (!this.playing) return;
    if (this.mode === "file") this.el?.pause();
    else this.stopSynth();
    this.playing = false;
    this.emit();
  }

  toggle() { return this.playing ? this.stop() : this.start(); }

  private startSynth() {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) throw new Error("no audio");
    if (!this.ctx) this.ctx = new AC();
    this.ctx.resume();
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 3);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass"; filter.frequency.value = 900;
    this.master.connect(filter).connect(ctx.destination);
    // Slow gentle chord progression (Am – F – C – G), drifting pads
    const chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [196, 261.6, 329.6], [196, 246.9, 293.7]];
    const voices = [0, 1, 2].map(() => {
      const o = ctx.createOscillator(); o.type = "sine";
      const g = ctx.createGain(); g.gain.value = 0.5;
      o.connect(g).connect(this.master!); o.start();
      this.nodes.push(o); return o;
    });
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.12;
    const lfoG = ctx.createGain(); lfoG.gain.value = 250;
    lfo.connect(lfoG).connect(filter.frequency); lfo.start(); this.nodes.push(lfo);
    let i = 0;
    const step = () => {
      const c = chords[i % chords.length];
      voices.forEach((v, k) => v.frequency.setTargetAtTime(c[k], ctx.currentTime, 1.8));
      i++;
    };
    step();
    (this as any)._timer = window.setInterval(step, 6000);
  }

  private stopSynth() {
    window.clearInterval((this as any)._timer);
    const ctx = this.ctx!;
    this.master?.gain.cancelScheduledValues(ctx.currentTime);
    this.master?.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
    const nodes = this.nodes; this.nodes = [];
    setTimeout(() => nodes.forEach((n) => { try { n.stop(); } catch {} }), 1500);
  }
}

export const music = new MusicEngine();

// Tiny event bus so any component can trigger global particle effects (see GlobalFx).
export type FxType = "confetti" | "fireworks" | "hearts" | "sparkle" | "heart";
export const fx = (type: FxType, x?: number, y?: number) =>
  window.dispatchEvent(new CustomEvent("fx", { detail: { type, x, y } }));

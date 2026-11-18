import { useSyncExternalStore } from "react";
import { music } from "../lib/audio";

export function useMusic() {
  const playing = useSyncExternalStore((cb) => music.subscribe(cb), () => music.playing);
  return { playing, toggle: () => music.toggle(), start: () => music.start() };
}

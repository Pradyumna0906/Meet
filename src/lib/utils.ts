export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isMobile = () => typeof window !== "undefined" && window.innerWidth < 768;

export const pick = <T,>(arr: T[], avoid?: T): T => {
  if (arr.length < 2) return arr[0];
  let v: T;
  do { v = arr[Math.floor(Math.random() * arr.length)]; } while (v === avoid);
  return v;
};

export const cn = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(" ");

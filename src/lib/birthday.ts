import { config } from "../data/config";

const IST_OFFSET_MS = 5.5 * 3600 * 1000; // Asia/Kolkata has no DST

interface Parts { y: number; m: number; d: number }

export function nowInTz(now = new Date()): Parts {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: config.timezone, year: "numeric", month: "2-digit", day: "2-digit" });
  const [y, m, d] = f.format(now).split("-").map(Number);
  return { y, m, d };
}

/** ?birthday=1 forces birthday mode, ?birthday=0 forces countdown (handy for testing). */
export function isBirthday(now = new Date()): boolean {
  const q = new URLSearchParams(window.location.search).get("birthday");
  if (q === "1") return true;
  if (q === "0") return false;
  const { m, d } = nowInTz(now);
  return m === config.birthday.month && d === config.birthday.day;
}

/** Milliseconds until the next birthday begins (00:00 IST). */
export function msUntilBirthday(now = new Date()): number {
  const { y, m, d } = nowInTz(now);
  const { month, day } = config.birthday;
  let year = y;
  if (m > month || (m === month && d >= day)) year += 1;
  const target = Date.UTC(year, month - 1, day) - IST_OFFSET_MS;
  return Math.max(0, target - now.getTime());
}

export function splitMs(ms: number) {
  const s = Math.floor(ms / 1000);
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
}

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal, X } from "lucide-react";
import { terminalCommands } from "../../data/terminal";
import { isBirthday, msUntilBirthday, splitMs } from "../../lib/birthday";

type Row = { kind: "in" | "out"; text: string };
const HELP = ["Available commands:", "", "  love", "  memories", "  why_you", "  future", "  secret", "  birthday", "  clear", "  exit"];

/** Hidden terminal for two CS students. Open with the >_ button or the ` key. */
export default function SecretTerminal() {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<Row[]>([{ kind: "out", text: "us-os v1.0 — type 'help' to begin." }]);
  const [val, setVal] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "`" && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 100); }, [open]);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [rows]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase().replace(/^\$\s*/, "");
    const out: string[] = [];
    if (!cmd) return;
    if (cmd === "clear") { setRows([]); return; }
    if (cmd === "exit") { setOpen(false); return; }
    if (cmd === "help") out.push(...HELP);
    else if (cmd === "birthday") {
      if (isBirthday()) out.push("🎂 It's today. Happy Birthday, my love.");
      else { const t = splitMs(msUntilBirthday()); out.push(`Birthday in ${t.days}d ${t.hours}h ${t.minutes}m ${t.seconds}s`, "Compiling surprise... █████░░░"); }
    } else if (terminalCommands[cmd]) out.push(...terminalCommands[cmd]);
    else out.push(`command not found: ${cmd}`, "Try 'help'.");
    setRows((r) => [...r, { kind: "in", text: raw }, ...out.map((t) => ({ kind: "out" as const, text: t }))]);
  };

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Open secret terminal"
        className="glass fixed bottom-4 right-4 z-[90] flex h-11 w-11 items-center justify-center rounded-full text-gold hover:text-white" style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}>
        <Terminal size={18} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label="Secret terminal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[250] flex items-end justify-center bg-[#05020f]/70 p-3 backdrop-blur-sm sm:items-center" onClick={() => setOpen(false)}>
            <motion.div initial={{ y: 40, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 40, opacity: 0 }} onClick={(e) => { e.stopPropagation(); inputRef.current?.focus(); }}
              className="flex h-[70svh] w-full max-w-2xl flex-col rounded-2xl border border-white/15 bg-[#080418]/95 font-mono text-[13px] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-lavender/70">
                <span>us@universe:~$</span>
                <button aria-label="Close terminal" onClick={() => setOpen(false)}><X size={16} /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-4">
                {rows.map((r, i) => (
                  <p key={i} className={`whitespace-pre-wrap ${r.kind === "in" ? "text-white" : "text-lavender/85"}`}>{r.kind === "in" && <span className="text-gold">$ </span>}{r.text || " "}</p>
                ))}
                <form onSubmit={(e) => { e.preventDefault(); run(val); setVal(""); }} className="flex">
                  <span className="mr-2 text-gold">$</span>
                  <input ref={inputRef} value={val} onChange={(e) => setVal(e.target.value)} autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label="Terminal command"
                    className="flex-1 bg-transparent text-white outline-none" />
                </form>
                <div ref={endRef} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

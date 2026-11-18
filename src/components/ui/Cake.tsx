import { AnimatePresence, motion } from "framer-motion";

const CANDLES = [58, 88, 120, 152, 182];

/** Animated SVG birthday cake. `lit` toggles the flames; smoke puffs when they go out. */
export default function Cake({ lit, candles = true }: { lit: boolean; candles?: boolean }) {
  return (
    <svg viewBox="0 0 240 230" className="mx-auto w-64 sm:w-80" role="img" aria-label={lit ? "Birthday cake with lit candles" : "Birthday cake, candles blown out"}>
      <defs>
        <linearGradient id="cakeA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6c9dc" /><stop offset="1" stopColor="#d98bb0" /></linearGradient>
        <linearGradient id="cakeB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8c6ff" /><stop offset="1" stopColor="#9a7be0" /></linearGradient>
        <radialGradient id="flame" cx=".5" cy=".7"><stop offset="0" stopColor="#fff7d6" /><stop offset=".5" stopColor="#f3c969" /><stop offset="1" stopColor="#f08a5d" stopOpacity="0" /></radialGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#f3dcae" stopOpacity=".5" /><stop offset="1" stopColor="#f3dcae" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="120" cy="212" rx="105" ry="10" fill="#000" opacity=".35" />
      <ellipse cx="120" cy="204" rx="100" ry="12" fill="#e8c98a" />
      <rect x="30" y="140" width="180" height="64" rx="10" fill="url(#cakeB)" />
      <path d="M30 150 q15 18 30 0 q15 18 30 0 q15 18 30 0 q15 18 30 0 q15 18 30 0 q15 18 30 0 v-10 h-180z" fill="#f4eaff" />
      <rect x="50" y="94" width="140" height="50" rx="10" fill="url(#cakeA)" />
      <path d="M50 104 q12 16 23 0 q12 16 23 0 q12 16 23 0 q12 16 23 0 q12 16 23 0 q12 16 22 0 v-10 h-140z" fill="#fff4f8" />
      <circle cx="75" cy="168" r="3" fill="#e8c98a" /><circle cx="120" cy="175" r="3" fill="#e8c98a" /><circle cx="165" cy="168" r="3" fill="#e8c98a" />
      {candles && CANDLES.map((x, i) => (
        <motion.g key={x} initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.18, type: "spring" }}>
          <rect x={x - 3.5} y="62" width="7" height="34" rx="2" fill={i % 2 ? "#e8c98a" : "#f2a6c4"} />
          <path d={`M${x - 3.5} 70 l7 4 M${x - 3.5} 78 l7 4 M${x - 3.5} 86 l7 4`} stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" />
          <AnimatePresence>
            {lit ? (
              <motion.g key="f" exit={{ opacity: 0, scale: 0.2 }} style={{ transformOrigin: `${x}px 62px` }}>
                <circle cx={x} cy="50" r="18" fill="url(#halo)" />
                <motion.ellipse cx={x} cy="52" rx="4.5" ry="9" fill="url(#flame)"
                  animate={{ ry: [9, 11, 8.5, 10, 9], rx: [4.5, 3.8, 4.8, 4, 4.5], rotate: [-4, 4, -3, 3, -4] }}
                  style={{ transformOrigin: `${x}px 60px`, transformBox: "fill-box" }}
                  transition={{ duration: 0.9 + i * 0.12, repeat: Infinity, ease: "easeInOut" }} />
              </motion.g>
            ) : (
              <motion.path key="s" d={`M${x} 58 q-6 -10 0 -18 q6 -8 0 -18`} stroke="#cfc4ee" strokeWidth="2" fill="none" strokeLinecap="round"
                initial={{ opacity: 0.7, pathLength: 0 }} animate={{ opacity: 0, pathLength: 1, y: -14 }} transition={{ duration: 2.2 }} />
            )}
          </AnimatePresence>
        </motion.g>
      ))}
    </svg>
  );
}

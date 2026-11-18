import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Starfield from "./components/ui/Starfield";
import CustomCursor from "./components/ui/CustomCursor";
import MusicButton from "./components/ui/MusicButton";
import EasterEgg from "./components/ui/EasterEgg";
import SecretTerminal from "./components/ui/SecretTerminal";
import GlobalFx from "./components/ui/GlobalFx";
import Loader from "./components/ui/Loader";
import SecretGate from "./components/chapters/SecretGate";
import Intro from "./components/chapters/Intro";
import Hero from "./components/chapters/Hero";
import { useLenis } from "./hooks/useLenis";
import { useBirthday } from "./hooks/useBirthday";

const Together = lazy(() => import("./components/chapters/Together"));
const Story = lazy(() => import("./components/chapters/Story"));
const GitLog = lazy(() => import("./components/chapters/GitLog"));
const MemoryStars = lazy(() => import("./components/chapters/MemoryStars"));
const Universe = lazy(() => import("./components/chapters/Universe"));
const World = lazy(() => import("./components/chapters/World"));
const Soundtrack = lazy(() => import("./components/chapters/Soundtrack"));
const TwelveReasons = lazy(() => import("./components/chapters/TwelveReasons"));
const Reasons = lazy(() => import("./components/chapters/Reasons"));
const Future = lazy(() => import("./components/chapters/Future"));
const Capsule = lazy(() => import("./components/chapters/Capsule"));
const Letter = lazy(() => import("./components/chapters/Letter"));
const Birthday = lazy(() => import("./components/chapters/Birthday"));
const FinalQuestion = lazy(() => import("./components/chapters/FinalQuestion"));

type Phase = "loading" | "gate" | "intro" | "main";

export default function App() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [taps, setTaps] = useState(0);
  const { birthday } = useBirthday();
  const entered = phase === "main";
  useLenis(entered);

  useEffect(() => { window.scrollTo(0, 0); }, [phase]);
  // Lock scroll until the story begins
  useEffect(() => {
    document.documentElement.style.overflow = entered ? "" : "hidden";
    return () => { document.documentElement.style.overflow = ""; };
  }, [entered]);

  return (
    <div className="relative min-h-screen bg-midnight">
      <div className="fixed inset-0 z-0" style={{ background: "radial-gradient(ellipse at 50% 0%, #2a1458 0%, #0e1233 45%, #0b0620 100%)" }} aria-hidden />
      <Starfield heart={phase === "intro"} />
      <CustomCursor />
      <GlobalFx />

      <AnimatePresence mode="wait">
        {phase === "loading" && <Loader key="loader" onDone={() => setPhase("gate")} />}
        {phase === "gate" && <SecretGate key="gate" onUnlock={() => setPhase("intro")} />}
        {phase === "intro" && <Intro key="intro" onEnter={() => setPhase("main")} />}
        {phase === "main" && (
          <motion.main key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6 }} className="relative z-10">
            <MusicButton />
            <SecretTerminal />
            {birthday && (
              <div className="fixed left-1/2 top-3 z-[90] -translate-x-1/2 rounded-full border border-gold/50 bg-[#1a0f3d]/80 px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest text-gold backdrop-blur"
                style={{ top: "max(.75rem, env(safe-area-inset-top))" }}>
                🎂 it’s your birthday
              </div>
            )}
            <Hero />
            <Suspense fallback={<div className="min-h-[50svh]" />}>
              <Together />
              <Story />
              <GitLog />
              <MemoryStars />
              <Universe />
              <World />
              <Soundtrack />
              <TwelveReasons />
              <Reasons />
              <Future />
              <Capsule />
              <Letter />
              <Birthday />
              {birthday && <FinalQuestion />}
            </Suspense>
            <footer className="relative z-10 pb-10 text-center">
              <button onClick={() => setTaps((t) => t + 1)} aria-label="A tiny star" className="p-4 text-lavender/30 transition hover:text-gold">✦</button>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
      <EasterEgg tapSignal={taps} />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useTypewriter } from "@/hooks/useTypewriter";
import { archiveSound } from "@/lib/sound";
import { GlitchText } from "@/components/GlitchText";

const LOADING_LINES = [
  "Opening forgotten memories...",
  "Searching old conversations...",
  "Finding Hiba archive...",
  "Loading broken heart...",
];

export function IntroScreen() {
  const router = useRouter();
  const [lineIndex, setLineIndex] = useState(0);
  const [phase, setPhase] = useState<"loading" | "reveal">("loading");
  const [starting, setStarting] = useState(false);

  const currentLine = LOADING_LINES[lineIndex] ?? "";
  const { displayed, done } = useTypewriter(currentLine, {
    speed: 42,
    onCharacter: () => archiveSound.playTypingTick(),
  });

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => {
      if (lineIndex < LOADING_LINES.length - 1) {
        setLineIndex((i) => i + 1);
      } else {
        setPhase("reveal");
      }
    }, 550);
    return () => clearTimeout(t);
  }, [done, lineIndex]);

  const handleStart = () => {
    setStarting(true);
    archiveSound.playConfirm();
    archiveSound.startHeartbeatLoop();
    setTimeout(() => router.push("/journey/1"), 900);
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <AnimatePresence mode="wait">
        {phase === "loading" && (
          <motion.div
            key="loading"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="font-terminal text-sm tracking-wider text-bloodrose/90 sm:text-base"
          >
            <p>
              {displayed}
              <span className="animate-pulse">_</span>
            </p>
            <div className="mt-6 flex justify-center gap-1">
              {LOADING_LINES.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 w-6 rounded-full transition-colors duration-500 ${
                    i <= lineIndex ? "bg-bloodrose" : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}

        {phase === "reveal" && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: starting ? 0 : 1 }}
            transition={{ duration: starting ? 0.9 : 1.4 }}
            className="flex flex-col items-center"
          >
            <motion.h1
              initial={{ opacity: 0, letterSpacing: "0.6em", filter: "blur(6px)" }}
              animate={{ opacity: 1, letterSpacing: "0.12em", filter: "blur(0px)" }}
              transition={{ duration: 1.6, ease: "easeOut" }}
              className="font-display text-4xl uppercase text-bone drop-shadow-[0_0_25px_rgba(255,23,68,0.45)] sm:text-6xl"
            >
              <GlitchText>💔 Hiba</GlitchText>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-2 font-terminal text-sm uppercase tracking-[0.6em] text-heartred/80"
            >
              Broken Hearts
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 1 }}
              className="mt-5 font-terminal text-sm italic text-bone/60 sm:text-base"
            >
              Some hearts break silently.
            </motion.p>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.8 }}
              onClick={handleStart}
              className="group relative mt-12 overflow-hidden rounded-sm border border-heartred/60 px-10 py-3 font-terminal text-xs uppercase tracking-[0.4em] text-bone transition-colors hover:text-void focus:outline-none focus-visible:ring-2 focus-visible:ring-heartred"
            >
              <span className="absolute inset-0 -translate-x-full bg-heartred transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative">💌 Enter</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

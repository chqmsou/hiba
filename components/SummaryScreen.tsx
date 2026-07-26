"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { HeartCrack, HeartHandshake } from "lucide-react";
import { useAnswers } from "@/hooks/useAnswers";
import { useTypewriter } from "@/hooks/useTypewriter";
import { QUESTIONS, TOTAL_QUESTIONS } from "@/lib/questions";
import { archiveSound } from "@/lib/sound";
import { saveCompletedJourney } from "@/lib/responses";

type SaveState = "idle" | "saving" | "saved" | "error";

const CLOSING_LINES = [
  "Some hearts break...",
  "But some memories stay forever.",
  "Some people leave...",
  "But their presence remains.",
  "Maybe some stories don't end...",
  "They just become memories.",
];

export function SummaryScreen() {
  const router = useRouter();
  const { answers, hydrated, clearAnswers } = useAnswers();
  const [stage, setStage] = useState<"recap" | "closing" | "fade">("recap");
  const [lineIndex, setLineIndex] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [healed, setHealed] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>("idle");

  useEffect(() => {
    if (!hydrated || saveState !== "idle") return;
    const answeredCount = Object.keys(answers).length;
    if (answeredCount < TOTAL_QUESTIONS) return;

    let cancelled = false;
    setSaveState("saving");
    saveCompletedJourney(answers).then((result) => {
      if (cancelled) return;
      setSaveState(result.ok ? "saved" : "error");
    });
    return () => {
      cancelled = true;
    };
  }, [hydrated, answers, saveState]);

  const currentLine = CLOSING_LINES[lineIndex] ?? "";
  const { displayed, done } = useTypewriter(
    stage === "closing" ? currentLine : "",
    { speed: 45, onCharacter: () => archiveSound.playTypingTick() }
  );

  useEffect(() => {
    if (stage !== "closing" || !done) return;
    const t = setTimeout(() => {
      if (lineIndex < CLOSING_LINES.length - 1) {
        setLineIndex((i) => i + 1);
        if (lineIndex + 1 === CLOSING_LINES.length - 2) {
          setHealed(true);
          archiveSound.playConfirm();
        }
      } else {
        setTimeout(() => {
          setFadeOut(true);
          archiveSound.stopHeartbeatLoop();
        }, 1600);
      }
    }, 950);
    return () => clearTimeout(t);
  }, [done, stage, lineIndex]);

  const answeredList = QUESTIONS.map((q) => answers[q.id]).filter(Boolean);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
      <AnimatePresence mode="wait">
        {stage === "recap" && hydrated && (
          <motion.div
            key="recap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-xl rounded-sm border border-heartred/20 bg-card/40 px-6 py-10 shadow-[0_0_60px_rgba(255,23,68,0.08)] sm:px-10"
          >
            <p className="mb-8 font-terminal text-[11px] uppercase tracking-[0.5em] text-heartred/70">
              💌 A letter, finally answered
            </p>
            <div className="flex flex-col gap-4 text-left">
              {answeredList.map((a, i) => (
                <motion.div
                  key={a.questionId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="rounded-sm border border-white/10 bg-void/40 px-4 py-3"
                >
                  <p className="font-terminal text-[10px] uppercase tracking-widest text-bone/40">
                    {a.prompt}
                  </p>
                  <p className="mt-1 font-display text-base text-bone">
                    {a.optionLabel}
                  </p>
                </motion.div>
              ))}
            </div>

            <p className="mt-6 font-terminal text-[10px] uppercase tracking-[0.3em] text-bone/30">
              {saveState === "saving" && "Sealing this letter..."}
              {saveState === "saved" && "Letter sealed. 💌"}
              {saveState === "error" &&
                "Could not send this letter. It stays with you only."}
            </p>

            <button
              onClick={() => setStage("closing")}
              className="mt-6 rounded-sm border border-heartred/50 px-8 py-3 font-terminal text-xs uppercase tracking-[0.3em] text-bone transition hover:bg-heartred/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-heartred"
            >
              Continue
            </button>
          </motion.div>
        )}

        {stage === "closing" && (
          <motion.div
            key="closing"
            initial={{ opacity: 0 }}
            animate={{ opacity: fadeOut ? 0 : 1 }}
            transition={{ duration: fadeOut ? 3 : 1 }}
            className="flex flex-col items-center gap-8"
          >
            <div className="relative h-16 w-16">
              <AnimatePresence mode="wait">
                {!healed ? (
                  <motion.div
                    key="broken"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6, rotate: -8 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <HeartCrack
                      size={56}
                      className="text-heartred drop-shadow-[0_0_18px_rgba(255,23,68,0.5)]"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="healed"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <HeartHandshake
                      size={56}
                      className="animate-heartbeat text-softpink drop-shadow-[0_0_20px_rgba(255,105,180,0.55)]"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <p className="font-display text-xl italic text-bone/90 sm:text-2xl">
              {displayed}
              <span className="animate-pulse">_</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {fadeOut && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1.5 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-void"
        >
          <button
            onClick={() => {
              clearAnswers();
              router.push("/");
            }}
            className="font-terminal text-xs uppercase tracking-[0.4em] text-bone/50 transition hover:text-bone"
          >
            🖤 Reopen the archive
          </button>
        </motion.div>
      )}
    </main>
  );
}

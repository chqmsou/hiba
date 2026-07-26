"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Question } from "@/types";
import { useAnswers } from "@/hooks/useAnswers";
import { ProgressBar } from "@/components/ProgressBar";
import { HeartbeatVignette } from "@/components/effects/HeartbeatVignette";
import { archiveSound } from "@/lib/sound";
import { TOTAL_QUESTIONS } from "@/lib/questions";

export function QuestionScreen({ question }: { question: Question }) {
  const router = useRouter();
  const { answers, saveAnswer } = useAnswers();
  const stored = answers[question.id];
  const [selected, setSelected] = useState<string | null>(stored?.optionId ?? null);

  useEffect(() => {
    archiveSound.startHeartbeatLoop();
  }, []);

  const handleSelect = (optionId: string) => {
    setSelected(optionId);
    archiveSound.playConfirm();
  };

  const goNext = () => {
    if (!selected) return;
    const option = question.options.find((o) => o.id === selected);
    if (option) {
      saveAnswer({
        questionId: question.id,
        prompt: question.prompt,
        optionId: option.id,
        optionLabel: option.label,
      });
    }
    if (question.id >= TOTAL_QUESTIONS) {
      router.push("/summary");
    } else {
      router.push(`/journey/${question.id + 1}`);
    }
  };

  const goBack = () => {
    if (question.id <= 1) {
      router.push("/");
    } else {
      router.push(`/journey/${question.id - 1}`);
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <ProgressBar current={question.id} total={TOTAL_QUESTIONS} />
      <HeartbeatVignette />

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="flex w-full max-w-xl flex-col items-center text-center"
        >
          <span className="mb-6 font-terminal text-[11px] uppercase tracking-[0.5em] text-heartred/70">
            Entry {String(question.id).padStart(2, "0")}
          </span>

          <h2 className="font-display text-2xl leading-snug text-bone sm:text-3xl">
            {question.prompt}
          </h2>

          <div className="mt-10 flex w-full flex-col gap-3">
            {question.options.map((option, idx) => {
              const active = selected === option.id;
              return (
                <motion.button
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + idx * 0.08, duration: 0.5 }}
                  className={`w-full rounded-sm border px-5 py-4 text-left font-terminal text-sm transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-heartred ${
                    active
                      ? "border-heartred bg-heartred/10 text-bone shadow-[0_0_18px_rgba(255,23,68,0.35)]"
                      : "border-white/10 bg-card/60 text-bone/70 hover:border-softpink/50 hover:text-bone"
                  }`}
                >
                  {option.label}
                </motion.button>
              );
            })}
          </div>

          <div className="mt-12 flex w-full items-center justify-between">
            <button
              onClick={goBack}
              className="flex items-center gap-1 font-terminal text-xs uppercase tracking-[0.3em] text-bone/50 transition hover:text-bone focus:outline-none focus-visible:ring-2 focus-visible:ring-heartred"
            >
              <ChevronLeft size={14} /> Back
            </button>
            <button
              onClick={goNext}
              disabled={!selected}
              className="flex items-center gap-1 rounded-sm border border-heartred/50 px-6 py-2 font-terminal text-xs uppercase tracking-[0.3em] text-bone transition disabled:cursor-not-allowed disabled:opacity-30 enabled:hover:bg-heartred/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-heartred"
            >
              Continue <ChevronRight size={14} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </main>
  );
}

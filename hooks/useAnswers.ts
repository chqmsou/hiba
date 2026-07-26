"use client";

import { useCallback, useEffect, useState } from "react";
import { AnswersMap, StoredAnswer } from "@/types";

const STORAGE_KEY = "broken-love-hiba:answers";

function readStorage(): AnswersMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AnswersMap) : {};
  } catch {
    return {};
  }
}

export function useAnswers() {
  const [answers, setAnswers] = useState<AnswersMap>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setAnswers(readStorage());
    setHydrated(true);
  }, []);

  const saveAnswer = useCallback((answer: StoredAnswer) => {
    setAnswers((prev) => {
      const next = { ...prev, [answer.questionId]: answer };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // storage unavailable, journey still works in-memory
      }
      return next;
    });
  }, []);

  const clearAnswers = useCallback(() => {
    setAnswers({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  return { answers, saveAnswer, clearAnswers, hydrated };
}

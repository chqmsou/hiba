"use client";

import { useEffect, useRef, useState } from "react";

interface Options {
  speed?: number;
  startDelay?: number;
  onCharacter?: () => void;
  onDone?: () => void;
}

export function useTypewriter(text: string, options: Options = {}) {
  const { speed = 35, startDelay = 0, onCharacter, onDone } = options;
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const callbacksRef = useRef({ onCharacter, onDone });
  callbacksRef.current = { onCharacter, onDone };

  useEffect(() => {
    let cancelled = false;
    let tickTimeout: ReturnType<typeof setTimeout> | undefined;
    let i = 0;
    setDisplayed("");
    setDone(false);

    const tick = () => {
      if (cancelled) return;
      i += 1;
      setDisplayed(text.slice(0, i));
      callbacksRef.current.onCharacter?.();
      if (i < text.length) {
        const jitter = speed + (Math.random() * speed * 0.6 - speed * 0.3);
        tickTimeout = setTimeout(tick, jitter);
      } else {
        setDone(true);
        callbacksRef.current.onDone?.();
      }
    };

    const startTimeout = setTimeout(() => {
      if (text.length === 0) {
        setDone(true);
        callbacksRef.current.onDone?.();
        return;
      }
      tick();
    }, startDelay);

    return () => {
      cancelled = true;
      clearTimeout(startTimeout);
      clearTimeout(tickTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed, startDelay]);

  return { displayed, done };
}

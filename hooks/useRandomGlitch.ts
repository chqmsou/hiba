"use client";

import { useEffect, useState } from "react";

/**
 * Fires an occasional glitch "pulse" at randomized intervals so the archive
 * never feels perfectly stable. Returns true for a short burst, then resets.
 */
export function useRandomGlitch(minMs = 4000, maxMs = 11000) {
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    let burstTimeout: ReturnType<typeof setTimeout>;

    const schedule = () => {
      const wait = minMs + Math.random() * (maxMs - minMs);
      timeout = setTimeout(() => {
        setGlitching(true);
        burstTimeout = setTimeout(() => {
          setGlitching(false);
          schedule();
        }, 140 + Math.random() * 180);
      }, wait);
    };

    schedule();
    return () => {
      clearTimeout(timeout);
      clearTimeout(burstTimeout);
    };
  }, [minMs, maxMs]);

  return glitching;
}

"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const EMOJI_SET = ["💔", "🥀", "🌹", "💌", "🖤", "✨"];

export function EmojiParticles({ count = 14 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        key: i,
        emoji: EMOJI_SET[i % EMOJI_SET.length],
        left: Math.random() * 100,
        size: 12 + Math.random() * 10,
        duration: 16 + Math.random() * 14,
        delay: Math.random() * 12,
        drift: Math.random() * 40 - 20,
      })),
    [count]
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[22] overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.key}
          className="absolute select-none opacity-0"
          style={{
            left: `${p.left}%`,
            top: "105%",
            fontSize: p.size,
            filter: "drop-shadow(0 0 6px rgba(255,23,68,0.25))",
          }}
          animate={{
            top: ["105%", "-10%"],
            x: [0, p.drift],
            opacity: [0, 0.35, 0.35, 0],
            rotate: [0, p.drift > 0 ? 25 : -25],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {p.emoji}
        </motion.span>
      ))}
    </div>
  );
}

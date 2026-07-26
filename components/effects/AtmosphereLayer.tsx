"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

export function AtmosphereLayer() {
  const dust = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, i) => ({
        key: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1 + Math.random() * 2,
        duration: 12 + Math.random() * 18,
        delay: Math.random() * 10,
      })),
    []
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[20] overflow-hidden">
      {/* dark fog */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 30%, rgba(92,26,43,0.18), transparent 70%), radial-gradient(50% 40% at 80% 70%, rgba(139,0,0,0.12), transparent 70%)",
        }}
        animate={{ opacity: [0.6, 1, 0.7, 0.9, 0.6] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* drifting dust motes */}
      {dust.map((p) => (
        <motion.span
          key={p.key}
          className="absolute rounded-full bg-bone/40"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 10, -10, 0],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

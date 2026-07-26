"use client";

import { motion } from "framer-motion";

export function HeartbeatVignette() {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[30]"
      style={{
        background:
          "radial-gradient(120% 100% at 50% 50%, transparent 40%, rgba(139,0,0,0.25) 100%)",
      }}
      animate={{ opacity: [0.5, 0.85, 0.5, 0.75, 0.5] }}
      transition={{
        duration: 1.8,
        repeat: Infinity,
        ease: "easeInOut",
        times: [0, 0.14, 0.28, 0.42, 1],
      }}
    />
  );
}

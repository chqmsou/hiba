"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="fixed left-0 right-0 top-0 z-[75] flex flex-col items-center gap-2 pt-4">
      <div className="flex gap-1.5">
        {Array.from({ length: total }).map((_, i) => {
          const filled = i < current;
          return (
            <motion.span
              key={i}
              initial={false}
              animate={{ scale: filled ? 1 : 0.85 }}
              transition={{ duration: 0.4 }}
            >
              <Heart
                size={14}
                className={
                  filled
                    ? "fill-heartred text-heartred drop-shadow-[0_0_6px_rgba(255,23,68,0.7)]"
                    : "text-bone/15"
                }
              />
            </motion.span>
          );
        })}
      </div>
      <div className="font-terminal text-[10px] tracking-[0.3em] text-bone/40">
        {String(current).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
    </div>
  );
}

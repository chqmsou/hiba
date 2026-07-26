"use client";

import { useRandomGlitch } from "@/hooks/useRandomGlitch";

export function VHSGlitch() {
  const glitching = useRandomGlitch();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[57] transition-opacity duration-100"
      style={{ opacity: glitching ? 1 : 0 }}
    >
      <div
        className="absolute inset-0 mix-blend-screen"
        style={{
          background:
            "linear-gradient(transparent 0%, rgba(139,0,0,0.25) 2%, transparent 4%, transparent 40%, rgba(92,26,43,0.3) 42%, transparent 44%)",
          transform: "translateY(0)",
        }}
      />
      <div
        className="absolute left-0 right-0 h-[6px] bg-bloodrose/40 mix-blend-screen"
        style={{ top: "32%" }}
      />
      <div
        className="absolute left-0 right-0 h-[3px] bg-bone/20 mix-blend-screen"
        style={{ top: "68%" }}
      />
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: "hue-rotate(15deg)",
        }}
      />
    </div>
  );
}

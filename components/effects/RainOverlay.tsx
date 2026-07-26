"use client";

import { useMemo } from "react";

export function RainOverlay() {
  const drops = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 4,
        duration: 0.6 + Math.random() * 0.8,
        height: 40 + Math.random() * 80,
        opacity: 0.05 + Math.random() * 0.12,
        key: i,
      })),
    []
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[40] overflow-hidden">
      {drops.map((d) => (
        <span
          key={d.key}
          className="absolute top-[-10%] w-px bg-gradient-to-b from-transparent via-bone to-transparent"
          style={{
            left: `${d.left}%`,
            height: `${d.height}px`,
            opacity: d.opacity,
            animation: `rainfall ${d.duration}s linear infinite`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes rainfall {
          from { transform: translateY(-10vh); }
          to { transform: translateY(110vh); }
        }
      `}</style>
    </div>
  );
}

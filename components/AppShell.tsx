"use client";

import { ReactNode, useEffect } from "react";
import { FilmGrain } from "@/components/effects/FilmGrain";
import { Scanlines } from "@/components/effects/Scanlines";
import { VHSGlitch } from "@/components/effects/VHSGlitch";
import { RainOverlay } from "@/components/effects/RainOverlay";
import { AtmosphereLayer } from "@/components/effects/AtmosphereLayer";
import { EmojiParticles } from "@/components/effects/EmojiParticles";
import { GlowCursor } from "@/components/effects/GlowCursor";
import { SoundControls } from "@/components/SoundControls";
import { CinematicBars } from "@/components/CinematicBars";
import { archiveSound } from "@/lib/sound";

export function AppShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    const start = () => {
      archiveSound.startAmbient();
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
    window.addEventListener("pointerdown", start);
    window.addEventListener("keydown", start);
    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-void text-bone">
      <AtmosphereLayer />
      <EmojiParticles />
      <RainOverlay />
      <div className="relative z-10">{children}</div>
      <Scanlines />
      <VHSGlitch />
      <FilmGrain />
      <CinematicBars />
      <GlowCursor />
      <SoundControls />
    </div>
  );
}

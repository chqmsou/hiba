"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { archiveSound } from "@/lib/sound";

export function SoundControls() {
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    archiveSound.setVolume(volume);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    archiveSound.setMuted(next);
  };

  const changeVolume = (v: number) => {
    setVolume(v);
    archiveSound.setVolume(v);
    if (v > 0 && muted) {
      setMuted(false);
      archiveSound.setMuted(false);
    }
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-[80] flex items-center gap-2 rounded-full border border-white/10 bg-void/70 px-3 py-2 font-terminal text-xs text-bone backdrop-blur-sm"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onClick={toggleMute}
        aria-label={muted ? "Unmute archive sound" : "Mute archive sound"}
        aria-pressed={muted}
        className="flex h-7 w-7 items-center justify-center rounded-full text-bone/80 transition hover:text-bloodrose focus:outline-none focus-visible:ring-2 focus-visible:ring-bloodrose"
      >
        {muted || volume === 0 ? (
          <VolumeX size={16} />
        ) : (
          <Volume2 size={16} />
        )}
      </button>
      <input
        aria-label="Archive volume"
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={muted ? 0 : volume}
        onChange={(e) => changeVolume(parseFloat(e.target.value))}
        className={`h-1 accent-bloodrose transition-all duration-300 ${
          open ? "w-20 opacity-100" : "w-0 opacity-0"
        }`}
      />
    </div>
  );
}

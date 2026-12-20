"use client";

import { Music, Music4 } from "lucide-react";
import { useMusic } from "./MusicProvider";

export default function MusicToggle() {
  const { muted, toggleMute } = useMusic();

  return (
    <button
      onClick={toggleMute}
      aria-label={muted ? "Unmute background music" : "Mute background music"}
      className="fixed bottom-6 right-6 z-[120] flex items-center justify-center w-12 h-12 rounded-full bg-ink-900 text-gold-300 shadow-[0_14px_30px_-10px_rgba(36,23,17,0.5)] hover:bg-gold-400 hover:text-ink-900 transition-colors"
    >
      {!muted ? (
        <Music4 size={20} className="animate-pulse" />
      ) : (
        <Music size={20} />
      )}
    </button>
  );
}

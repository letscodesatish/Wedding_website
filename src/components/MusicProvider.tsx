"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type MusicContextValue = {
  muted: boolean;
  toggleMute: () => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return ctx;
}

function fadeInVolume(audio: HTMLAudioElement, durationMs: number) {
  const start = performance.now();
  const from = audio.volume;
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / durationMs);
    audio.volume = from + (1 - from) * t;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function MusicProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadedRef = useRef(false);

  // Try genuinely audible autoplay the moment the app mounts. Most browsers
  // block this, which is fine — it costs nothing to try, and the fallback
  // below keeps the track silently looping (buffered and ready) until a
  // real interaction arrives.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.volume = 0;
    audio.muted = false;
    audio
      .play()
      .then(() => setMuted(false))
      .catch(() => {
        audio.muted = true;
        audio.play().catch(() => {});
      });
  }, []);

  // Keep the audio element's muted flag in sync with the toggle, and — only
  // the very first time sound is unlocked — ease the volume in rather than
  // snapping straight to full, for a gentler reveal.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
    if (!muted && !fadedRef.current) {
      fadedRef.current = true;
      audio.volume = 0;
      fadeInVolume(audio, 1400);
    }
  }, [muted]);

  // Browsers only allow audible playback once the page has had a genuine
  // user gesture. The very first tap/click/key anywhere — including the tap
  // that opens the gate — unlocks it immediately, synchronously inside that
  // gesture (required by mobile Safari), never showing an error either way.
  useEffect(() => {
    const ensureAudible = () => {
      const audio = audioRef.current;
      if (audio && audio.muted) {
        audio.muted = false;
        audio.play().catch(() => {});
      }
      setMuted(false);
    };
    document.addEventListener("pointerdown", ensureAudible, { once: true });
    document.addEventListener("touchstart", ensureAudible, { once: true });
    document.addEventListener("keydown", ensureAudible, { once: true });
    return () => {
      document.removeEventListener("pointerdown", ensureAudible);
      document.removeEventListener("touchstart", ensureAudible);
      document.removeEventListener("keydown", ensureAudible);
    };
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => !m);
  }, []);

  return (
    <MusicContext.Provider value={{ muted, toggleMute }}>
      <audio ref={audioRef} src="/music/ganesh.mp3" preload="auto" />
      {children}
    </MusicContext.Provider>
  );
}

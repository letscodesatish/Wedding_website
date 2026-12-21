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

// The two wedding songs, played one after another, looping, once the gate
// has opened onto the landing page.
const SONG_PLAYLIST = ["j02TgIBr2Nw", "v1rRI4GYTdY"];

type YTPlayerState = -1 | 0 | 1 | 2 | 3 | 5;

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  loadVideoById: (videoId: string) => void;
  destroy: () => void;
}

interface YTPlayerEvent {
  data: YTPlayerState;
  target: YTPlayer;
}

interface YTErrorEvent {
  data: number;
  target: YTPlayer;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (e: YTPlayerEvent) => void;
        onStateChange?: (e: YTPlayerEvent) => void;
        onError?: (e: YTErrorEvent) => void;
      };
    }
  ) => YTPlayer;
  PlayerState: { ENDED: number };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

type MusicContextValue = {
  muted: boolean;
  toggleMute: () => void;
  startSongs: () => void;
  unlock: () => void;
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
  const mutedRef = useRef(true);
  const modeRef = useRef<"ganesh" | "songs">("ganesh");
  const unlockedRef = useRef(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const songIndexRef = useRef(0);
  const readyRef = useRef(false);

  // Try genuinely audible autoplay the moment the app mounts. Most browsers
  // block this, which is fine — it costs nothing to try, and the fallback
  // below keeps the track silently looping (buffered and ready) until a
  // real interaction arrives. This promise can settle well after a user has
  // already tapped (slow devices, slow hydration) — guard it with
  // `unlockedRef` so it never stomps back over a gesture-driven unmute that
  // already happened in the meantime.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.volume = 0;
    audio.muted = false;
    audio
      .play()
      .then(() => {
        if (!unlockedRef.current) setMuted(false);
      })
      .catch(() => {
        if (unlockedRef.current) return;
        audio.muted = true;
        audio.play().catch(() => {});
      });
  }, []);

  // Keep the active source's muted flag in sync with the toggle, and — only
  // the very first time sound is unlocked — ease the volume in rather than
  // snapping straight to full. Kept very short on purpose: this first unlock
  // happens for the Ganesh track, which only has ~1.6s before the gate hands
  // off to the wedding songs — a slow fade here meant it was still ramping
  // up from near-silence when it got cut off, so it never sounded audible.
  useEffect(() => {
    mutedRef.current = muted;
    if (modeRef.current === "songs" && playerRef.current) {
      if (muted) playerRef.current.mute();
      else playerRef.current.unMute();
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
    if (!muted && !fadedRef.current) {
      fadedRef.current = true;
      audio.volume = 0;
      fadeInVolume(audio, 150);
    }
  }, [muted]);

  // Browsers only allow audible playback once the page has had a genuine
  // user gesture. Call this synchronously inside any real gesture (required
  // by mobile Safari) to try to make the active track audible. It's safe to
  // call repeatedly: a single failed attempt (slow network, audio not
  // buffered enough yet, a gesture the browser didn't count) no longer
  // permanently gives up — `unlockedRef` only flips once play() has actually
  // resolved, so every later tap keeps retrying until it genuinely works.
  const unlock = useCallback(() => {
    mutedRef.current = false;
    setMuted(false);
    if (modeRef.current === "songs" && playerRef.current) {
      playerRef.current.unMute();
      playerRef.current.playVideo();
      unlockedRef.current = true;
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = false;
    audio
      .play()
      .then(() => {
        unlockedRef.current = true;
      })
      .catch(() => {});
  }, []);

  // The very first tap/click/key anywhere unlocks it — and every one after
  // that keeps trying, in case the first attempt didn't actually take.
  useEffect(() => {
    document.addEventListener("pointerdown", unlock);
    document.addEventListener("touchstart", unlock);
    document.addEventListener("keydown", unlock);
    return () => {
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("touchstart", unlock);
      document.removeEventListener("keydown", unlock);
    };
  }, [unlock]);

  const handleSongEnded = useCallback(() => {
    songIndexRef.current = (songIndexRef.current + 1) % SONG_PLAYLIST.length;
    playerRef.current?.loadVideoById(SONG_PLAYLIST[songIndexRef.current]);
  }, []);

  const createSongsPlayer = useCallback(() => {
    const createPlayer = () => {
      if (!mountRef.current || playerRef.current) return;
      playerRef.current = new window.YT!.Player(mountRef.current, {
        videoId: SONG_PLAYLIST[0],
        playerVars: {
          autoplay: 1,
          mute: mutedRef.current ? 1 : 0,
          controls: 0,
          disablekb: 1,
          modestbranding: 1,
          playsinline: 1,
          fs: 0,
          enablejsapi: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            readyRef.current = true;
            if (mutedRef.current) e.target.mute();
            else e.target.unMute();
            e.target.playVideo();
          },
          onStateChange: (e) => {
            if (window.YT && e.data === window.YT.PlayerState.ENDED) {
              handleSongEnded();
            }
          },
          onError: () => {
            handleSongEnded();
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
      return;
    }
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      createPlayer();
    };
    if (!document.getElementById("youtube-iframe-api")) {
      const tag = document.createElement("script");
      tag.id = "youtube-iframe-api";
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
    }
  }, [handleSongEnded]);

  // Called once the gate has opened onto the landing page: the Ganesh track
  // hands off to the two wedding songs, which then loop between themselves
  // for the rest of the visit.
  const startSongs = useCallback(() => {
    modeRef.current = "songs";
    songIndexRef.current = 0;
    audioRef.current?.pause();
    if (!playerRef.current) {
      createSongsPlayer();
    } else if (readyRef.current) {
      playerRef.current.loadVideoById(SONG_PLAYLIST[0]);
      if (!mutedRef.current) playerRef.current.unMute();
      playerRef.current.playVideo();
    }
  }, [createSongsPlayer]);

  useEffect(() => {
    return () => {
      playerRef.current?.destroy?.();
      playerRef.current = null;
      readyRef.current = false;
    };
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => !m);
  }, []);

  return (
    <MusicContext.Provider value={{ muted, toggleMute, startSongs, unlock }}>
      <audio ref={audioRef} src="/music/ganesh.mp3" preload="auto" />
      <div
        aria-hidden
        style={{
          position: "fixed",
          width: 1,
          height: 1,
          top: -9999,
          left: -9999,
          overflow: "hidden",
        }}
      >
        <div ref={mountRef} />
      </div>
      {children}
    </MusicContext.Provider>
  );
}

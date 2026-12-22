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

// Plays while the gate is closed/opening, looping until the handoff below.
const GATE_VIDEO_ID = "-hhYkquKovY";

// The two wedding songs, played one after another, looping, once the gate
// has opened onto the landing page.
const SONG_PLAYLIST = ["sfyDlrl2kgw", "boeim-VkxN4"];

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

export default function MusicProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(true);
  const mutedRef = useRef(true);
  const modeRef = useRef<"gate" | "songs">("gate");

  const mountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const songIndexRef = useRef(0);
  const readyRef = useRef(false);

  const handleSongEnded = useCallback(() => {
    songIndexRef.current = (songIndexRef.current + 1) % SONG_PLAYLIST.length;
    playerRef.current?.loadVideoById(SONG_PLAYLIST[songIndexRef.current]);
  }, []);

  // Create a single YouTube player the moment the app mounts, starting on
  // the gate's track (muted — audible autoplay needs a real gesture, which
  // `unlock` below supplies). It stays alive for the whole visit: reaching
  // the landing page just swaps its video instead of creating a new player.
  useEffect(() => {
    const createPlayer = () => {
      if (!mountRef.current || playerRef.current) return;
      playerRef.current = new window.YT!.Player(mountRef.current, {
        videoId: GATE_VIDEO_ID,
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: GATE_VIDEO_ID,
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
            if (modeRef.current === "songs") {
              e.target.loadVideoById(SONG_PLAYLIST[songIndexRef.current]);
            }
            e.target.playVideo();
          },
          onStateChange: (e) => {
            if (
              window.YT &&
              e.data === window.YT.PlayerState.ENDED &&
              modeRef.current === "songs"
            ) {
              handleSongEnded();
            }
          },
          onError: () => {
            if (modeRef.current === "songs") handleSongEnded();
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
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
    }

    return () => {
      playerRef.current?.destroy?.();
      playerRef.current = null;
      readyRef.current = false;
    };
  }, [handleSongEnded]);

  // Keep the player's mute state in sync with the toggle.
  useEffect(() => {
    mutedRef.current = muted;
    if (!playerRef.current || !readyRef.current) return;
    if (muted) playerRef.current.mute();
    else playerRef.current.unMute();
  }, [muted]);

  // Browsers only allow audible playback once the page has had a genuine
  // user gesture. Call this synchronously inside any real gesture (required
  // by mobile Safari) to try to make the active track audible. Safe to call
  // repeatedly — every tap/key keeps retrying until the player is actually
  // ready and unmuted.
  const unlock = useCallback(() => {
    mutedRef.current = false;
    setMuted(false);
    if (playerRef.current && readyRef.current) {
      playerRef.current.unMute();
      playerRef.current.playVideo();
    }
  }, []);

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

  // Called once the gate has opened onto the landing page: swaps the same
  // player over to the two wedding songs, which then loop between
  // themselves for the rest of the visit.
  const startSongs = useCallback(() => {
    modeRef.current = "songs";
    songIndexRef.current = 0;
    if (playerRef.current && readyRef.current) {
      playerRef.current.loadVideoById(SONG_PLAYLIST[0]);
    }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => !m);
  }, []);

  return (
    <MusicContext.Provider value={{ muted, toggleMute, startSongs, unlock }}>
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

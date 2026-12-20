"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

// Wedding songs — played one after another once the invitation is opened
const SONG_PLAYLIST = ["j02TgIBr2Nw", "v1rRI4GYTdY"];

type YTPlayerState = -1 | 0 | 1 | 2 | 3 | 5;

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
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
  unmute: () => void;
  playGanesh: () => void;
  stopGanesh: () => void;
  ganeshEnded: boolean;
  startSongs: () => void;
  songsStarted: boolean;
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
  const [ganeshEnded, setGaneshEnded] = useState(false);
  const [songsStarted, setSongsStarted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const mutedRef = useRef(true);
  const modeRef = useRef<"ganesh" | "songs" | null>(null);
  const songIndexRef = useRef(0);
  const readyRef = useRef(false);

  // Keep whichever source is currently active in sync with the mute toggle.
  useEffect(() => {
    mutedRef.current = muted;
    if (modeRef.current === "ganesh" && audioRef.current) {
      audioRef.current.muted = muted;
    } else if (modeRef.current === "songs" && playerRef.current) {
      if (muted) playerRef.current.mute();
      else playerRef.current.unMute();
    }
  }, [muted]);

  // Browsers only allow audible autoplay once a tab has had user interaction.
  // The very first tap/click/key anywhere on the page — not just an explicit
  // button — resumes whichever track is active, audibly, immediately.
  useEffect(() => {
    const ensureAudible = () => {
      mutedRef.current = false;
      setMuted(false);
      if (modeRef.current === "songs" && playerRef.current) {
        playerRef.current.unMute();
        playerRef.current.playVideo();
        return;
      }
      // "songs" mode never starts this early, so anything else — including the
      // brief window on a slow phone where this fires before the Ganesh
      // screen's own mount effect has set the mode — means the mantra is the
      // intended track. Treat it as such right inside this trusted gesture,
      // since this is the one chance a mobile browser allows it.
      modeRef.current = "ganesh";
      if (audioRef.current) {
        // Whatever point the silent loop had reached, restart it from the
        // beginning so the first thing anyone actually hears is the opening line.
        audioRef.current.loop = false;
        audioRef.current.currentTime = 0;
        audioRef.current.muted = false;
        audioRef.current.play().catch(() => {});
      }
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

  const playGanesh = useCallback(() => {
    modeRef.current = "ganesh";
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.muted = mutedRef.current;
    // Keep looping silently until a real interaction unlocks sound — this
    // stops the clip from ever reaching "ended" (and skipping ahead) unheard.
    audio.loop = mutedRef.current;
    audio.play().catch(() => {});
  }, []);

  const stopGanesh = useCallback(() => {
    audioRef.current?.pause();
  }, []);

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

  const startSongs = useCallback(() => {
    modeRef.current = "songs";
    songIndexRef.current = 0;
    setSongsStarted(true);
    setMuted(false);
    mutedRef.current = false;
    stopGanesh();
    if (!playerRef.current) {
      createSongsPlayer();
    } else if (readyRef.current) {
      playerRef.current.loadVideoById(SONG_PLAYLIST[0]);
      playerRef.current.unMute();
      playerRef.current.playVideo();
    }
  }, [createSongsPlayer, stopGanesh]);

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

  const unmute = useCallback(() => {
    setMuted(false);
  }, []);

  return (
    <MusicContext.Provider
      value={{
        muted,
        toggleMute,
        unmute,
        playGanesh,
        stopGanesh,
        ganeshEnded,
        startSongs,
        songsStarted,
      }}
    >
      <audio
        ref={audioRef}
        src="/music/ganesh.mp3"
        preload="auto"
        onEnded={() => setGaneshEnded(true)}
      />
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

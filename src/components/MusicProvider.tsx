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

// Ganesh Vandana (plays during the invocation / intro screen)
const GANESH_TRACK_ID = "7NXZ1uFqh0c";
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

  const mountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const mutedRef = useRef(true);
  const modeRef = useRef<"ganesh" | "songs" | null>(null);
  const songIndexRef = useRef(0);
  const readyRef = useRef(false);
  const pendingRef = useRef<"ganesh" | "songs" | null>(null);
  const lastStateRef = useRef<YTPlayerState>(-1);

  useEffect(() => {
    mutedRef.current = muted;
    const player = playerRef.current;
    if (!player) return;
    if (muted) player.mute();
    else player.unMute();
  }, [muted]);

  // Browsers only allow audible autoplay once; everywhere else the very
  // first tap/click/key anywhere on the page — not just an explicit button —
  // resumes playback audibly, immediately.
  useEffect(() => {
    const ensureAudible = () => {
      mutedRef.current = false;
      setMuted(false);
      const player = playerRef.current;
      player?.unMute();
      player?.playVideo();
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

  const handleEnded = useCallback(() => {
    if (modeRef.current === "ganesh") {
      setGaneshEnded(true);
      return;
    }
    if (modeRef.current === "songs") {
      songIndexRef.current = (songIndexRef.current + 1) % SONG_PLAYLIST.length;
      playerRef.current?.loadVideoById(SONG_PLAYLIST[songIndexRef.current]);
    }
  }, []);

  const loadVideo = useCallback((mode: "ganesh" | "songs", videoId: string) => {
    modeRef.current = mode;
    const player = playerRef.current;
    if (!player || !readyRef.current) {
      pendingRef.current = mode;
      return;
    }
    player.loadVideoById(videoId);
    if (mutedRef.current) player.mute();
    else player.unMute();
  }, []);

  useEffect(() => {
    const createPlayer = () => {
      if (!mountRef.current || playerRef.current) return;
      playerRef.current = new window.YT!.Player(mountRef.current, {
        videoId: GANESH_TRACK_ID,
        playerVars: {
          autoplay: 1,
          // Muted autoplay is the only kind every browser allows
          // unconditionally; this guarantees the track is always primed
          // and already playing the instant a visitor unmutes it.
          mute: 1,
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
            if (pendingRef.current) {
              const mode = pendingRef.current;
              pendingRef.current = null;
              const videoId =
                mode === "ganesh"
                  ? GANESH_TRACK_ID
                  : SONG_PLAYLIST[songIndexRef.current];
              loadVideo(mode, videoId);
            }
          },
          onStateChange: (e) => {
            lastStateRef.current = e.data;
            if (window.YT && e.data === window.YT.PlayerState.ENDED) {
              handleEnded();
            }
          },
          onError: () => {
            // Skip a track that fails to load rather than stalling silently.
            handleEnded();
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

    modeRef.current = "ganesh";

    return () => {
      playerRef.current?.destroy?.();
      playerRef.current = null;
      readyRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const playGanesh = useCallback(() => {
    loadVideo("ganesh", GANESH_TRACK_ID);
  }, [loadVideo]);

  const stopGanesh = useCallback(() => {
    if (modeRef.current === "ganesh") {
      playerRef.current?.pauseVideo();
    }
  }, []);

  const startSongs = useCallback(() => {
    songIndexRef.current = 0;
    setSongsStarted(true);
    setMuted(false);
    mutedRef.current = false;
    loadVideo("songs", SONG_PLAYLIST[0]);
  }, [loadVideo]);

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

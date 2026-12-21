"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import FlowerSprinkle from "./decor/FlowerSprinkle";

const easeOut = [0.22, 1, 0.36, 1] as const;
const OPEN_MS = 1600;
const HOLD_MS = 1000;
const FORWARD_MS = 700;

const mantraContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.4, delayChildren: 0.4 } },
};

const mantraLine: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

const DOOR_STYLE: CSSProperties = {
  backgroundImage: [
    "radial-gradient(circle at center, rgba(227,187,110,0.22) 0 2px, transparent 3px)",
    "linear-gradient(180deg, #9a6a3a 0%, #7a4f26 45%, #5c3a1c 100%)",
  ].join(", "),
  backgroundSize: "26px 26px, auto",
};

function MarigoldToran() {
  return (
    <div
      className="absolute top-0 left-0 right-0 flex justify-center gap-1 sm:gap-1.5 pt-1 sm:pt-2 px-2 z-20"
      aria-hidden
    >
      {Array.from({ length: 15 }).map((_, i) => (
        <span
          key={i}
          className="block w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full shrink-0"
          style={{
            background:
              i % 2 === 0
                ? "radial-gradient(circle at 35% 30%, #ffb347, #c1440e 75%)"
                : "radial-gradient(circle at 35% 30%, #fff3c4, #b6862e 75%)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.4)",
            transform: `translateY(${i % 2 === 0 ? 2 : 0}px)`,
          }}
        />
      ))}
    </div>
  );
}

function Diya({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`absolute bottom-2 sm:bottom-5 ${side === "left" ? "left-2 sm:left-5" : "right-2 sm:right-5"} z-20 flex flex-col items-center`}
      aria-hidden
    >
      <motion.span
        className="block w-2 h-2.5 sm:w-2.5 sm:h-3.5 rounded-full mb-0.5"
        style={{
          background: "radial-gradient(circle, #ffe08a, #ff8a3d 60%, transparent 80%)",
        }}
        animate={{ opacity: [0.6, 1, 0.7, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <span
        className="block w-6 h-4 sm:w-9 sm:h-6 rounded-b-full rounded-t-sm"
        style={{
          background: "linear-gradient(180deg, #e3bb6e, #9a6a26)",
          boxShadow: "0 3px 6px rgba(0,0,0,0.5)",
        }}
      />
    </div>
  );
}

export default function GateIntro() {
  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);

  // Preload the emblem image, the mp3 and the Devanagari font before showing
  // the "open" button — but never block forever if one of them stalls.
  useEffect(() => {
    let cancelled = false;
    let settled = 0;
    const need = 3;
    const markDone = () => {
      settled += 1;
      if (!cancelled && settled >= need) setReady(true);
    };

    const img = new window.Image();
    img.onload = markDone;
    img.onerror = markDone;
    img.src = "/images/ganesh.png";

    const audio = new Audio();
    audio.oncanplaythrough = markDone;
    audio.onerror = markDone;
    audio.preload = "auto";
    audio.src = "/music/ganesh.mp3";
    audio.load();

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(markDone, markDone);
    } else {
      markDone();
    }

    const timeout = window.setTimeout(() => {
      if (!cancelled) setReady(true);
    }, 4000);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = stage < 3 ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);

  const handleOpen = () => {
    if (stage !== 0) return;
    setStage(1);
    window.setTimeout(() => setStage(2), OPEN_MS + HOLD_MS);
    window.setTimeout(() => setStage(3), OPEN_MS + HOLD_MS + FORWARD_MS);
  };

  const opened = stage >= 1;
  const forward = stage >= 2;

  return (
    <AnimatePresence>
      {stage < 3 && (
        <motion.div
          className="fixed inset-0 z-[120] overflow-hidden select-none cursor-pointer"
          style={{
            paddingTop: "env(safe-area-inset-top)",
            paddingBottom: "env(safe-area-inset-bottom)",
          }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          onClick={handleOpen}
        >
          {/* deep maroon / espresso background */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 28%, var(--color-maroon-700) 0%, var(--color-espresso-950) 100%)",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              boxShadow:
                "inset 0 0 0 10px rgba(182,134,46,0.55), inset 0 0 0 14px rgba(36,23,17,0.8)",
            }}
            aria-hidden
          />

          {/* Ganesh ji reveal, glimpsed through the gate as it opens */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-10"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={
              forward
                ? {
                    opacity: 0,
                    scale: 1.35,
                    transition: { duration: FORWARD_MS / 1000, ease: easeOut },
                  }
                : opened
                  ? {
                      opacity: 1,
                      scale: 1,
                      transition: { duration: 0.7, ease: easeOut, delay: 0.5 },
                    }
                  : { opacity: 0, scale: 0.85 }
            }
          >
            <div
              className="absolute w-[70vw] h-[70vw] max-w-[420px] max-h-[420px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,230,180,0.55), transparent 65%)",
              }}
              aria-hidden
            />
            {opened && (
              <>
                <div className="relative w-[46vw] h-[46vw] max-w-[260px] max-h-[260px]">
                  <Image
                    src="/images/ganesh.png"
                    alt="Shree Ganesh"
                    fill
                    sizes="260px"
                    className="object-contain"
                  />
                </div>
                <FlowerSprinkle />
              </>
            )}
          </motion.div>

          {/* two carved door leaves, swinging open in 3D */}
          <div className="absolute inset-0 flex z-20" style={{ perspective: 1400 }}>
            <motion.div
              className="relative h-full w-1/2 border-r border-black/40"
              style={{
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                ...DOOR_STYLE,
              }}
              animate={{ rotateY: opened ? -108 : 0, opacity: opened ? 0 : 1 }}
              transition={{ duration: OPEN_MS / 1000, ease: easeOut }}
            >
              <div className="absolute inset-3 sm:inset-5 rounded-sm border border-gold-400/50" />
              <div
                className="absolute top-1/2 right-3 sm:right-6 w-5 h-5 sm:w-7 sm:h-7 -translate-y-1/2 rounded-full"
                style={{
                  border: "3px solid #d9ae57",
                  boxShadow: "inset 0 1px 3px rgba(0,0,0,0.5)",
                }}
              />
            </motion.div>
            <motion.div
              className="relative h-full w-1/2"
              style={{
                transformOrigin: "right center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                ...DOOR_STYLE,
              }}
              animate={{ rotateY: opened ? 108 : 0, opacity: opened ? 0 : 1 }}
              transition={{ duration: OPEN_MS / 1000, ease: easeOut }}
            >
              <div className="absolute inset-3 sm:inset-5 rounded-sm border border-gold-400/50" />
              <div
                className="absolute top-1/2 left-3 sm:left-6 w-5 h-5 sm:w-7 sm:h-7 -translate-y-1/2 rounded-full"
                style={{
                  border: "3px solid #d9ae57",
                  boxShadow: "inset 0 1px 3px rgba(0,0,0,0.5)",
                }}
              />
            </motion.div>
          </div>

          <MarigoldToran />
          <Diya side="left" />
          <Diya side="right" />

          {/* small Ganesh emblem + mantra, in the arch above the doors */}
          <motion.div
            className="absolute top-7 sm:top-9 left-0 right-0 flex flex-col items-center px-4 z-30"
            animate={{ opacity: opened ? 0 : 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="relative w-10 h-10 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-2 ring-gold-400 shadow-[0_0_18px_rgba(227,187,110,0.5)]">
              <Image
                src="/images/ganesh.png"
                alt="Shree Ganesh"
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <motion.div
              variants={mantraContainer}
              initial="hidden"
              animate="show"
              className="mt-2 text-center max-w-xs sm:max-w-sm"
            >
              <motion.p
                variants={mantraLine}
                className="font-display text-gold-300 text-[11px] sm:text-sm tracking-[0.15em]"
                style={{ textShadow: "0 0 10px rgba(227,187,110,0.6)" }}
              >
                ॥ श्री गणेशाय नमः ॥
              </motion.p>
              <motion.p
                variants={mantraLine}
                className="font-display text-gold-300/90 text-[9px] sm:text-xs leading-snug mt-1"
                style={{ textShadow: "0 0 8px rgba(227,187,110,0.4)" }}
              >
                वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
              </motion.p>
              <motion.p
                variants={mantraLine}
                className="font-display text-gold-300/90 text-[9px] sm:text-xs leading-snug"
                style={{ textShadow: "0 0 8px rgba(227,187,110,0.4)" }}
              >
                निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
              </motion.p>
            </motion.div>
          </motion.div>

          {/* glowing "open" control, centred on the door seam */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-30"
            animate={{ opacity: opened ? 0 : 1 }}
            transition={{ duration: 0.4 }}
          >
            {ready ? (
              <motion.button
                type="button"
                onClick={handleOpen}
                className="font-yatra flex flex-col items-center gap-1.5 rounded-2xl px-6 py-4 sm:px-9 sm:py-6"
                style={{
                  background:
                    "radial-gradient(circle, rgba(227,187,110,0.25), transparent 70%)",
                }}
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <span
                  className="text-2xl sm:text-4xl text-gold-300"
                  style={{
                    textShadow:
                      "0 0 18px rgba(227,187,110,0.85), 0 0 36px rgba(227,187,110,0.5)",
                  }}
                >
                  द्वार खोलें
                </span>
                <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase text-cream-200/80">
                  Tap to open
                </span>
              </motion.button>
            ) : (
              <div
                className="w-8 h-8 rounded-full border-2 border-gold-400 border-t-transparent animate-spin"
                aria-label="Loading"
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

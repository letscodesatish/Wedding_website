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

// Both halves render the same full photo via background-size: cover, each
// clipped to 50% width and panned to its own edge — so at rest (no
// rotation) they reconstruct the original gate photo seamlessly, and each
// half can still swing open independently like a real door leaf.
const GATE_IMAGE: CSSProperties = {
  position: "absolute",
  top: 0,
  bottom: 0,
  width: "200%",
  backgroundImage: "url(/images/gate.png)",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

export default function GateIntro() {
  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);

  // Preload the gate photo, the Ganesh emblem, the mp3 and the Devanagari
  // font before showing the "open" button — but never block forever if one
  // of them stalls.
  useEffect(() => {
    let cancelled = false;
    let settled = 0;
    const need = 4;
    const markDone = () => {
      settled += 1;
      if (!cancelled && settled >= need) setReady(true);
    };

    const gateImg = new window.Image();
    gateImg.onload = markDone;
    gateImg.onerror = markDone;
    gateImg.src = "/images/gate.png";

    const ganeshImg = new window.Image();
    ganeshImg.onload = markDone;
    ganeshImg.onerror = markDone;
    ganeshImg.src = "/images/ganesh.png";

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
          {/* fallback backdrop, visible only if the photo hasn't painted yet */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 28%, var(--color-maroon-700) 0%, var(--color-espresso-950) 100%)",
            }}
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

          {/* the actual gate photo, split into two door leaves that swing open in 3D */}
          <div className="absolute inset-0 flex z-20" style={{ perspective: 1400 }}>
            <motion.div
              className="relative h-full w-1/2 overflow-hidden"
              style={{
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
              animate={{ rotateY: opened ? -108 : 0, opacity: opened ? 0 : 1 }}
              transition={{ duration: OPEN_MS / 1000, ease: easeOut }}
            >
              <div style={{ ...GATE_IMAGE, left: 0 }} />
            </motion.div>
            <motion.div
              className="relative h-full w-1/2 overflow-hidden"
              style={{
                transformOrigin: "right center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
              animate={{ rotateY: opened ? 108 : 0, opacity: opened ? 0 : 1 }}
              transition={{ duration: OPEN_MS / 1000, ease: easeOut }}
            >
              <div style={{ ...GATE_IMAGE, right: 0 }} />
            </motion.div>
          </div>

          {/* soft scrim behind the mantra so it reads clearly over the photo */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-[30%] z-30 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,10,6,0.65), transparent)",
            }}
            animate={{ opacity: opened ? 0 : 1 }}
            transition={{ duration: 0.4 }}
          />

          {/* mantra, overlaid in the arch at the top of the photo */}
          <motion.div
            className="absolute top-6 sm:top-9 left-0 right-0 flex flex-col items-center px-4 z-30"
            animate={{ opacity: opened ? 0 : 1 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              variants={mantraContainer}
              initial="hidden"
              animate="show"
              className="text-center max-w-[92vw] sm:max-w-lg"
            >
              <motion.p
                variants={mantraLine}
                className="font-display text-gold-300 text-xl sm:text-3xl md:text-4xl tracking-[0.1em]"
                style={{ textShadow: "0 0 14px rgba(227,187,110,0.75)" }}
              >
                ॥ श्री गणेशाय नमः ॥
              </motion.p>
              <motion.p
                variants={mantraLine}
                className="font-display text-gold-200 text-base sm:text-xl md:text-2xl leading-snug mt-2"
                style={{ textShadow: "0 0 10px rgba(227,187,110,0.55)" }}
              >
                वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
              </motion.p>
              <motion.p
                variants={mantraLine}
                className="font-display text-gold-200 text-base sm:text-xl md:text-2xl leading-snug"
                style={{ textShadow: "0 0 10px rgba(227,187,110,0.55)" }}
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

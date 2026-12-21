"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";

const easeOut = [0.22, 1, 0.36, 1] as const;
const OPEN_MS = 1600;
const HOLD_MS = 900;
const FADE_MS = 600;

const mantraContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.4, delayChildren: 0.4 } },
};

const mantraLine: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

// The gate photo's own carved frame, garlands and diyas never move — only
// the doors themselves (a thin overlay sized to the photo's actual opening)
// swing open, revealing the very same photo underneath, which already
// shows Ganesh ji standing in that doorway.
const OPENING = { left: 32, right: 30, top: 28, bottom: 28 };

const LEAF_TEXTURE: CSSProperties = {
  position: "absolute",
  inset: 0,
  backgroundImage: "url(/images/door-leaf.jpg)",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

export default function GateIntro() {
  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);

  // Preload the gate photo, the door texture, the mp3 and the Devanagari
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
    gateImg.src = "/images/gate.jpg";

    const leafImg = new window.Image();
    leafImg.onload = markDone;
    leafImg.onerror = markDone;
    leafImg.src = "/images/door-leaf.jpg";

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
    window.setTimeout(() => setStage(3), OPEN_MS + HOLD_MS + FADE_MS);
  };

  const opened = stage >= 1;
  const fading = stage >= 2;

  return (
    <AnimatePresence>
      {stage < 3 && (
        <motion.div
          className="fixed inset-0 z-[120] overflow-hidden select-none cursor-pointer"
          style={{
            paddingTop: "env(safe-area-inset-top)",
            paddingBottom: "env(safe-area-inset-bottom)",
          }}
          animate={{ opacity: fading ? 0 : 1 }}
          transition={{ duration: FADE_MS / 1000, ease: easeOut }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          onClick={handleOpen}
        >
          {/* fallback backdrop, visible only before the photo has painted */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 28%, var(--color-maroon-700) 0%, var(--color-espresso-950) 100%)",
            }}
          />

          {/* the gate photo itself — frame, garlands and diyas, fully static */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "url(/images/gate.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* the two doors: a thin overlay sized to the photo's own opening,
              swinging away in 3D to reveal the same photo (and the Ganesh ji
              already standing in that doorway) underneath */}
          <div className="absolute inset-0 z-20" style={{ perspective: 1400 }}>
            <motion.div
              className="absolute overflow-hidden"
              style={{
                left: `${OPENING.left}%`,
                width: `${(100 - OPENING.left - OPENING.right) / 2}%`,
                top: `${OPENING.top}%`,
                bottom: `${OPENING.bottom}%`,
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                boxShadow: "2px 0 6px rgba(0,0,0,0.4)",
              }}
              animate={{ rotateY: opened ? -112 : 0 }}
              transition={{ duration: OPEN_MS / 1000, ease: easeOut }}
            >
              <div style={LEAF_TEXTURE} />
            </motion.div>
            <motion.div
              className="absolute overflow-hidden"
              style={{
                right: `${OPENING.right}%`,
                width: `${(100 - OPENING.left - OPENING.right) / 2}%`,
                top: `${OPENING.top}%`,
                bottom: `${OPENING.bottom}%`,
                transformOrigin: "right center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                boxShadow: "-2px 0 6px rgba(0,0,0,0.4)",
              }}
              animate={{ rotateY: opened ? 112 : 0 }}
              transition={{ duration: OPEN_MS / 1000, ease: easeOut }}
            >
              <div style={{ ...LEAF_TEXTURE, transform: "scaleX(-1)" }} />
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

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const easeOut = [0.22, 1, 0.36, 1] as const;
const OPEN_DURATION = 0.95;

const DOOR_WOOD = {
  backgroundImage: [
    "radial-gradient(circle at center, rgba(227,187,110,0.9) 0 2.5px, transparent 3.5px)",
    "repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 2px, transparent 2px 10px)",
    "linear-gradient(180deg, #8a5a34 0%, #6e4527 45%, #4e2f1a 100%)",
  ].join(", "),
  backgroundSize: "36px 36px, auto, auto",
};

function Strap({ top }: { top: string }) {
  return (
    <div
      className="absolute left-0 right-0 h-5 sm:h-6"
      style={{
        top,
        background:
          "linear-gradient(180deg, #2b2018 0%, #1d140e 50%, #2b2018 100%)",
        boxShadow: "0 2px 6px rgba(0,0,0,0.4)",
      }}
    >
      <div
        className="absolute inset-0 flex items-center justify-evenly px-2"
        aria-hidden
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, #f3dca0, #b6862e 70%)",
              boxShadow: "0 1px 1px rgba(0,0,0,0.5)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function DoorRing({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`absolute top-[58%] ${side === "left" ? "right-3 sm:right-6" : "left-3 sm:left-6"} w-9 h-9 sm:w-12 sm:h-12 rounded-full`}
      style={{
        border: "4px solid #d9ae57",
        boxShadow:
          "inset 0 2px 4px rgba(0,0,0,0.5), 0 2px 5px rgba(0,0,0,0.5)",
        background: "radial-gradient(circle, transparent 55%, #8a5a34 60%)",
      }}
      aria-hidden
    />
  );
}

export default function GateIntro() {
  const [opened, setOpened] = useState(false);
  const [removed, setRemoved] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    window.setTimeout(() => setRemoved(true), OPEN_DURATION * 1000 + 150);
  };

  return (
    <AnimatePresence>
      {!removed && (
        <motion.div
          className="fixed inset-0 z-[120] overflow-hidden"
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
        >
          {/* stone surround */}
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, #d8c3a0 0%, #c7a97c 100%)" }}
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 30%, rgba(0,0,0,0.12) 0 2px, transparent 3px), radial-gradient(circle at 70% 60%, rgba(0,0,0,0.1) 0 2px, transparent 3px)",
              backgroundSize: "60px 60px, 80px 80px",
            }}
            aria-hidden
          />

          {/* pennant flag, top right */}
          <motion.div
            className="absolute top-6 right-6 sm:top-10 sm:right-14 origin-top-left"
            animate={
              opened
                ? { opacity: 0, transition: { duration: 0.3 } }
                : { rotate: [0, 3, 0, -3, 0], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } }
            }
          >
            <div className="w-[3px] h-24 sm:h-32 bg-gradient-to-b from-ink-700 to-ink-900 rounded-full mx-auto" />
            <div
              className="w-16 h-10 sm:w-20 sm:h-12 -mt-24 sm:-mt-32 ml-[3px] flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-terracotta-600), var(--color-terracotta-700))",
                clipPath: "polygon(0 0, 100% 0, 100% 50%, 0 100%)",
              }}
            >
              <span className="text-gold-300 text-base sm:text-lg -translate-y-1">☀</span>
            </div>
          </motion.div>

          {/* two door leaves */}
          <div className="absolute inset-0 flex">
            <motion.div
              className="relative h-full w-1/2 border-r border-black/30"
              style={DOOR_WOOD}
              animate={{ x: opened ? "-100%" : 0 }}
              transition={{ duration: OPEN_DURATION, ease: easeOut }}
            >
              <Strap top="18%" />
              <Strap top="48%" />
              <Strap top="78%" />
              <DoorRing side="left" />
              <div
                className="absolute inset-y-0 right-0 w-6"
                style={{ background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.5))" }}
                aria-hidden
              />
            </motion.div>
            <motion.div
              className="relative h-full w-1/2"
              style={DOOR_WOOD}
              animate={{ x: opened ? "100%" : 0 }}
              transition={{ duration: OPEN_DURATION, ease: easeOut }}
            >
              <Strap top="18%" />
              <Strap top="48%" />
              <Strap top="78%" />
              <DoorRing side="right" />
              <div
                className="absolute inset-y-0 left-0 w-6"
                style={{ background: "linear-gradient(270deg, transparent, rgba(0,0,0,0.5))" }}
                aria-hidden
              />
            </motion.div>
          </div>

          {/* vignette for depth */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.35) 100%)",
            }}
            aria-hidden
          />

          {/* centerpiece: monogram plaque + drums + button */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-4 z-10"
            animate={
              opened
                ? { opacity: 0, y: -18, scale: 0.92, transition: { duration: 0.5, ease: easeOut } }
                : { opacity: 1, y: 0, scale: 1 }
            }
          >
            <div className="relative px-8 py-6 sm:px-12 sm:py-8 ornate-border rounded-md bg-ink-900/90 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] text-center">
              <p className="text-gold-400 text-[11px] sm:text-sm tracking-[0.2em] font-display">
                ॥ श्री गणेशाय नमः ॥
              </p>
              <p
                className="mt-2 font-display text-5xl sm:text-7xl leading-none"
                style={{
                  background: "linear-gradient(180deg, #f3dca0, #b6862e)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                A&nbsp;&amp;&nbsp;S
              </p>
              <p className="mt-2 text-gold-300/90 text-[10px] sm:text-xs tracking-[0.3em] uppercase">
                Kannauj · Uttar Pradesh
              </p>
            </div>

            <div
              className="mt-5 flex items-end gap-4 text-4xl sm:text-5xl"
              style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.45))" }}
              aria-hidden
            >
              <span>🥁</span>
              <span>🥁</span>
            </div>

            <button
              onClick={handleOpen}
              disabled={opened}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-terracotta-500 to-terracotta-700 px-8 py-3 text-sm sm:text-base tracking-widest uppercase text-cream-50 font-semibold shadow-[0_14px_35px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-0.5 transition-transform duration-300 disabled:pointer-events-none"
            >
              Open the Gates
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

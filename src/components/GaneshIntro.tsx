"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import Mandala from "./decor/Mandala";
import FloralCorner from "./decor/FloralCorner";
import Petals from "./decor/Petals";
import FlowerSprinkle from "./decor/FlowerSprinkle";
import CursorDecor from "./decor/CursorDecor";
import { useMusic } from "./MusicProvider";

const textStagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.25, delayChildren: 0.2 },
  },
};

const line3D: Variants = {
  hidden: { opacity: 0, rotateX: -90, y: 26 },
  show: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function GaneshIntro() {
  const [manualDone, setManualDone] = useState(false);
  const { playGanesh, stopGanesh, unmute, ganeshEnded } = useMusic();
  const done = manualDone || ganeshEnded;

  useEffect(() => {
    playGanesh();
    return () => stopGanesh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
  }, [done]);

  const handleOpen = () => {
    unmute();
    setManualDone(true);
  };

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center overflow-hidden px-4 bg-cream-100"
          exit={{ opacity: 0, transition: { duration: 0.8, delay: 0.2 } }}
        >
          {/* background wash, matching the landing page's look */}
          <div className="absolute inset-0">
            <Image
              src="/images/ganesh.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-top opacity-[0.14] sepia-[0.3] saturate-[1.1]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, var(--color-cream-100) 0%, rgba(248,239,226,0.55) 35%, var(--color-cream-100) 92%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 15% 10%, rgba(227,187,110,0.35), transparent 45%), radial-gradient(circle at 85% 90%, rgba(185,78,35,0.18), transparent 45%)",
              }}
            />
          </div>

          <Petals />
          <FlowerSprinkle />
          <CursorDecor />

          <motion.div
            className="relative z-10 w-full max-w-lg text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30, transition: { duration: 0.5 } }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative px-6 py-10 sm:px-12 sm:py-12 ornate-border rounded-2xl bg-cream-50/70 backdrop-blur-sm shadow-[0_30px_80px_-30px_rgba(36,23,17,0.3)]">
              <FloralCorner className="absolute top-2 left-2 w-9 h-9 text-gold-600 rotate-0" />
              <FloralCorner className="absolute top-2 right-2 w-9 h-9 text-gold-600 rotate-90" />
              <FloralCorner className="absolute bottom-2 left-2 w-9 h-9 text-gold-600 -rotate-90" />
              <FloralCorner className="absolute bottom-2 right-2 w-9 h-9 text-gold-600 rotate-180" />

              <Mandala className="w-10 h-10 mx-auto mb-3 text-terracotta-600 animate-spin-slow" />

              <motion.div
                variants={textStagger}
                initial="hidden"
                animate="show"
                style={{ perspective: 900 }}
              >
                <motion.h1
                  variants={line3D}
                  style={{ transformStyle: "preserve-3d" }}
                  className="font-display text-2xl sm:text-3xl text-terracotta-700 tracking-wide"
                >
                  ॥ श्री गणेशाय नमः ॥
                </motion.h1>

                <motion.div
                  variants={line3D}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative mx-auto mt-7 w-48 h-48 sm:w-60 sm:h-60"
                >
                  <div
                    className="absolute -inset-4 rounded-full blur-2xl"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(227,187,110,0.5), transparent 70%)",
                    }}
                  />
                  <div className="relative w-full h-full rounded-full overflow-hidden ring-4 ring-gold-400 shadow-[0_0_60px_-5px_rgba(227,187,110,0.55)]">
                    <Image
                      src="/images/ganesh.png"
                      alt="Shree Ganesh"
                      fill
                      sizes="240px"
                      className="object-cover"
                      priority
                    />
                  </div>
                </motion.div>

                <motion.p
                  variants={line3D}
                  style={{ transformStyle: "preserve-3d" }}
                  className="mt-7 text-sm sm:text-base leading-relaxed text-ink-700 font-display"
                >
                  वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
                  <br />
                  निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
                </motion.p>

                <motion.div
                  variants={line3D}
                  style={{ transformStyle: "preserve-3d" }}
                  className="mt-5 flex items-center justify-center gap-2.5 text-gold-600"
                >
                  <span className="flex items-end gap-[3px] h-4">
                    {[0, 1, 2, 3].map((i) => (
                      <motion.span
                        key={i}
                        className="w-[3px] rounded-full bg-current"
                        animate={{ height: ["25%", "100%", "25%"] }}
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.15,
                        }}
                      />
                    ))}
                  </span>
                  <span className="text-[11px] sm:text-xs tracking-widest uppercase text-ink-500">
                    ध्वनि हेतु कहीं भी स्पर्श करें
                  </span>
                </motion.div>

                <motion.div variants={line3D} style={{ transformStyle: "preserve-3d" }}>
                  <button
                    onClick={handleOpen}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3 text-sm sm:text-base tracking-widest uppercase text-gold-300 font-semibold shadow-[0_14px_35px_-10px_rgba(36,23,17,0.45)] hover:-translate-y-0.5 hover:bg-terracotta-700 transition-all duration-300"
                  >
                    🪔 आमंत्रण खोलें ›
                  </button>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

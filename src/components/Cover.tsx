"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { couple } from "@/data/wedding";
import Mandala from "./decor/Mandala";
import FloralCorner from "./decor/FloralCorner";
import Petals from "./decor/Petals";
import CursorDecor from "./decor/CursorDecor";
import TiltCard from "./TiltCard";
import { useMusic } from "./MusicProvider";

export default function Cover({ onOpen }: { onOpen?: () => void }) {
  const [open, setOpen] = useState(false);
  const { startSongs } = useMusic();

  useEffect(() => {
    document.body.style.overflow = open ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleOpen = () => {
    setOpen(true);
    startSongs();
    onOpen?.();
  };

  return (
    <AnimatePresence>
      {!open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[color:var(--color-espresso-950)] px-4"
          exit={{ opacity: 0, transition: { duration: 0.8, delay: 0.4 } }}
        >
          <motion.div
            className="absolute inset-0"
            exit={{ scale: 1.1, opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={couple.groom.photo}
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-20 blur-sm"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 15%, rgba(49,31,22,0.55), var(--color-espresso-950) 72%)",
              }}
            />
            <Petals />
            <CursorDecor />
          </motion.div>

          <motion.div
            className="relative z-10 w-full max-w-md text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40, transition: { duration: 0.6 } }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard intensity={6} glare={false} className="rounded-2xl">
              <div className="relative px-6 py-12 sm:px-10 sm:py-14 ornate-border rounded-2xl bg-[color:var(--color-espresso-900)]/80 backdrop-blur-sm shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)]">
                <FloralCorner className="absolute top-2 left-2 w-10 h-10 text-gold-400 rotate-0" />
                <FloralCorner className="absolute top-2 right-2 w-10 h-10 text-gold-400 rotate-90" />
                <FloralCorner className="absolute bottom-2 left-2 w-10 h-10 text-gold-400 -rotate-90" />
                <FloralCorner className="absolute bottom-2 right-2 w-10 h-10 text-gold-400 rotate-180" />

                <Mandala className="w-14 h-14 mx-auto mb-4 text-gold-400 animate-spin-slow" />

                <div className="flex items-center justify-center gap-4 sm:gap-6 mb-5">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden ring-2 ring-gold-400/80 shadow-[0_10px_30px_-10px_rgba(227,187,110,0.5)]">
                    <Image
                      src={couple.groom.photo}
                      alt={couple.groom.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <span className="font-script text-2xl sm:text-3xl text-gold-300">
                    &amp;
                  </span>
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden ring-2 ring-gold-400/80 shadow-[0_10px_30px_-10px_rgba(227,187,110,0.5)]">
                    <Image
                      src={couple.bride.photo}
                      alt={couple.bride.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <p className="font-script text-2xl sm:text-3xl text-gold-300 mb-2">
                  The Wedding Of
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-gradient-gold leading-snug">
                  Ansh Raj Verma
                  <span className="block font-script text-2xl sm:text-3xl my-1 text-gold-300">
                    weds
                  </span>
                  {couple.bride.name}
                </h1>

                <div className="gold-divider my-6 w-32 mx-auto" />

                <p className="tracking-[0.2em] text-sm sm:text-base text-cream-50/90 uppercase">
                  {couple.weddingDateLabel}
                </p>
                <p className="text-xs sm:text-sm text-cream-50/60 mt-1">
                  Asha Garden &middot; Kannauj, Uttar Pradesh
                </p>

                <button
                  onClick={handleOpen}
                  className="mt-9 inline-flex items-center gap-2 rounded-full border border-gold-400 px-7 py-3 text-sm sm:text-base tracking-widest uppercase text-gold-300 hover:bg-gold-400 hover:text-[color:var(--color-espresso-950)] transition-colors duration-300"
                >
                  Open Invitation
                </button>
              </div>
            </TiltCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

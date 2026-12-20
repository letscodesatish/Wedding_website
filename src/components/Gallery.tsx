"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { gallery, couple } from "@/data/wedding";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import EditorialCard from "./EditorialCard";
import FlowerSprinkle from "./decor/FlowerSprinkle";
import SectionPhotoWash from "./decor/SectionPhotoWash";

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-24 sm:py-28 bg-cream-50 overflow-hidden">
      <SectionPhotoWash photo={couple.groom.photo} />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 90% 12%, rgba(227,187,110,0.18), transparent 40%), radial-gradient(circle at 8% 88%, rgba(154,78,35,0.12), transparent 45%)",
        }}
      />
      <FlowerSprinkle />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Our Moments"
            title="Gallery"
            subtitle="A glimpse of the two of us, before forever begins."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-10">
          {gallery.map((img, i) => (
            <Reveal key={img.alt} delay={i * 0.1}>
              <button
                onClick={() => setActive(i)}
                className="block w-full text-left"
              >
                <EditorialCard
                  image={img.src}
                  alt={img.alt}
                  badge={img.caption}
                  aspect="aspect-[4/5]"
                  title={img.caption}
                  meta="Click to view full photo"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[90] bg-ink-950/90 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="relative w-full max-w-lg aspect-[4/5]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <Image
                src={gallery[active].src}
                alt={gallery[active].alt}
                fill
                sizes="90vw"
                className="object-contain rounded-xl"
              />
            </motion.div>
            <button
              className="absolute top-6 right-6 text-cream-50"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              <X size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

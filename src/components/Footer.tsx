import { Heart } from "lucide-react";
import { couple } from "@/data/wedding";
import Mandala from "./decor/Mandala";
import FlowerSprinkle from "./decor/FlowerSprinkle";

export default function Footer() {
  return (
    <footer className="relative bg-ink-900 py-14 overflow-hidden">
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-16 w-[500px] h-[250px] blur-3xl opacity-20"
        style={{ background: "var(--color-gold-400)" }}
      />
      <FlowerSprinkle className="opacity-60" />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 text-center">
        <Mandala className="w-10 h-10 mx-auto mb-4 text-gold-400/70" />
        <p className="font-script text-3xl text-gold-300">
          {couple.groom.short} &amp; {couple.bride.short}
        </p>
        <p className="mt-2 text-sm tracking-[0.3em] uppercase text-cream-50/60">
          {couple.hashtag}
        </p>

        <div className="gold-divider w-40 mx-auto my-6" />

        <p className="font-display italic text-lg sm:text-xl text-gold-300/90 max-w-xl mx-auto leading-relaxed">
          &ldquo;Two hearts, one journey &mdash; hand in hand, today and
          always.&rdquo;
        </p>

        <div className="gold-divider w-40 mx-auto my-6" />

        <p className="text-xs sm:text-sm text-cream-50/50 flex items-center justify-center gap-1.5">
          Made with <Heart size={13} className="text-gold-400 fill-gold-400" />{" "}
          for {couple.groom.name} &amp; {couple.bride.name}
        </p>
        <p className="text-[11px] text-cream-50/30 mt-2">
          &copy; {new Date().getFullYear()} &mdash; All rights reserved
        </p>
      </div>
    </footer>
  );
}

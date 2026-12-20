import { Heart } from "lucide-react";
import { couple } from "@/data/wedding";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import Mandala from "./decor/Mandala";
import FloralCorner from "./decor/FloralCorner";
import FlowerSprinkle from "./decor/FlowerSprinkle";
import SectionPhotoWash from "./decor/SectionPhotoWash";

function initialsOf(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function ParentCard({
  side,
  father,
  mother,
  accent,
}: {
  side: string;
  father: string;
  mother: string;
  accent: "groom" | "bride";
}) {
  const gradient =
    accent === "groom"
      ? "linear-gradient(140deg, var(--color-ink-900), var(--color-terracotta-700))"
      : "linear-gradient(140deg, var(--color-terracotta-600), var(--color-gold-400))";

  return (
    <TiltCard
      intensity={7}
      className="relative rounded-[1.75rem] bg-cream-50 shadow-[0_18px_40px_-18px_rgba(36,23,17,0.3)] p-8 sm:p-10 pt-12 text-center overflow-hidden"
    >
      <FloralCorner className="absolute top-3 left-3 w-9 h-9 text-gold-400/70 rotate-0" />
      <FloralCorner className="absolute top-3 right-3 w-9 h-9 text-gold-400/70 rotate-90" />

      <div
        className="relative mx-auto -mt-2 mb-4 w-16 h-16 rounded-full flex items-center justify-center font-display text-lg text-cream-50 shadow-[0_12px_26px_-8px_rgba(36,23,17,0.45)] ring-4 ring-cream-50"
        style={{ background: gradient }}
      >
        {initialsOf(father)}
        <span className="mx-0.5 opacity-70">&amp;</span>
        {initialsOf(mother)}
      </div>

      <p className="text-xs font-bold tracking-[0.3em] uppercase text-terracotta-600 mb-4">
        {side}
      </p>
      <p className="font-display text-xl sm:text-2xl font-semibold text-ink-900">
        {father}
      </p>
      <div className="flex items-center justify-center gap-3 my-3">
        <span className="h-px w-8 bg-[color:var(--color-gold-600)]" />
        <Heart size={14} className="text-terracotta-500" />
        <span className="h-px w-8 bg-[color:var(--color-gold-600)]" />
      </div>
      <p className="font-display text-xl sm:text-2xl font-semibold text-ink-900">
        {mother}
      </p>
    </TiltCard>
  );
}

export default function Family() {
  return (
    <section
      id="family"
      className="relative py-24 sm:py-28 bg-cream-100 overflow-hidden"
    >
      <SectionPhotoWash photo={couple.bride.photo} />
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[300px] blur-3xl opacity-20"
        style={{ background: "var(--color-gold-400)" }}
      />
      <FlowerSprinkle />
      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow="With Blessings From" title="Our Families" />
        </Reveal>

        <div className="relative grid sm:grid-cols-2 gap-8">
          <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center w-14 h-14 rounded-full bg-cream-100 ring-4 ring-cream-50 shadow-[0_10px_26px_-8px_rgba(36,23,17,0.35)]">
            <Mandala className="w-8 h-8 text-gold-600 animate-spin-slow" />
          </div>
          <Reveal delay={0.05}>
            <ParentCard
              side="Groom's Parents"
              father={couple.groom.father}
              mother={couple.groom.mother}
              accent="groom"
            />
          </Reveal>
          <Reveal delay={0.12}>
            <ParentCard
              side="Bride's Parents"
              father={couple.bride.father}
              mother={couple.bride.mother}
              accent="bride"
            />
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <p className="max-w-2xl mx-auto text-ink-500 leading-relaxed">
            {couple.familyWelcomeMessage}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

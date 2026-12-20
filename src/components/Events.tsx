import type { ComponentType } from "react";
import { Sun, Music2, Flame, Sparkles, MapPin, Clock, Shirt } from "lucide-react";
import { events, venue, couple, type WeddingEvent } from "@/data/wedding";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import FlowerSprinkle from "./decor/FlowerSprinkle";
import SectionPhotoWash from "./decor/SectionPhotoWash";

const ICONS: Record<WeddingEvent["icon"], ComponentType<{ size?: number; className?: string }>> = {
  sun: Sun,
  music: Music2,
  flame: Flame,
  sparkles: Sparkles,
};

const BADGE_EMOJI: Record<WeddingEvent["icon"], string> = {
  sun: "🌼",
  music: "🎶",
  flame: "🔥",
  sparkles: "🎉",
};

export default function Events() {
  return (
    <section id="events" className="relative py-24 sm:py-28 bg-cream-100 overflow-hidden">
      <SectionPhotoWash photo={couple.bride.photo} />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 12% 15%, rgba(227,187,110,0.2), transparent 42%), radial-gradient(circle at 88% 80%, rgba(154,78,35,0.14), transparent 45%)",
        }}
      />
      <FlowerSprinkle />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Save the Date"
            title="Wedding Events"
            subtitle="A celebration spread across two joyous days."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {events.map((ev, i) => {
            const Icon = ICONS[ev.icon];
            return (
              <Reveal key={ev.id} delay={i * 0.08}>
                <TiltCard
                  intensity={8}
                  className="relative h-full rounded-[1.75rem] bg-cream-50 shadow-[0_18px_40px_-18px_rgba(36,23,17,0.3)] p-6 sm:p-7 flex flex-col items-center text-center"
                >
                  <span className="absolute top-4 right-4 flex items-center justify-center w-7 h-7 rounded-full bg-ink-900 font-script text-[10px] text-gold-300">
                    A&amp;S
                  </span>

                  <div className="relative w-16 h-16 mb-5">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(154,78,35,0.5)]"
                      style={{
                        background:
                          "linear-gradient(140deg, var(--color-terracotta-600), var(--color-gold-400))",
                      }}
                    >
                      <Icon size={26} className="text-cream-50" />
                    </div>
                    <span className="absolute -bottom-1.5 -right-1.5 flex items-center justify-center w-7 h-7 rounded-full bg-cream-50 text-base shadow-[0_6px_14px_-4px_rgba(36,23,17,0.35)] ring-2 ring-cream-100">
                      {BADGE_EMOJI[ev.icon]}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink-900">
                    {ev.name}
                  </h3>
                  <p className="mt-1 text-sm text-terracotta-600 font-semibold uppercase tracking-wide">
                    {ev.dateLabel}
                  </p>

                  <div className="gold-divider w-14 my-4" />

                  <div className="space-y-2 text-sm text-ink-500 w-full">
                    <p className="flex items-center justify-center gap-2">
                      <Clock size={15} className="text-terracotta-500 shrink-0" />
                      <span>{ev.time}</span>
                    </p>
                    <p className="flex items-center justify-center gap-2">
                      <MapPin size={15} className="text-terracotta-500 shrink-0" />
                      <span>{ev.venue}</span>
                    </p>
                    <p className="flex items-center justify-center gap-2">
                      <Shirt size={15} className="text-terracotta-500 shrink-0" />
                      <span>{ev.dress}</span>
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.3} className="mt-12 text-center">
          <p className="text-ink-500 text-sm sm:text-base">
            All events hosted at{" "}
            <a
              href={venue.mapLink}
              target="_blank"
              rel="noreferrer"
              className="text-terracotta-600 underline underline-offset-4 decoration-terracotta-300 hover:text-terracotta-700"
            >
              {venue.address}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import Image from "next/image";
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

type ThemeKey = WeddingEvent["theme"];

const THEME: Record<
  ThemeKey,
  {
    background: string;
    frame: string;
    name: string;
    dateLabel: string;
    detailText: string;
    detailIcon: string;
    iconCircle: string;
    iconColor: string;
    iconImage?: string;
    backgroundImage?: string;
    extraClass: string;
  }
> = {
  haldi: {
    background:
      "linear-gradient(180deg, rgba(255,253,247,0.5) 0%, rgba(255,253,247,0.8) 55%, rgba(255,250,235,0.9) 100%)",
    backgroundImage: "/images/events/haldi-carnival.jpg",
    frame: "inset 0 0 0 1.5px rgba(122,47,29,0.3)",
    name: "text-ink-900",
    dateLabel: "text-maroon-700",
    detailText: "text-ink-900/80",
    detailIcon: "text-maroon-700",
    iconCircle: "linear-gradient(140deg, #f9a620, #e8590c)",
    iconColor: "text-cream-50",
    iconImage: "/images/events/haldi.jpg",
    extraClass: "",
  },
  sangeet: {
    background:
      "linear-gradient(180deg, rgba(10,16,51,0.55) 0%, rgba(10,16,51,0.68) 50%, rgba(5,8,26,0.85) 100%)",
    backgroundImage: "/images/events/sangeet-night.jpg",
    frame: "inset 0 0 0 1.5px rgba(227,187,110,0.4)",
    name: "text-gold-300",
    dateLabel: "text-gold-400",
    detailText: "text-cream-100/85",
    detailIcon: "text-gold-400",
    iconCircle: "linear-gradient(140deg, var(--color-gold-300), var(--color-gold-600))",
    iconColor: "text-ink-900",
    iconImage: "/images/events/sangeet.jpg",
    extraClass: "",
  },
  wedding: {
    background:
      "linear-gradient(180deg, rgba(255,253,247,0.72) 0%, rgba(255,253,247,0.82) 45%, rgba(246,236,217,0.94) 100%)",
    backgroundImage: "/images/events/wedding-arch.jpg",
    frame: "inset 0 0 0 1.5px rgba(182,134,46,0.4)",
    name: "text-ink-900",
    dateLabel: "text-maroon-700",
    detailText: "text-ink-700",
    detailIcon: "text-maroon-700",
    iconCircle: "linear-gradient(140deg, var(--color-gold-300), var(--color-gold-600))",
    iconColor: "text-maroon-700",
    iconImage: "/images/events/wedding.jpg",
    extraClass: "",
  },
  reception: {
    background:
      "linear-gradient(180deg, rgba(74,20,28,0.78) 0%, rgba(60,18,24,0.82) 50%, rgba(30,18,14,0.92) 100%)",
    backgroundImage: "/images/events/reception-stage.jpg",
    frame: "inset 0 0 0 1.5px rgba(227,187,110,0.45)",
    name: "text-gold-300",
    dateLabel: "text-gold-400",
    detailText: "text-cream-100/85",
    detailIcon: "text-gold-400",
    iconCircle: "linear-gradient(140deg, var(--color-gold-300), var(--color-gold-600))",
    iconColor: "text-maroon-700",
    iconImage: "/images/events/reception.jpg",
    extraClass: "",
  },
};

function HaldiDecor() {
  // The real rainbow-arch/aisle photo now sits behind the card, so this
  // just adds the bunting and confetti touches that photo doesn't have.
  const flagColors = [
    "#d6336c", "#f76707", "#c0ca33", "#fbc02d",
    "#0f9b8e", "#7e57c2", "#3949ab", "#e03131",
    "#d6336c", "#f76707", "#c0ca33", "#fbc02d",
  ];
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden>
      <svg
        viewBox="0 0 200 18"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-5 sm:h-6 opacity-90"
      >
        {flagColors.map((c, i) => {
          const w = 200 / flagColors.length;
          const x = i * w;
          return <polygon key={i} points={`${x},0 ${x + w},0 ${x + w / 2},16`} fill={c} />;
        })}
      </svg>
      <span className="absolute left-[8%] top-[20%] text-sm opacity-70">🌼</span>
      <span className="absolute right-[10%] top-[28%] text-xs opacity-60">🌼</span>
      <span className="absolute left-[14%] bottom-[20%] text-xs opacity-50">✨</span>
      <span className="absolute right-[16%] bottom-[26%] text-sm opacity-60">✨</span>
      <span className="absolute left-[46%] top-[16%] w-1.5 h-1.5 rounded-full bg-[#e03131] opacity-60" />
      <span className="absolute right-[28%] top-[38%] w-1.5 h-1.5 rounded-full bg-[#0f9b8e] opacity-60" />
    </div>
  );
}

function SangeetDecor() {
  // The real "sizzling stars" photo already has its own chandeliers, fairy
  // lights and stars, so this just adds a few extra twinkling points for a
  // touch of motion the static photo can't provide.
  const stars = [
    { x: "10%", y: "30%", size: "text-[10px]", delay: "0.1s" },
    { x: "88%", y: "26%", size: "text-xs", delay: "1.3s" },
    { x: "20%", y: "58%", size: "text-[10px]", delay: "0.6s" },
    { x: "80%", y: "62%", size: "text-xs", delay: "1.9s" },
  ];
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden>
      {stars.map((s, i) => (
        <span
          key={i}
          className={`bulb-twinkle absolute text-cream-50 ${s.size}`}
          style={{ left: s.x, top: s.y, animationDelay: s.delay }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

function WeddingDecor() {
  // The real arch/chandelier/greenery photo now sits behind the card, so
  // this just adds a small Indian-ceremony touch the photo doesn't carry.
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden>
      <span className="bulb-twinkle absolute left-[16%] bottom-[22%] text-sm opacity-80" style={{ animationDelay: "0.6s" }}>🕯️</span>
      <span className="absolute right-[16%] bottom-[20%] text-base opacity-80">🪔</span>
    </div>
  );
}

function ReceptionDecor() {
  // The real stage photo already carries its own gold frames and florals,
  // so this just adds a slow light sweep and a couple of twinkling sparkles
  // echoing the fairy-light strands in the photo, instead of illustrating
  // a redundant set of ornaments on top of it.
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden>
      <div
        className="shimmer-sweep absolute top-0 left-0 h-full w-1/3"
        style={{
          background: "linear-gradient(100deg, transparent, rgba(243,220,160,0.22), transparent)",
        }}
      />
      <span className="bulb-twinkle absolute left-[18%] top-[20%] text-gold-300 text-xs" style={{ animationDelay: "0.3s" }}>✦</span>
      <span className="bulb-twinkle absolute right-[20%] top-[24%] text-gold-300 text-[10px]" style={{ animationDelay: "1.4s" }}>✦</span>
    </div>
  );
}

const DECOR: Record<ThemeKey, ComponentType> = {
  haldi: HaldiDecor,
  sangeet: SangeetDecor,
  wedding: WeddingDecor,
  reception: ReceptionDecor,
};

function useCardInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

function EventCard({ ev, index }: { ev: WeddingEvent; index: number }) {
  const Icon = ICONS[ev.icon];
  const theme = THEME[ev.theme];
  const Decor = DECOR[ev.theme];
  const { ref, inView } = useCardInView<HTMLDivElement>();

  return (
    <Reveal delay={index * 0.08}>
      <div ref={ref} className={`h-full ${inView ? "" : "card-anim-paused"}`}>
        <TiltCard
          intensity={8}
          className={`relative h-full rounded-[1.75rem] overflow-hidden shadow-[0_18px_40px_-18px_rgba(36,23,17,0.35)] p-8 sm:p-10 ${theme.extraClass}`}
        >
          <div className="absolute inset-0 z-0">
            {theme.backgroundImage && (
              <Image
                src={theme.backgroundImage}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 500px"
                className="object-cover"
              />
            )}
            <div
              className="absolute inset-0"
              style={{ background: theme.background, boxShadow: theme.frame }}
            />
          </div>
          <Decor />

          <div className="relative z-10 flex h-full flex-col items-center text-center">
            <span className="absolute top-0 right-0 flex items-center justify-center w-7 h-7 rounded-full bg-ink-900 font-script text-[10px] text-gold-300 ring-2 ring-cream-50/30">
              A&amp;S
            </span>

            <div className="relative w-20 h-20 mb-5">
              {theme.iconImage ? (
                <div className="relative w-20 h-20 rounded-full overflow-hidden shadow-[0_10px_24px_-8px_rgba(0,0,0,0.4)] ring-2 ring-white/70">
                  <Image
                    src={theme.iconImage}
                    alt={ev.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(0,0,0,0.4)]"
                  style={{ background: theme.iconCircle }}
                >
                  <Icon size={30} className={theme.iconColor} />
                </div>
              )}
              <span className="absolute -bottom-1.5 -right-1.5 flex items-center justify-center w-7 h-7 rounded-full bg-cream-50 text-base shadow-[0_6px_14px_-4px_rgba(36,23,17,0.35)] ring-2 ring-cream-100">
                {BADGE_EMOJI[ev.icon]}
              </span>
            </div>

            <h3 className={`font-display text-2xl sm:text-3xl font-semibold ${theme.name}`}>
              {ev.name}
            </h3>
            <p className={`mt-1 text-sm font-semibold uppercase tracking-wide ${theme.dateLabel}`}>
              {ev.dateLabel}
            </p>

            <div className="gold-divider w-16 my-5" />

            <div className={`space-y-2.5 text-base w-full ${theme.detailText}`}>
              <p className="flex items-center justify-center gap-2">
                <Clock size={16} className={`${theme.detailIcon} shrink-0`} />
                <span>{ev.time}</span>
              </p>
              <p className="flex items-center justify-center gap-2">
                <MapPin size={16} className={`${theme.detailIcon} shrink-0`} />
                <span>{ev.venue}</span>
              </p>
              <p className="flex items-center justify-center gap-2">
                <Shirt size={16} className={`${theme.detailIcon} shrink-0`} />
                <span>{ev.dress}</span>
              </p>
              {ev.dressNote && (
                <p className="text-xs sm:text-[13px] italic leading-snug opacity-80 px-2 whitespace-pre-line">
                  {ev.dressNote}
                </p>
              )}
            </div>
          </div>
        </TiltCard>
      </div>
    </Reveal>
  );
}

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

        <div className="mx-auto max-w-[1000px] grid grid-cols-1 sm:grid-cols-2 gap-8">
          {events.map((ev, i) => (
            <EventCard key={ev.id} ev={ev} index={i} />
          ))}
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

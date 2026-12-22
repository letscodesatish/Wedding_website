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
import FloralCorner from "./decor/FloralCorner";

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
    extraClass: string;
  }
> = {
  haldi: {
    background:
      "linear-gradient(135deg, #ffd6e4 0%, #ffe3b8 22%, #fff3b0 42%, #d7f3e6 62%, #ddd3f7 80%, #cfe3ff 100%)",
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
      "radial-gradient(ellipse 120% 70% at 50% -5%, rgba(126,146,224,0.35), transparent 60%), linear-gradient(165deg, #121b45 0%, #0a1033 45%, #05081a 100%)",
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
      "radial-gradient(circle at 88% 92%, rgba(124,152,112,0.14), transparent 48%), linear-gradient(165deg, #fffdf7 0%, #f6ecd9 100%)",
    frame: "inset 0 0 0 1.5px rgba(182,134,46,0.4)",
    name: "text-ink-900",
    dateLabel: "text-maroon-700",
    detailText: "text-ink-700",
    detailIcon: "text-maroon-700",
    iconCircle: "linear-gradient(140deg, var(--color-gold-300), var(--color-gold-600))",
    iconColor: "text-maroon-700",
    iconImage: "/images/events/wedding.jpg",
    extraClass: "bg-grain",
  },
  reception: {
    background: "linear-gradient(160deg, #5a1a24 0%, #7a2f1d 100%)",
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
  // The "funky formal" recommended palette from the reference mood board.
  const palette = [
    "#d6336c", "#f76707", "#c0ca33", "#fbc02d",
    "#0f9b8e", "#7e57c2", "#3949ab", "#e03131",
  ];
  const flagColors = [...palette, ...palette];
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
      {/* a swirl of colour along the base, echoing the rainbow aisle carpet */}
      <svg
        viewBox="0 0 200 50"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-[22%] opacity-60"
      >
        {palette.map((c, i) => (
          <path
            key={c}
            d={`M-10,${8 + i * 5} Q 40,${-2 + i * 5} 90,${8 + i * 5} T 210,${8 + i * 5}`}
            stroke={c}
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
        ))}
      </svg>
      <span className="absolute left-[8%] top-[20%] text-sm opacity-70">🌼</span>
      <span className="absolute right-[10%] top-[28%] text-xs opacity-60">🌼</span>
      <span className="absolute left-[14%] bottom-[20%] text-xs opacity-50">✨</span>
      <span className="absolute right-[16%] bottom-[26%] text-sm opacity-60">✨</span>
      <span className="absolute left-[46%] top-[16%] w-1.5 h-1.5 rounded-full bg-[#e03131] opacity-60" />
      <span className="absolute right-[28%] top-[38%] w-1.5 h-1.5 rounded-full bg-[#0f9b8e] opacity-60" />
      <span className="absolute left-[30%] bottom-[34%] w-1.5 h-1.5 rounded-full bg-[#f76707] opacity-60" />
      <span className="absolute right-[40%] top-[48%] w-1.5 h-1.5 rounded-full bg-[#7e57c2] opacity-55" />
      <span className="absolute left-[20%] top-[46%] w-1.5 h-1.5 rounded-full bg-[#3949ab] opacity-50" />
    </div>
  );
}

function SangeetDecor() {
  const bulbs = [
    { x: 6, y: 6 }, { x: 20, y: 13 }, { x: 35, y: 17 }, { x: 50, y: 19 },
    { x: 65, y: 17 }, { x: 80, y: 13 }, { x: 94, y: 6 },
  ];
  // A scattered field of tiny stars for the "sizzling stars night" sky,
  // plus a couple of purple floral sparkles echoing the reference photo.
  const stars = [
    { x: "10%", y: "48%", size: "text-[10px]", delay: "0.1s" },
    { x: "88%", y: "44%", size: "text-xs", delay: "1.3s" },
    { x: "50%", y: "40%", size: "text-[10px]", delay: "0.6s" },
    { x: "28%", y: "62%", size: "text-xs", delay: "1.9s" },
    { x: "70%", y: "66%", size: "text-[10px]", delay: "1.0s" },
    { x: "18%", y: "30%", size: "text-[10px]", delay: "2.2s" },
    { x: "80%", y: "28%", size: "text-xs", delay: "0.4s" },
  ];
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden>
      {/* soft spotlight glow, echoing the beam of light in the reference photo */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-2/3 h-2/3"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 0%, rgba(243,220,160,0.16), transparent 70%)",
        }}
      />
      <svg
        viewBox="0 0 100 22"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-8 sm:h-9 opacity-90"
      >
        <path d="M2,4 Q50,24 98,4" stroke="#8a6327" strokeWidth="0.5" fill="none" opacity="0.55" />
        {bulbs.map((b, i) => (
          <circle
            key={i}
            cx={b.x}
            cy={b.y}
            r="2"
            fill="#f3dca0"
            className="bulb-twinkle"
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}
      </svg>
      {stars.map((s, i) => (
        <span
          key={i}
          className={`bulb-twinkle absolute text-cream-50 ${s.size}`}
          style={{ left: s.x, top: s.y, animationDelay: s.delay }}
        >
          ✦
        </span>
      ))}
      <span className="absolute left-[6%] bottom-[10%] text-sm opacity-50 text-[#b985d8]">✧</span>
      <span className="absolute right-[7%] top-[18%] text-xs opacity-50 text-[#b985d8]">✧</span>
    </div>
  );
}

function WeddingDecor() {
  // Soft ivory arch (echoing the floral arches in the reference photo) with
  // a small line-art chandelier hanging from its centre, a few candle-glow
  // points, and a little greenery and white blossoms around its base.
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden>
      <svg
        viewBox="0 0 120 150"
        className="absolute left-1/2 top-3 -translate-x-1/2 w-24 sm:w-28 opacity-[0.22] text-[#cbb892]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      >
        <path d="M8,148 V68 Q8,18 60,13 Q112,18 112,68 V148" />
        <path d="M26,148 V72 Q26,32 60,29 Q94,32 94,72 V148" opacity="0.7" />
      </svg>
      {/* tiny line-art chandelier hanging from the arch's apex */}
      <svg
        viewBox="0 0 40 48"
        className="absolute left-1/2 top-3 -translate-x-1/2 w-7 sm:w-8 opacity-70 text-gold-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M20,0 V10" />
        <path d="M8,10 H32 L26,18 H14 Z" />
        <path d="M14,18 L12,26 M20,18 V27 M26,18 L28,26" />
      </svg>
      <span className="bulb-twinkle absolute left-1/2 top-[15%] -translate-x-1/2 w-1 h-1 rounded-full bg-gold-400" style={{ animationDelay: "0.3s" }} />
      <span className="bulb-twinkle absolute left-[44%] top-[17%] w-[3px] h-[3px] rounded-full bg-gold-300" style={{ animationDelay: "1.2s" }} />
      <span className="bulb-twinkle absolute left-[56%] top-[17%] w-[3px] h-[3px] rounded-full bg-gold-300" style={{ animationDelay: "1.8s" }} />

      {/* a touch of greenery and white blossoms around the arch's feet */}
      <span className="absolute left-[10%] bottom-[14%] text-sm opacity-60">🌿</span>
      <span className="absolute right-[10%] bottom-[12%] text-sm opacity-60" style={{ transform: "scaleX(-1)" }}>🌿</span>
      <span className="absolute left-[20%] top-[30%] text-[10px] opacity-60 text-[#f3ede0]">❀</span>
      <span className="absolute right-[22%] top-[34%] text-xs opacity-55 text-[#f3ede0]">❀</span>

      <span className="bulb-twinkle absolute left-[16%] bottom-[22%] text-sm opacity-70" style={{ animationDelay: "0.6s" }}>🕯️</span>
      <span className="absolute left-1/2 top-[38%] -translate-x-1/2 text-base opacity-70">🪔</span>
    </div>
  );
}

function ReceptionDecor() {
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden>
      <FloralCorner className="absolute top-2 left-2 w-10 h-10 text-gold-400/70" />
      <FloralCorner className="absolute top-2 right-2 w-10 h-10 text-gold-400/70 -scale-x-100" />
      <FloralCorner className="absolute bottom-2 left-2 w-10 h-10 text-gold-400/70 -scale-y-100" />
      <FloralCorner className="absolute bottom-2 right-2 w-10 h-10 text-gold-400/70 -scale-x-100 -scale-y-100" />
      <div
        className="shimmer-sweep absolute top-0 left-0 h-full w-1/3"
        style={{
          background: "linear-gradient(100deg, transparent, rgba(243,220,160,0.22), transparent)",
        }}
      />
      <span className="bulb-twinkle absolute left-[18%] top-[20%] text-gold-300 text-xs" style={{ animationDelay: "0.3s" }}>✦</span>
      <span className="bulb-twinkle absolute right-[20%] top-[30%] text-gold-300 text-[10px]" style={{ animationDelay: "1.4s" }}>✦</span>
      <span className="bulb-twinkle absolute left-[30%] bottom-[22%] text-gold-300 text-xs" style={{ animationDelay: "0.9s" }}>✦</span>
      <span className="bulb-twinkle absolute right-[32%] bottom-[16%] text-gold-300 text-[10px]" style={{ animationDelay: "1.9s" }}>✦</span>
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
          <div
            className="absolute inset-0 z-0"
            style={{ background: theme.background, boxShadow: theme.frame }}
          />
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

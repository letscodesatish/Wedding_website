import Image from "next/image";
import { couple } from "@/data/wedding";
import Countdown from "./Countdown";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import Petals from "./decor/Petals";
import CursorDecor from "./decor/CursorDecor";
import FlowerSprinkle from "./decor/FlowerSprinkle";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Background image wash */}
      <div className="absolute inset-0">
        <Image
          src={couple.bride.photo}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-[0.16] sepia-[0.25] saturate-[1.1]"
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
              "radial-gradient(circle at 85% 8%, rgba(227,187,110,0.35), transparent 45%)",
          }}
        />
      </div>
      <Petals />
      <FlowerSprinkle />
      <CursorDecor />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-32 pb-24 sm:pt-40 sm:pb-32 grid md:grid-cols-2 gap-14 items-center">
        <Reveal className="text-center md:text-left">
          <p className="font-script text-3xl sm:text-4xl text-terracotta-600 mb-3">
            Atithi Devo Bhava
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight text-ink-900">
            We&apos;re Getting
            <br />
            <span className="text-gradient-gold">Married</span>
          </h1>

          <p className="mt-6 font-display text-2xl sm:text-3xl text-ink-700">
            {couple.groom.name}
            <span className="mx-3 text-terracotta-500 font-script text-xl sm:text-2xl">
              weds
            </span>
            {couple.bride.name}
          </p>

          <p className="mt-6 text-ink-500 leading-relaxed max-w-xl mx-auto md:mx-0">
            {couple.welcomeMessage}
          </p>

          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink-900/5 px-5 py-2 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-terracotta-700">
            {couple.weddingDateLabel} &bull; Kannauj
          </p>

          <div className="mt-9">
            <Countdown target={couple.weddingTargetISO} />
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <a
              href="#rsvp"
              className="rounded-full bg-ink-900 px-7 py-3.5 text-sm sm:text-base font-semibold uppercase tracking-widest text-cream-50 shadow-[0_14px_30px_-10px_rgba(36,23,17,0.5)] hover:-translate-y-0.5 hover:shadow-[0_20px_35px_-12px_rgba(36,23,17,0.55)] transition-all duration-300"
            >
              RSVP Now
            </a>
            <a
              href="#events"
              className="rounded-full border-2 border-ink-900/15 px-7 py-3.5 text-sm sm:text-base uppercase tracking-widest text-ink-900 hover:border-terracotta-500 hover:text-terracotta-600 transition-colors duration-300"
            >
              View Events
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
          <div className="relative flex items-start justify-center gap-4 sm:gap-6 pt-8">
            <div className="relative w-1/2 aspect-[4/5] -rotate-[4deg] animate-float-slow">
              <TiltCard
                intensity={14}
                className="h-full rounded-[1.5rem] overflow-hidden shadow-[0_30px_60px_-20px_rgba(36,23,17,0.45)]"
              >
                <Image
                  src={couple.groom.photo}
                  alt={couple.groom.name}
                  fill
                  sizes="(max-width: 768px) 45vw, 220px"
                  className="object-cover"
                  priority
                />
                <span className="pill-badge absolute left-3 bottom-3 rounded-full px-3 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                  The Groom
                </span>
              </TiltCard>
            </div>

            <div className="relative w-1/2 aspect-[4/5] translate-y-8 rotate-[4deg] animate-float-slower">
              <TiltCard
                intensity={14}
                className="h-full rounded-[1.5rem] overflow-hidden shadow-[0_30px_60px_-20px_rgba(36,23,17,0.45)]"
              >
                <Image
                  src={couple.bride.photo}
                  alt={couple.bride.name}
                  fill
                  sizes="(max-width: 768px) 45vw, 220px"
                  className="object-cover"
                  priority
                />
                <span className="pill-badge absolute left-3 bottom-3 rounded-full px-3 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                  The Bride
                </span>
              </TiltCard>
            </div>

            <div className="absolute -top-2 right-0 sm:-right-4 animate-float-slow">
              <div className="pill-badge rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-terracotta-700 rotate-6">
                {couple.hashtag}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

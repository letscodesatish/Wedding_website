"use client";

import { type FormEvent } from "react";
import { useState } from "react";
import { MapPin, MessageCircle, Heart } from "lucide-react";
import { venue, rsvp, couple } from "@/data/wedding";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import FlowerSprinkle from "./decor/FlowerSprinkle";
import SectionPhotoWash from "./decor/SectionPhotoWash";

export default function Rsvp() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("1");
  const [attending, setAttending] = useState("yes");
  const [message, setMessage] = useState("");

  const attendingLabel = attending === "yes" ? "Attending" : "Not Attending";
  const previewText = `Hello! This is ${name || "[Your Name]"}. I would like to RSVP as ${attendingLabel} with ${guests} guest${
    guests === "1" ? "" : "s"
  } for ${couple.groom.name} & ${couple.bride.name}'s wedding.${
    message ? `\n\n${message}` : ""
  }`;

  const sendOnWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/${rsvp.whatsappNumber}?text=${encodeURIComponent(
      previewText
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="rsvp" className="relative py-24 sm:py-28 bg-cream-50 overflow-hidden">
      <SectionPhotoWash photo={couple.groom.photo} />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 10% 10%, rgba(227,187,110,0.18), transparent 40%), radial-gradient(circle at 90% 85%, rgba(185,78,35,0.12), transparent 45%)",
        }}
      />
      <FlowerSprinkle />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="We Can't Wait To See You"
            title="RSVP & Venue"
            subtitle={rsvp.deadlineLabel}
          />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10">
          <Reveal>
            <div className="rounded-[1.75rem] overflow-hidden shadow-[0_18px_40px_-18px_rgba(36,23,17,0.3)] h-72 sm:h-full min-h-72 ring-4 ring-cream-50">
              <iframe
                title="Venue Location"
                src={venue.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "18rem" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-sm text-ink-500 flex items-start gap-2">
                <MapPin size={18} className="text-terracotta-500 shrink-0 mt-0.5" />
                {venue.address}
              </p>
              <a
                href={venue.mapLink}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 rounded-full border-2 border-ink-900/15 px-5 py-2 text-xs sm:text-sm uppercase tracking-widest text-ink-900 hover:border-terracotta-500 hover:text-terracotta-600 transition-colors text-center"
              >
                Get Directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <TiltCard
              intensity={5}
              glare={false}
              className="relative rounded-[1.75rem] bg-cream-100 shadow-[0_18px_40px_-18px_rgba(36,23,17,0.3)] p-6 sm:p-8 overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[color:var(--color-gold-400)]/20 blur-2xl" />

              <div className="relative flex items-center gap-2 mb-6">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#25D366]">
                  <MessageCircle size={18} className="text-white" />
                </span>
                <p className="font-display text-lg text-ink-900">
                  RSVP straight to our WhatsApp
                </p>
              </div>

              <form onSubmit={sendOnWhatsApp} className="relative space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-terracotta-600 font-semibold mb-2">
                    Full Name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg bg-cream-50 border border-ink-900/10 px-4 py-2.5 text-ink-900 placeholder:text-ink-500/50 focus:outline-none focus:border-terracotta-500"
                    placeholder="Your name"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-terracotta-600 font-semibold mb-2">
                      Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full rounded-lg bg-cream-50 border border-ink-900/10 px-4 py-2.5 text-ink-900 focus:outline-none focus:border-terracotta-500"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-terracotta-600 font-semibold mb-2">
                      Attending?
                    </label>
                    <select
                      value={attending}
                      onChange={(e) => setAttending(e.target.value)}
                      className="w-full rounded-lg bg-cream-50 border border-ink-900/10 px-4 py-2.5 text-ink-900 focus:outline-none focus:border-terracotta-500"
                    >
                      <option value="yes">Joyfully Yes</option>
                      <option value="no">Regretfully No</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-terracotta-600 font-semibold mb-2">
                    Message (optional)
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={2}
                    className="w-full rounded-lg bg-cream-50 border border-ink-900/10 px-4 py-2.5 text-ink-900 placeholder:text-ink-500/50 focus:outline-none focus:border-terracotta-500"
                    placeholder="Your wishes for the couple..."
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-ink-500/70 font-semibold mb-2">
                    Preview
                  </p>
                  <div className="relative rounded-2xl rounded-tl-sm bg-[#dcf8c6] px-4 py-3 text-sm text-ink-900 leading-relaxed shadow-sm whitespace-pre-wrap">
                    {previewText}
                    <Heart
                      size={12}
                      className="inline-block ml-1 mb-0.5 text-terracotta-500 fill-terracotta-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold uppercase tracking-widest text-white hover:-translate-y-0.5 transition-transform shadow-[0_14px_30px_-10px_rgba(37,211,102,0.55)]"
                >
                  <MessageCircle size={18} />
                  Send RSVP via WhatsApp
                </button>
              </form>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#story", label: "The Couple" },
  { href: "#events", label: "Events" },
  { href: "#gallery", label: "Gallery" },
  { href: "#family", label: "Family" },
  { href: "#rsvp", label: "RSVP" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream-50/90 backdrop-blur-md shadow-[0_8px_30px_-15px_rgba(36,23,17,0.4)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <a
          href="#home"
          className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-ink-900 font-script text-lg text-gold-300 shadow-[0_8px_18px_-6px_rgba(36,23,17,0.5)]"
        >
          A&amp;S
        </a>

        <ul className="hidden md:flex items-center gap-8 font-display text-sm tracking-widest uppercase text-ink-900">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-terracotta-600 transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          aria-label="Toggle menu"
          className="md:hidden text-ink-900"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {mobileOpen && (
        <ul className="md:hidden flex flex-col items-center gap-5 pb-8 pt-2 bg-cream-50/98 font-display text-sm tracking-widest uppercase text-ink-900">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="hover:text-terracotta-600 transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

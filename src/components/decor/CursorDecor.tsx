"use client";

import { useEffect, useRef } from "react";

const ITEMS = [
  { emoji: "✨", top: "12%", left: "8%", depth: 24, size: "text-xl" },
  { emoji: "🪔", top: "72%", left: "88%", depth: 42, size: "text-2xl" },
  { emoji: "🌸", top: "26%", left: "90%", depth: 18, size: "text-lg" },
  { emoji: "🕉️", top: "82%", left: "10%", depth: 34, size: "text-2xl" },
  { emoji: "✨", top: "48%", left: "4%", depth: 50, size: "text-lg" },
  { emoji: "🌼", top: "58%", left: "94%", depth: 28, size: "text-xl" },
];

export default function CursorDecor({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      items.forEach((item) => {
        const depth = Number(item.dataset.depth || 20);
        item.style.transform = `translate(${nx * depth}px, ${ny * depth}px)`;
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {ITEMS.map((it, i) => (
        <span
          key={i}
          data-depth={it.depth}
          className={`absolute ${it.size} opacity-70 transition-transform duration-300 ease-out drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)] select-none`}
          style={{ top: it.top, left: it.left }}
        >
          {it.emoji}
        </span>
      ))}
    </div>
  );
}

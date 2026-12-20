"use client";

import { useEffect, useRef } from "react";

export default function CursorFollower() {
  const flowerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    document.documentElement.classList.add("custom-cursor-active");

    let mouseX = -100;
    let mouseY = -100;
    let flowerX = -100;
    let flowerY = -100;
    let rotation = 0;
    let raf = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      flowerX += (mouseX - flowerX) * 0.3;
      flowerY += (mouseY - flowerY) * 0.3;
      rotation += 0.6;
      if (flowerRef.current) {
        flowerRef.current.style.transform = `translate(${flowerX}px, ${flowerY}px) translate(-50%, -50%) rotate(${rotation}deg)`;
      }
      raf = requestAnimationFrame(animate);
    };

    const handleDown = () => {
      flowerRef.current?.style.setProperty("scale", "0.75");
    };
    const handleUp = () => {
      flowerRef.current?.style.setProperty("scale", "1");
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    raf = requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={flowerRef}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[300] text-xl leading-none select-none opacity-90 transition-[scale] duration-150 ease-out drop-shadow-[0_4px_8px_rgba(36,23,17,0.35)]"
    >
      🌸
    </div>
  );
}

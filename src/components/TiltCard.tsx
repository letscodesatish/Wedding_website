"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";

export default function TiltCard({
  children,
  className = "",
  intensity = 10,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<CSSProperties>({
    transform: "rotateX(0deg) rotateY(0deg) scale3d(1,1,1)",
  });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - y) * intensity;
    const rotateY = (x - 0.5) * intensity;
    setStyle({
      transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03,1.03,1.03)`,
      ["--gx" as string]: `${x * 100}%`,
      ["--gy" as string]: `${y * 100}%`,
    });
  };

  const reset = () =>
    setStyle({ transform: "rotateX(0deg) rotateY(0deg) scale3d(1,1,1)" });

  const hasPositionUtility = /\b(absolute|fixed|sticky)\b/.test(className);

  return (
    <div className="tilt-wrap">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={style}
        className={`tilt-card ${hasPositionUtility ? "" : "relative"} ${className}`}
      >
        {children}
        {glare && (
          <div className="tilt-glare absolute inset-0 rounded-[inherit]" />
        )}
      </div>
    </div>
  );
}

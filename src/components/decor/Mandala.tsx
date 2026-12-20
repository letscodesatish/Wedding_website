import type { CSSProperties } from "react";

export default function Mandala({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      style={style}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeWidth="1">
        <circle cx="100" cy="100" r="90" opacity="0.5" />
        <circle cx="100" cy="100" r="70" opacity="0.6" />
        <circle cx="100" cy="100" r="50" opacity="0.7" />
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 360) / 16;
          return (
            <line
              key={i}
              x1="100"
              y1="100"
              x2="100"
              y2="10"
              opacity="0.5"
              transform={`rotate(${angle} 100 100)`}
            />
          );
        })}
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 360) / 16 + 11.25;
          return (
            <circle
              key={i}
              cx="100"
              cy="28"
              r="4"
              opacity="0.8"
              transform={`rotate(${angle} 100 100)`}
            />
          );
        })}
      </g>
    </svg>
  );
}

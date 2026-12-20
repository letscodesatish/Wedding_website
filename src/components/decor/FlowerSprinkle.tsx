const FLOWERS = ["🌸", "🌼", "🌺", "💮"];

const DROPS = Array.from({ length: 16 }).map((_, i) => ({
  left: `${(i * 6.25 + (i % 3) * 2) % 100}%`,
  size: 14 + ((i * 7) % 14),
  duration: 10 + ((i * 3) % 9),
  delay: -(i * 1.3),
  drift: ((i % 2 === 0 ? 1 : -1) * (20 + (i % 5) * 8)).toString() + "px",
  flower: FLOWERS[i % FLOWERS.length],
}));

export default function FlowerSprinkle({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {DROPS.map((d, i) => (
        <span
          key={i}
          className="absolute top-0 animate-fall select-none"
          style={{
            left: d.left,
            fontSize: d.size,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
            ["--drift" as string]: d.drift,
          }}
        >
          {d.flower}
        </span>
      ))}
    </div>
  );
}

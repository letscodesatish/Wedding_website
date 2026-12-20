const PETALS = [
  { left: "6%", size: 14, delay: 0, duration: 9, opacity: 0.5 },
  { left: "18%", size: 9, delay: 2, duration: 11, opacity: 0.4 },
  { left: "32%", size: 16, delay: 1, duration: 8, opacity: 0.35 },
  { left: "48%", size: 10, delay: 3, duration: 12, opacity: 0.5 },
  { left: "63%", size: 13, delay: 0.5, duration: 10, opacity: 0.4 },
  { left: "77%", size: 18, delay: 2.5, duration: 9, opacity: 0.3 },
  { left: "88%", size: 11, delay: 1.5, duration: 11, opacity: 0.45 },
];

export default function Petals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 rounded-full animate-float"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            background:
              "radial-gradient(circle at 30% 30%, var(--color-gold-300), var(--color-gold-600))",
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

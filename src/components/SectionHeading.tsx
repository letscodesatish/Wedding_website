export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const isLeft = align === "left";
  return (
    <div
      className={`max-w-2xl mb-14 ${
        isLeft ? "text-left" : "text-center mx-auto"
      }`}
    >
      {eyebrow && (
        <p className="text-xs sm:text-sm font-bold tracking-[0.3em] uppercase text-terracotta-600 mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-ink-900 leading-[1.05]">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base sm:text-lg text-ink-500 ${
            isLeft ? "" : "max-w-lg mx-auto"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

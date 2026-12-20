import Image from "next/image";
import type { ReactNode } from "react";
import TiltCard from "./TiltCard";

export default function EditorialCard({
  image,
  alt,
  badge,
  title,
  meta,
  aspect = "aspect-[4/3]",
  tilt = true,
}: {
  image: string;
  alt: string;
  badge?: string;
  title: ReactNode;
  meta?: ReactNode;
  aspect?: string;
  tilt?: boolean;
}) {
  const imageBlock = (
    <div
      className={`relative w-full ${aspect} rounded-[1.75rem] overflow-hidden shadow-[0_18px_45px_-15px_rgba(36,23,17,0.35)] bg-cream-200`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(max-width: 640px) 90vw, 420px"
        className="object-cover"
      />
      {badge && (
        <span className="pill-badge absolute left-4 bottom-4 rounded-full px-4 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-widest">
          {badge}
        </span>
      )}
    </div>
  );

  return (
    <div className="group">
      {tilt ? (
        <TiltCard className="rounded-[1.75rem]">{imageBlock}</TiltCard>
      ) : (
        imageBlock
      )}
      <div className="pt-5 px-1">
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink-900 leading-snug">
          {title}
        </h3>
        {meta && (
          <p className="mt-2 text-sm text-ink-500 flex flex-wrap items-center gap-x-2 gap-y-1">
            {meta}
          </p>
        )}
      </div>
    </div>
  );
}

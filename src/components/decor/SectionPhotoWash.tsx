import Image from "next/image";

export default function SectionPhotoWash({
  photo,
  opacity = 0.14,
}: {
  photo: string;
  opacity?: number;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Image
        src={photo}
        alt=""
        fill
        sizes="100vw"
        style={{ opacity }}
        className="object-cover object-top sepia-[0.25] saturate-[1.1]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, var(--color-cream-100) 0%, rgba(248,239,226,0.55) 35%, var(--color-cream-100) 92%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 85% 8%, rgba(227,187,110,0.35), transparent 45%)",
        }}
      />
    </div>
  );
}

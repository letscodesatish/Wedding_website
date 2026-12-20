import { couple } from "@/data/wedding";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import EditorialCard from "./EditorialCard";
import FlowerSprinkle from "./decor/FlowerSprinkle";
import SectionPhotoWash from "./decor/SectionPhotoWash";

export default function Couple() {
  return (
    <section
      id="story"
      className="relative py-24 sm:py-28 bg-cream-50 overflow-hidden"
    >
      <SectionPhotoWash photo={couple.groom.photo} />
      <div
        className="pointer-events-none absolute -left-24 top-10 w-80 h-80 rounded-full blur-3xl opacity-30"
        style={{ background: "var(--color-gold-400)" }}
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 w-80 h-80 rounded-full blur-3xl opacity-20"
        style={{ background: "var(--color-terracotta-500)" }}
      />
      <FlowerSprinkle />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Keep Reading"
            title="The Bride & Groom"
            subtitle="Two families, two hearts, one beautiful beginning."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-10 sm:gap-8">
          <Reveal delay={0.05}>
            <EditorialCard
              image={couple.groom.photo}
              alt={couple.groom.name}
              badge="The Groom"
              aspect="aspect-[4/5]"
              title={couple.groom.name}
              meta={
                <>
                  Son of{" "}
                  <span className="text-ink-700 font-medium">
                    {couple.groom.father}
                  </span>{" "}
                  &amp;{" "}
                  <span className="text-ink-700 font-medium">
                    {couple.groom.mother}
                  </span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.12}>
            <EditorialCard
              image={couple.bride.photo}
              alt={couple.bride.name}
              badge="The Bride"
              aspect="aspect-[4/5]"
              title={couple.bride.name}
              meta={
                <>
                  Daughter of{" "}
                  <span className="text-ink-700 font-medium">
                    {couple.bride.father}
                  </span>{" "}
                  &amp;{" "}
                  <span className="text-ink-700 font-medium">
                    {couple.bride.mother}
                  </span>
                </>
              }
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

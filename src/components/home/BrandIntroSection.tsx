import Image from "next/image";
import { brandIntroContent, missionVisionContent } from "@/config/content";

export function BrandIntroSection() {
  return (
    <section
      id="philosophy"
      className="border-b border-navy/10 bg-soft-white py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-arch-blue">
              {brandIntroContent.label}
            </div>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] font-normal tracking-tight text-navy sm:text-5xl lg:text-6xl">
              {brandIntroContent.heading}
            </h2>
            <p className="mt-6 font-display text-2xl leading-snug text-blueprint sm:text-3xl">
              {brandIntroContent.lead}
            </p>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-blueprint/85">
              {brandIntroContent.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Real Project Photography Frame */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-navy/12 bg-navy p-2.5 shadow-[0_24px_60px_rgba(16,24,32,0.14)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/projects/civil/chettinayakanpatti-building.jpg"
                  alt="Completed residential building at Chettinayakanpatti by HARISHH BUILD TECH"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="glass-dark-elevated mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl px-4 py-3 text-xs text-ivory">
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-bronze">
                  Dindigul, Tamil Nadu &bull; Est. 2001
                </span>
                <span className="text-ivory/85">
                  Residential &bull; Commercial &bull; Industrial
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Three Company Pillars */}
        <div className="mt-16 grid gap-8 border-t border-navy/12 pt-12 md:grid-cols-3">
          {brandIntroContent.pillars.map((pillar) => (
            <div key={pillar.code} className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-navy/15 bg-ivory font-mono text-xs text-bronze">
                  {pillar.code}
                </span>
                <h3 className="font-sans text-sm font-semibold tracking-[0.06em] uppercase text-navy">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-blueprint/80">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>

        {/* Official Mission & Vision */}
        <div className="mt-14 grid gap-6 border-t border-navy/12 pt-12 md:grid-cols-2">
          <div className="glass-ivory rounded-3xl p-7">
            <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-bronze">
              {missionVisionContent.mission.title}
            </div>
            <p className="mt-3 font-display text-2xl leading-snug text-navy">
              &ldquo;{missionVisionContent.mission.quote}&rdquo;
            </p>
          </div>
          <div className="glass-ivory rounded-3xl p-7">
            <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-bronze">
              {missionVisionContent.vision.title}
            </div>
            <p className="mt-3 font-display text-2xl leading-snug text-navy">
              &ldquo;{missionVisionContent.vision.quote}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

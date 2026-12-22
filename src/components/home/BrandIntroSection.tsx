import Image from "next/image";
import { CalendarCheck2, Layers, ShieldCheck } from "lucide-react";
import { brandIntroContent, missionVisionContent } from "@/config/content";

const PILLAR_ICONS = [CalendarCheck2, Layers, ShieldCheck];

export function BrandIntroSection() {
  return (
    <section
      id="philosophy"
      className="bg-architectural-grid-light border-b border-navy/10 bg-ivory py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-arch-blue">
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
                <span className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-bronze">
                  Dindigul, Tamil Nadu &bull; Est. 2001
                </span>
                <span className="text-ivory/85">
                  Residential &bull; Commercial &bull; Industrial
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Three Company Pillars — Pure Transparent Liquid Glass Cards */}
        <div className="mt-16 grid gap-6 border-t border-navy/12 pt-12 md:grid-cols-3">
          {brandIntroContent.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? ShieldCheck;
            return (
              <div
                key={pillar.code}
                className="group relative overflow-hidden rounded-[2rem] border border-white/95 bg-white/[0.14] p-7 text-navy backdrop-blur-[6px] backdrop-saturate-150 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.24]"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.06) 42%, rgba(255,255,255,0.02) 60%, rgba(255,255,255,0.28) 100%)",
                  boxShadow: [
                    "inset 0 2px 1px rgba(255, 255, 255, 1)",
                    "inset 2px 0 2px rgba(255, 255, 255, 0.85)",
                    "inset 0 -2px 3px rgba(255, 255, 255, 0.75)",
                    "inset -2px 0 3px rgba(16, 24, 32, 0.08)",
                    "inset 0 0 24px rgba(16, 24, 32, 0.055)",
                    "0 0 0 1px rgba(16, 24, 32, 0.09)",
                    "0 20px 38px -10px rgba(16, 24, 32, 0.16)",
                    "0 6px 14px -4px rgba(16, 24, 32, 0.08)",
                  ].join(", "),
                }}
              >
                {/* Crisp glossy diagonal light reflection inside the glass */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-1/4 -top-1/2 h-[180%] w-1/2 rotate-[24deg] bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/95 bg-white/30 text-bronze backdrop-blur-md transition-colors group-hover:text-navy"
                    style={{
                      boxShadow:
                        "inset 0 2px 2px rgba(255,255,255,1), inset 0 -1.5px 2px rgba(16,24,32,0.08), 0 6px 16px rgba(16,24,32,0.12)",
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-[0.16em] text-navy/50">
                    {pillar.code}
                  </span>
                </div>

                <h3 className="relative z-10 mt-5 font-sans text-sm font-semibold tracking-[0.08em] uppercase text-navy">
                  {pillar.title}
                </h3>
                <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-blueprint/85">
                  {pillar.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Official Mission & Vision */}
        <div className="mt-14 grid gap-6 border-t border-navy/12 pt-12 md:grid-cols-2">
          <div className="glass-ivory rounded-3xl p-7">
            <div className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-bronze">
              {missionVisionContent.mission.title}
            </div>
            <p className="mt-3 font-display text-2xl leading-snug text-navy">
              &ldquo;{missionVisionContent.mission.quote}&rdquo;
            </p>
          </div>
          <div className="glass-ivory rounded-3xl p-7">
            <div className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-bronze">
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

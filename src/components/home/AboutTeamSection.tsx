import Image from "next/image";
import { ArrowUpRight, CalendarCheck2, Layers, ShieldCheck } from "lucide-react";
import { brandIntroContent } from "@/config/content";
import { Button } from "@/components/ui/Button";

const ICONS = [CalendarCheck2, Layers, ShieldCheck];

export function AboutTeamSection() {
  return (
    <section
      id="about"
      className="bg-architectural-grid-light border-b border-navy/10 bg-soft-white py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-arch-blue">
              <span className="mr-2 font-mono text-bronze">07</span>
              About Us &amp; Engineering Team
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-navy sm:text-5xl">
              Established in 2001. Built on 20+ Years of Engineering Discipline.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-blueprint/85">
              HARISHH BUILD TECH delivers civil engineering, residential &amp;
              industrial construction, interior finishing, and specialist
              waterproofing across Tamil Nadu — supported by experienced engineers,
              site supervisors, and a skilled workforce.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {brandIntroContent.pillars.map((pillar, idx) => {
                const Icon = ICONS[idx] ?? ShieldCheck;
                return (
                  <div
                    key={pillar.code}
                    className="rounded-2xl border border-navy/10 bg-ivory/80 p-4"
                  >
                    <Icon className="h-5 w-5 text-bronze" aria-hidden="true" />
                    <div className="mt-2.5 font-sans text-xs font-semibold uppercase tracking-[0.06em] text-navy">
                      {pillar.title}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Button href="/about" variant="primary-light" size="md">
                <span>Read Full Company Profile</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-navy/12 bg-navy p-2.5 shadow-[0_24px_60px_rgba(16,24,32,0.14)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy">
                <Image
                  src="/images/projects/civil/shastri-nagar-dindigul.jpg"
                  alt="Completed residential building at Shastri Nagar, Dindigul by HARISHH BUILD TECH"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/12 bg-white/6 px-4 py-3 text-xs text-ivory">
                <span className="font-sans text-[10px] font-semibold tracking-[0.14em] uppercase text-bronze">
                  Dindigul, Tamil Nadu &bull; Est. 2001
                </span>
                <span className="text-ivory/75">
                  Team &amp; leadership photos pending client approval
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

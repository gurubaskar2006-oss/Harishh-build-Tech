import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { waterproofingDivisionContent } from "@/config/content";
import { Button } from "@/components/ui/Button";

export function WaterproofingSection() {
  return (
    <section
      id="waterproofing"
      className="bg-blueprint-grid border-b border-ivory/10 bg-blueprint py-20 text-ivory lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative & Scope */}
          <div className="lg:col-span-6">
            <div className="font-sans font-semibold text-[11px] tracking-[0.2em] uppercase text-bronze">
              {waterproofingDivisionContent.label}
            </div>
            <h2 className="mt-4 font-display text-4xl leading-[1.06] font-normal tracking-tight text-soft-white sm:text-5xl">
              {waterproofingDivisionContent.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ivory/82">
              {waterproofingDivisionContent.description}
            </p>

            <div className="mt-8 border-t border-ivory/15 pt-6">
              <div className="font-sans font-semibold text-[10px] tracking-[0.18em] uppercase text-bronze">
                Waterproofing, Flooring &amp; Structural Repair Systems
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-ivory/88 sm:grid-cols-2">
                {waterproofingDivisionContent.services.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Button href="/services/waterproofing" variant="bronze" size="md">
                <span>Explore Waterproofing Division</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Right Real Industrial & Structural Repair Photos + 4-Step Process */}
          <div className="space-y-6 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-dark rounded-2xl p-2">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-navy">
                  <Image
                    src="/images/projects/waterproofing/ssm-mill-hot-top-flooring.jpg"
                    alt="SSM Mill Dindigul Self-Levelling Hot-Top Flooring before and after"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-2 px-1.5 font-sans font-semibold text-[10px] tracking-[0.14em] uppercase text-ivory/85">
                  SSM Mill &bull; Hot-Top Flooring
                </div>
              </div>

              <div className="glass-dark rounded-2xl p-2">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-navy">
                  <Image
                    src="/images/projects/waterproofing/lmw-coimbatore-micro-concrete.jpg"
                    alt="LMW Coimbatore Micro-Concrete Structural Repair"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-2 px-1.5 font-sans font-semibold text-[10px] tracking-[0.14em] uppercase text-bronze">
                  LMW Coimbatore &bull; Micro-Concrete
                </div>
              </div>
            </div>

            {/* 4-Step Waterproofing Process */}
            <div className="glass-frosted glass-specular relative rounded-3xl p-6">
              <div className="font-sans font-semibold text-[10px] tracking-[0.18em] uppercase text-bronze">
                Waterproofing Execution Method
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {waterproofingDivisionContent.process.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-white/12 bg-navy/35 p-4"
                  >
                    <div className="font-sans text-xs font-semibold tracking-[0.1em] uppercase text-bronze">
                      {item.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ivory/80">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

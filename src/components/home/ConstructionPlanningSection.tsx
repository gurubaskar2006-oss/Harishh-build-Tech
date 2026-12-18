import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { constructionPlanningContent } from "@/config/content";

export function ConstructionPlanningSection() {
  return (
    <section
      id="construction-planning"
      className="bg-architectural-grid-light border-b border-navy/10 bg-soft-white py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Header & Diptych */}
          <div className="lg:col-span-6">
            <div className="font-sans font-semibold text-[11px] tracking-[0.2em] uppercase text-arch-blue">
              {constructionPlanningContent.label}
            </div>
            <h2 className="mt-4 font-display text-4xl leading-[1.06] font-normal tracking-tight text-navy sm:text-5xl">
              {constructionPlanningContent.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-blueprint/85">
              {constructionPlanningContent.description}
            </p>

            {/* Architectural Blueprint-to-Built Diptych */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="glass-light rounded-2xl p-2">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-navy">
                  <Image
                    src="/images/architectural/hero-blueprint-still.jpg"
                    alt="Architectural elevation blueprint with structural gridlines and dimensions"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-2.5 px-2 pb-1 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-blueprint">
                  Blueprint Elevation
                </div>
              </div>

              <div className="glass-light rounded-2xl p-2">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-navy">
                  <Image
                    src="/images/posters/hero-poster.jpg"
                    alt="Completed contemporary residential facade realized from the blueprint"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-2.5 px-2 pb-1 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-bronze">
                  Built Reality
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button href="/services/planning-design" variant="glass-light" size="md">
                <span>Planning &amp; Design</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/services/construction" variant="primary-light" size="md">
                <span>Residential Construction</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Right Technical/Editorial List */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="divide-y divide-navy/12 border-y border-navy/12">
              {constructionPlanningContent.items.map((item) => (
                <div key={item.code} className="py-7 first:pt-6 last:pb-6">
                  <div className="flex items-baseline gap-4">
                    <span className="font-sans font-semibold text-xs tracking-[0.18em] text-bronze">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl text-navy sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-blueprint/85">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

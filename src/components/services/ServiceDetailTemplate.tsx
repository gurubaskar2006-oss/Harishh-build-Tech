import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SequenceShowcasePanel } from "@/components/ui/SequenceShowcasePanel";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import { primaryServicesData } from "@/config/services";
import type { ServiceItem } from "@/types/architecture";

interface ServiceDetailTemplateProps {
  service: ServiceItem;
}

export function ServiceDetailTemplate({ service }: ServiceDetailTemplateProps) {
  const otherServices = primaryServicesData
    .filter((s) => s.slug !== service.slug)
    .slice(0, 4);

  return (
    <>
      <PageBanner
        eyebrow={service.division}
        title={service.title}
        description={service.subtitle}
      />

      {/* Primary Visual Showcase */}
      <section className="border-b border-navy/10 bg-soft-white py-16 text-navy lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              {service.sequence ? (
                <SequenceShowcasePanel sequence={service.sequence} />
              ) : (
                <div className="glass-light rounded-3xl p-2.5">
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-navy">
                    <Image
                      src={service.heroImage}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="font-sans font-semibold text-[11px] tracking-[0.2em] uppercase text-arch-blue">
                Overview
              </div>
              <h2 className="mt-3 font-display text-3xl leading-snug text-navy sm:text-4xl">
                {service.summary}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-blueprint/85">
                {service.overview}
              </p>
              <div className="mt-8">
                <Button href="/contact" variant="primary-light" size="lg">
                  <span>Discuss {service.shortTitle}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach, Deliverables & Materials */}
      <section className="border-b border-navy/10 bg-ivory py-16 text-navy lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="glass-light rounded-3xl p-7">
              <div className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-bronze">
                Architectural Approach
              </div>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-blueprint/90">
                {service.approach.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-light rounded-3xl p-7">
              <div className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-bronze">
                Scope &amp; Deliverables
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-navy/90">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-arch-blue"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-light rounded-3xl p-7">
              <div className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-bronze">
                Materials &amp; Focus
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-blueprint/90">
                {service.materialsAndFocus.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-navy/10 pt-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy">
                  <Image
                    src={service.secondaryImage}
                    alt={`${service.title} architectural study`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Capabilities */}
      <section className="bg-soft-white py-16 text-navy lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between border-b border-navy/12 pb-6">
            <h2 className="font-display text-3xl text-navy">
              Other Architectural Services
            </h2>
            <Link
              href="/services"
              className="font-sans font-semibold text-xs tracking-[0.16em] uppercase text-arch-blue hover:text-bronze"
            >
              All Services
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="glass-ivory group rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-bronze/60"
              >
                <div className="flex items-center justify-between font-sans font-semibold text-[11px] tracking-[0.16em] text-bronze">
                  <span>{item.code}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-navy/50 group-hover:text-bronze" />
                </div>
                <h3 className="mt-3 font-display text-2xl text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-blueprint/80">
                  {item.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

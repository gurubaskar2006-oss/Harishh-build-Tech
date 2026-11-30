import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { primaryServicesData } from "@/config/services";
import { Button } from "@/components/ui/Button";

export function CapabilitiesSection() {
  const civilLead = primaryServicesData[0];
  const civilList = primaryServicesData.filter(
    (s) =>
      s.division === "Civil Engineering & Construction" &&
      s.slug !== civilLead.slug
  );

  return (
    <section
      id="capabilities"
      className="border-b border-navy/10 bg-ivory py-20 text-navy lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-navy/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-arch-blue">
              02 / CIVIL ENGINEERING &amp; CONSTRUCTION DIVISION
            </div>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-normal tracking-tight text-navy sm:text-5xl">
              Complete Civil, Structural &amp; Turnkey Capabilities.
            </h2>
          </div>
          <Button href="/services" variant="glass-light" size="sm">
            <span>View All Services</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>

        {/* Asymmetrical Architectural Composition */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Featured Lead Capability: Building Construction */}
          <Link
            href={`/services/${civilLead.slug}`}
            className="glass-light group flex flex-col justify-between overflow-hidden rounded-3xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-bronze/60 lg:col-span-5 lg:p-5"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy">
                <Image
                  src={civilLead.heroImage}
                  alt={civilLead.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="glass-dark absolute left-3 top-3 rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase text-bronze">
                  {civilLead.code} / {civilLead.shortTitle}
                </div>
              </div>

              <div className="px-2 pt-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-3xl text-navy">
                    {civilLead.title}
                  </h3>
                  <ArrowUpRight
                    className="h-5 w-5 text-navy/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bronze"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-blueprint/85">
                  {civilLead.summary}
                </p>
              </div>
            </div>

            <div className="mx-2 mt-6 border-t border-navy/10 pt-4 font-mono text-[11px] tracking-[0.15em] uppercase text-arch-blue group-hover:text-navy">
              Explore {civilLead.shortTitle} &rarr;
            </div>
          </Link>

          {/* Structured Civil & Allied Divisions */}
          <div className="flex flex-col divide-y divide-navy/12 border-y border-navy/12 lg:col-span-7">
            {civilList.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between gap-4 py-6 transition-colors hover:bg-soft-white/55 sm:flex-row sm:items-center sm:px-5"
              >
                <div className="max-w-xl">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.18em] text-bronze">
                      {service.code}
                    </span>
                    <h3 className="font-display text-2xl text-navy sm:text-3xl">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-blueprint/80">
                    {service.summary}
                  </p>
                </div>

                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-navy/15 bg-soft-white/70 text-navy transition-colors group-hover:border-bronze group-hover:bg-bronze group-hover:text-navy">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

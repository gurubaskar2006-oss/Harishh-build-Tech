import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import { primaryServicesData } from "@/config/services";

export const metadata: Metadata = {
  title: "Services | HARISHH BUILD TECH",
  description:
    "Explore HARISHH BUILD TECH services across Civil Engineering & Building Construction, Specialist Waterproofing, Structural & Renovation, Infrastructure, Industrial, Interiors, and Exteriors.",
  alternates: { canonical: "/services" },
};

export default function ServicesOverviewPage() {
  return (
    <>
      <PageBanner
        eyebrow="CIVIL ENGINEERING &amp; WATERPROOFING"
        title="Integrated Construction &amp; Specialist Waterproofing."
        description="Two specialized divisions under HARISHH BUILD TECH—delivering residential, commercial, and industrial construction alongside engineered waterproofing and structural repair."
      />

      <section className="bg-soft-white py-16 text-navy lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="space-y-10">
            {primaryServicesData.map((service, index) => (
              <article
                key={service.slug}
                className="glass-ivory grid items-center gap-8 rounded-3xl p-6 lg:grid-cols-12 lg:p-8"
              >
                <div
                  className={`lg:col-span-5 ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy">
                    <Image
                      src={service.heroImage}
                      alt={`${service.title} — HARISHH BUILD TECH`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-bronze">
                    {service.division}
                  </div>
                  <h2 className="mt-2 font-display text-3xl text-navy sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-blueprint/85">
                    {service.overview}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.deliverables.slice(0, 5).map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-navy/12 bg-soft-white/90 px-3 py-1 font-sans font-semibold text-[10px] tracking-[0.08em] uppercase text-navy/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7">
                    <Button
                      href={`/services/${service.slug}`}
                      variant="primary-light"
                      size="md"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

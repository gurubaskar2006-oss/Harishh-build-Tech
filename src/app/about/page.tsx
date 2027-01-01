import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import {
  aboutPageContent,
  missionVisionContent,
  processStages,
} from "@/config/content";
import { ClientReferencesSection } from "@/components/home/ClientReferencesSection";
import { ProfessionalMembershipsSection } from "@/components/home/ProfessionalMembershipsSection";
import { FaqSection } from "@/components/ui/FaqSection";
import { generalConstructionFaqs } from "@/config/faq";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structuredData";

export const metadata: Metadata = {
  title: "About Us — Civil Engineers & Builders in Dindigul",
  description:
    "Established in 2001 in Dindigul, Tamil Nadu, Harishh Build Tech & Soumiya Constructions delivers residential, commercial, and industrial construction alongside specialist waterproofing.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ]);

  return (
    <>
      <PageBanner
        eyebrow={aboutPageContent.label}
        title={aboutPageContent.heading}
        description={aboutPageContent.intro}
      />

      <section className="border-b border-navy/10 bg-soft-white py-16 text-navy lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-navy/12 bg-navy p-2.5 shadow-[0_24px_60px_rgba(16,24,32,0.14)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/projects/civil/chettinayakanpatti-building.jpg"
                    alt="Residential construction project by HARISHH BUILD TECH"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="mt-3 font-sans font-semibold text-[10px] tracking-[0.16em] uppercase text-blueprint/75">
                Chettinayakanpatti Building — HARISHH BUILD TECH
              </p>
            </div>

            <div className="space-y-8 lg:col-span-6">
              {aboutPageContent.sections.map((section) => (
                <div
                  key={section.title}
                  className="border-b border-navy/12 pb-6 last:border-b-0 last:pb-0"
                >
                  <h2 className="font-display text-3xl text-navy">
                    {section.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-blueprint/85">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Official Mission & Vision */}
          <div className="mt-16 grid gap-6 border-t border-navy/12 pt-12 md:grid-cols-2">
            <div className="glass-ivory rounded-3xl p-8">
              <div className="font-sans font-semibold text-[10px] tracking-[0.18em] uppercase text-bronze">
                {missionVisionContent.mission.title}
              </div>
              <p className="mt-3 font-display text-2xl leading-snug text-navy sm:text-3xl">
                &ldquo;{missionVisionContent.mission.quote}&rdquo;
              </p>
            </div>
            <div className="glass-ivory rounded-3xl p-8">
              <div className="font-sans font-semibold text-[10px] tracking-[0.18em] uppercase text-bronze">
                {missionVisionContent.vision.title}
              </div>
              <p className="mt-3 font-display text-2xl leading-snug text-navy sm:text-3xl">
                &ldquo;{missionVisionContent.vision.quote}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProfessionalMembershipsSection />

      <section className="border-b border-navy/10 bg-ivory py-16 text-navy lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <div className="font-sans font-semibold text-[11px] tracking-[0.2em] uppercase text-arch-blue">
              OUR PROCESS
            </div>
            <h2 className="mt-3 font-display text-4xl text-navy">
              Five Measured Stages From Brief to Handover.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {processStages.map((stage) => (
              <div
                key={stage.number}
                className="glass-light rounded-2xl p-6"
              >
                <h3 className="font-display text-2xl text-navy">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-blueprint/85">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Button href="/services" variant="primary-light" size="md">
              <span>Explore Services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/contact" variant="glass-light" size="md">
              <span>Discuss Your Project</span>
            </Button>
          </div>
        </div>
      </section>

      <ClientReferencesSection />

      <FaqSection
        eyebrow="Construction Guidance"
        heading="Frequently Asked Questions"
        items={generalConstructionFaqs}
        theme="light"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />
    </>
  );
}

import type { Metadata } from "next";
import { WaterproofingPageView } from "@/components/waterproofing/WaterproofingPageView";
import { FaqSection } from "@/components/ui/FaqSection";
import { getServiceBySlug } from "@/config/services";
import { waterproofingFaqs } from "@/config/faq";
import {
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
} from "@/lib/seo/structuredData";

const service = getServiceBySlug("waterproofing");

export const metadata: Metadata = {
  title: "Waterproofing Contractors in Dindigul",
  description:
    service?.seo.description ??
    "Specialist terrace, roof, bathroom, sump, basement, and industrial waterproofing contractors in Dindigul, Tamil Nadu by Harishh Build Tech.",
  alternates: { canonical: "/services/waterproofing" },
  openGraph: {
    title: "Waterproofing Contractors in Dindigul | Harishh Build Tech",
    description:
      "Terrace, roof, water tank, epoxy flooring, micro-concrete, and structural waterproofing systems in Dindigul, Tamil Nadu.",
    url: "/services/waterproofing",
  },
};

export default function WaterproofingPage() {
  const serviceJsonLd = buildServiceJsonLd({
    name: "Specialist Waterproofing Services in Dindigul",
    serviceType: "Waterproofing Contractor",
    description:
      "Terrace, roof, bathroom, sump, retaining wall, epoxy flooring, micro-concrete, and carbon fibre waterproofing services in Dindigul, Tamil Nadu.",
    url: "/services/waterproofing",
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Waterproofing", url: "/services/waterproofing" },
  ]);

  return (
    <>
      <WaterproofingPageView />
      <FaqSection
        eyebrow="Waterproofing Guidance"
        heading="Common Waterproofing Questions"
        items={waterproofingFaqs}
        theme="dark"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([serviceJsonLd, breadcrumbJsonLd]),
        }}
      />
    </>
  );
}

import type { Metadata } from "next";
import { OG_IMAGE_PATH, SITE_URL } from "@/config/site";
import { HeroSection } from "@/components/home/HeroSection";
import { CoreServicesSection } from "@/components/home/CoreServicesSection";
import { SignatureProjectsSection } from "@/components/home/SignatureProjectsSection";
import { ConstructionJourneySection } from "@/components/home/ConstructionJourneySection";
import { InteriorGallerySection } from "@/components/home/InteriorGallerySection";
import { WaterproofingBeforeAfterSection } from "@/components/home/WaterproofingBeforeAfterSection";
import { PropertiesSection } from "@/components/home/PropertiesSection";
import { AboutTeamSection } from "@/components/home/AboutTeamSection";
import { MembershipsClientsSection } from "@/components/home/MembershipsClientsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ClientReferencesSection } from "@/components/home/ClientReferencesSection";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: {
    absolute: "Construction Company in Dindigul | Harishh Build Tech",
  },
  description:
    "Harishh Build Tech & Soumiya Constructions provides residential and commercial construction, interior design, structural repair and waterproofing services in Dindigul, Tamil Nadu.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Construction Company in Dindigul | Harishh Build Tech",
    description:
      "Harishh Build Tech & Soumiya Constructions provides residential and commercial construction, interior design, structural repair and waterproofing services in Dindigul, Tamil Nadu.",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: "Harishh Build Tech & Soumiya Constructions — Dindigul, Tamil Nadu",
      },
    ],
  },
};

/**
 * Mandatory Final Homepage Section Order (HBT_Website_Visual_Layout.pdf — Page 4):
 * 01. Main Hero Banner — Blueprint to Reality
 * 02. Our Core Services
 * 03. Our Signature Projects — Silver / Gold / Platinum
 * 04. Construction Journey — Foundation to Handover
 * 05. Interior Design Gallery
 * 06. Specialist Waterproofing — Before & After
 * 07. Properties for Sale
 * 08. About Us & Engineering Team
 * 09. Professional Memberships & Corporate Clients
 * 10. Customer Testimonials
 * 11. Client & Project References
 * 12. Contact & Quick Enquiry
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CoreServicesSection />
      <SignatureProjectsSection />
      <ConstructionJourneySection />
      <InteriorGallerySection />
      <WaterproofingBeforeAfterSection />
      <PropertiesSection />
      <AboutTeamSection />
      <MembershipsClientsSection />
      <TestimonialsSection />
      <ClientReferencesSection />
      <ContactSection />
    </>
  );
}

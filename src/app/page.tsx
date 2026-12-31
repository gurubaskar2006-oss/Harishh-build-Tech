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
 * 11. Contact & Quick Enquiry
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

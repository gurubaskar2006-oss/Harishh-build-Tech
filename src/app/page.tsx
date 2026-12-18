import { HeroSection } from "@/components/home/HeroSection";
import { BrandIntroSection } from "@/components/home/BrandIntroSection";
import { ProfessionalMembershipsSection } from "@/components/home/ProfessionalMembershipsSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { WaterproofingSection } from "@/components/home/WaterproofingSection";
import { InteriorWorksSection } from "@/components/home/InteriorWorksSection";
import { ExteriorWorksSection } from "@/components/home/ExteriorWorksSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ProjectShowcaseSection } from "@/components/home/ProjectShowcaseSection";
import { ClientReferencesSection } from "@/components/home/ClientReferencesSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntroSection />
      <ProfessionalMembershipsSection />
      <CapabilitiesSection />
      <WaterproofingSection />
      <InteriorWorksSection />
      <ExteriorWorksSection />
      <ProcessSection />
      <ProjectShowcaseSection />
      <ClientReferencesSection />
      <WhyChooseUsSection />
      <ContactSection />
    </>
  );
}

import { HeroSection } from "@/components/home/HeroSection";
import { BrandIntroSection } from "@/components/home/BrandIntroSection";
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
      <CapabilitiesSection />
      <WaterproofingSection />
      <InteriorWorksSection />
      <ExteriorWorksSection />
      <ProcessSection />
      <ProjectShowcaseSection maxItems={6} />
      <ClientReferencesSection />
      <WhyChooseUsSection />
      <ContactSection />
    </>
  );
}

import { HeroSection } from "@/components/home/HeroSection";
import { BrandIntroSection } from "@/components/home/BrandIntroSection";
import { ProfessionalMembershipsSection } from "@/components/home/ProfessionalMembershipsSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { ExteriorWorksSection } from "@/components/home/ExteriorWorksSection";
import { InteriorWorksSection } from "@/components/home/InteriorWorksSection";
import { WaterproofingSection } from "@/components/home/WaterproofingSection";
import { RoadmapConnector } from "@/components/home/RoadmapConnector";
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

      {/* 3-Stage Specialist Roadmap: Exterior → Interior → Waterproofing */}
      <ExteriorWorksSection />
      <RoadmapConnector
        fromStep="01"
        fromLabel="Exterior Works"
        toStep="02"
        toLabel="Interior Works"
        direction="right"
        theme="dark-to-light"
      />
      <InteriorWorksSection />
      <RoadmapConnector
        fromStep="02"
        fromLabel="Interior Works"
        toStep="03"
        toLabel="Waterproofing"
        direction="left"
        theme="light-to-blueprint"
      />
      <WaterproofingSection />

      <ProcessSection />
      <ProjectShowcaseSection initialCount={8} />
      <ClientReferencesSection />
      <WhyChooseUsSection />
      <ContactSection />
    </>
  );
}

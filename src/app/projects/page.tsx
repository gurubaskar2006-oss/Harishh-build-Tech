import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { ProjectShowcaseSection } from "@/components/home/ProjectShowcaseSection";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Projects | HARISHH BUILD TECH",
  description:
    "Completed residential, commercial, industrial, interior, waterproofing, and structural repair projects by HARISHH BUILD TECH across Tamil Nadu.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        eyebrow="PROJECT PORTFOLIO"
        title="Completed Civil, Interior &amp; Waterproofing Works."
        description="Real residential buildings, healthcare and commercial clinics, industrial epoxy and hot-top flooring, and structural repairs executed across Dindigul, Coimbatore, Tiruppur, Hosur, and Tamil Nadu."
      />
      <ProjectShowcaseSection />
      <ContactSection />
    </>
  );
}

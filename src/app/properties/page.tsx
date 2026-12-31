import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { PropertiesSection } from "@/components/home/PropertiesSection";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Properties for Sale | HARISHH BUILD TECH",
  description:
    "Explore featured residential properties by HARISHH BUILD TECH in Dindigul, Tamil Nadu. Confirm availability and book a site visit.",
  alternates: { canonical: "/properties" },
};

export default function PropertiesPage() {
  return (
    <>
      <PageBanner
        eyebrow="PROPERTIES FOR SALE"
        title="Residential Properties in Dindigul."
        description="View verified property specifications and contact our office directly to confirm current availability and book a site visit."
      />
      <PropertiesSection />
      <ContactSection />
    </>
  );
}

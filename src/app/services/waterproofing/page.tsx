import type { Metadata } from "next";
import { WaterproofingPageView } from "@/components/waterproofing/WaterproofingPageView";
import { getServiceBySlug } from "@/config/services";

const service = getServiceBySlug("waterproofing");

export const metadata: Metadata = service
  ? {
      title: service.seo.title,
      description: service.seo.description,
      alternates: { canonical: "/services/waterproofing" },
    }
  : {
      title: "Waterproofing Division | HARISHH BUILD TECH",
    };

export default function WaterproofingPage() {
  return <WaterproofingPageView />;
}

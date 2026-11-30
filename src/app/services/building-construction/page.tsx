import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getServiceBySlug } from "@/config/services";

const service = getServiceBySlug("building-construction");

export const metadata: Metadata = service
  ? {
      title: service.seo.title,
      description: service.seo.description,
      alternates: { canonical: "/services/building-construction" },
    }
  : {};

export default function BuildingConstructionPage() {
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}

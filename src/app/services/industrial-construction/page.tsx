import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getServiceBySlug } from "@/config/services";

const service = getServiceBySlug("industrial-construction");

export const metadata: Metadata = service
  ? {
      title: service.seo.title,
      description: service.seo.description,
      alternates: { canonical: "/services/industrial-construction" },
    }
  : {};

export default function IndustrialConstructionPage() {
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}

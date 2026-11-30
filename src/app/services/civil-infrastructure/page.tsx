import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getServiceBySlug } from "@/config/services";

const service = getServiceBySlug("civil-infrastructure");

export const metadata: Metadata = service
  ? {
      title: service.seo.title,
      description: service.seo.description,
      alternates: { canonical: "/services/civil-infrastructure" },
    }
  : {};

export default function CivilInfrastructurePage() {
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}

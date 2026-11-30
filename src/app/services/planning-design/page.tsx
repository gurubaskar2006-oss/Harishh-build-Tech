import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getServiceBySlug } from "@/config/services";

const service = getServiceBySlug("planning-design");

export const metadata: Metadata = service
  ? {
      title: service.seo.title,
      description: service.seo.description,
      alternates: { canonical: "/services/planning-design" },
    }
  : {};

export default function PlanningDesignPage() {
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}

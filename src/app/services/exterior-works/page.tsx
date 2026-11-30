import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getServiceBySlug } from "@/config/services";

const service = getServiceBySlug("exterior-works");

export const metadata: Metadata = service
  ? {
      title: service.seo.title,
      description: service.seo.description,
      alternates: { canonical: "/services/exterior-works" },
    }
  : {};

export default function ExteriorWorksPage() {
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}

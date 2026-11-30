import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { getServiceBySlug } from "@/config/services";

const service = getServiceBySlug("interior-works");

export const metadata: Metadata = service
  ? {
      title: service.seo.title,
      description: service.seo.description,
      alternates: { canonical: "/services/interior-works" },
    }
  : {};

export default function InteriorWorksPage() {
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}

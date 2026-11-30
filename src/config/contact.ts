import type { ContactConfig } from "@/types/architecture";
import { siteConfig } from "@/config/site";

export const contactConfig: ContactConfig = {
  phoneDisplay: "+91 97877 43487",
  phoneHref: "tel:+919787743487",
  whatsappNumber: "919787743487",
  email: "harishtech.sivamani@gmail.com",
  addressLines: [
    "No. 7A, MP Illam,",
    "Near Venkateshwara Lodge,",
    "Head Post Office Road,",
    "Dindigul – 624001,",
    "Tamil Nadu, India.",
  ],
  fullAddress:
    "No. 7A, MP Illam, Near Venkateshwara Lodge, Head Post Office Road, Dindigul – 624001, Tamil Nadu, India",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=No.+7A+MP+Illam+Near+Venkateshwara+Lodge+Head+Post+Office+Road+Dindigul+624001+Tamil+Nadu+India",
  socialLinks: {
    instagram: null,
    linkedin: null,
    youtube: null,
  },
  isPlaceholderConfig: false,
};

export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  description: string;
}

export function formatEnquiryMessage(payload: EnquiryPayload): string {
  return [
    `Hello ${siteConfig.brandName},`,
    "",
    "I would like to discuss a project enquiry:",
    `• Name: ${payload.name}`,
    `• Email: ${payload.email}`,
    `• Phone: ${payload.phone}`,
    `• Project Type: ${payload.projectType}`,
    `• Location: ${payload.location}`,
    `• Project Brief: ${payload.description}`,
  ].join("\n");
}

export function buildWhatsAppEnquiryUrl(payload: EnquiryPayload): string {
  const digits = contactConfig.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(formatEnquiryMessage(payload));
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildMailtoEnquiryUrl(payload: EnquiryPayload): string {
  const subject = encodeURIComponent(
    `${siteConfig.brandName} Project Enquiry — ${payload.projectType} (${payload.name})`
  );
  const body = encodeURIComponent(formatEnquiryMessage(payload));
  return `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
}

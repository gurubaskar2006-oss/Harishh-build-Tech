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
    "https://www.google.com/maps/place/10%C2%B021'41.6%22N+77%C2%B058'52.7%22E/@10.3615405,77.9813041,17z/data=!3m1!4b1!4m4!3m3!8m2!3d10.3615405!4d77.9813041?entry=ttu",
  socialLinks: {
    instagram: "https://www.instagram.com/harishh_build_tech/",
    linkedin: null,
    youtube: "https://youtube.com/@harishhbuildtechsoumiyaconstru?si=9HgJGrMLzoRdjf23",
  },
  isPlaceholderConfig: false,
};

export const additionalContactNumbers = {
  phoneDisplay: "+91 97877 43431",
  phoneHref: "tel:+919787743431",
  landlineDisplay: "0451 4069530",
  landlineHref: "tel:04514069530",
  facebookUrl: "https://www.facebook.com/share/1NSKnUxmBD/",
  instagramUrl: "https://www.instagram.com/harishh_build_tech/",
  youtubeUrl: "https://youtube.com/@harishhbuildtechsoumiyaconstru?si=9HgJGrMLzoRdjf23",
};

export interface EnquiryPayload {
  name: string;
  email?: string;
  phone: string;
  projectType: string;
  location: string;
  description?: string;
}

export function formatEnquiryMessage(payload: EnquiryPayload): string {
  const lines = [
    `Hello ${siteConfig.brandName},`,
    "",
    "I would like to submit an enquiry:",
    `• Name: ${payload.name}`,
    `• Mobile: ${payload.phone}`,
    `• Site Location: ${payload.location}`,
    `• Service / Interest: ${payload.projectType}`,
  ];
  if (payload.email?.trim()) {
    lines.push(`• Email: ${payload.email.trim()}`);
  }
  if (payload.description?.trim()) {
    lines.push(`• Details: ${payload.description.trim()}`);
  }
  return lines.join("\n");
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

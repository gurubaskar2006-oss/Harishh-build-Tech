import { SITE_URL, OG_IMAGE_PATH, siteConfig } from "@/config/site";
import { additionalContactNumbers, contactConfig } from "@/config/contact";

export const ENTITY_IDS = {
  organization: `${SITE_URL}/#organization`,
  localBusiness: `${SITE_URL}/#localbusiness`,
  website: `${SITE_URL}/#website`,
} as const;

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildRootJsonLd() {
  const sameAs = [
    additionalContactNumbers.instagramUrl,
    additionalContactNumbers.facebookUrl,
    additionalContactNumbers.youtubeUrl,
  ].filter(Boolean);

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ENTITY_IDS.organization,
    name: siteConfig.brandName,
    alternateName: ["Soumiya Constructions", "Harishh Build Tech & Soumiya Constructions"],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}${OG_IMAGE_PATH}`,
    foundingDate: "2001",
    description: siteConfig.description,
    telephone: contactConfig.phoneDisplay,
    email: contactConfig.email,
    sameAs,
    memberOf: {
      "@type": "Organization",
      name: "Builders Association of India (BAI)",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: contactConfig.phoneDisplay,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Tamil"],
      },
      {
        "@type": "ContactPoint",
        telephone: additionalContactNumbers.phoneDisplay,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Tamil"],
      },
    ],
  };

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": ENTITY_IDS.localBusiness,
    name: siteConfig.brandName,
    alternateName: "Soumiya Constructions",
    parentOrganization: { "@id": ENTITY_IDS.organization },
    url: SITE_URL,
    image: `${SITE_URL}${OG_IMAGE_PATH}`,
    logo: `${SITE_URL}/icon-512.png`,
    telephone: contactConfig.phoneDisplay,
    email: contactConfig.email,
    description: siteConfig.description,
    foundingDate: "2001",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "No. 7A, MP Illam, Near Venkateshwara Lodge, Head Post Office Road",
      addressLocality: "Dindigul",
      addressRegion: "Tamil Nadu",
      postalCode: "624001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 10.3615405,
      longitude: 77.9813041,
    },
    hasMap: contactConfig.googleMapsUrl,
    areaServed: [
      {
        "@type": "City",
        name: "Dindigul",
      },
      {
        "@type": "AdministrativeArea",
        name: "Dindigul District, Tamil Nadu",
      },
    ],
    sameAs,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ENTITY_IDS.website,
    name: siteConfig.brandName,
    alternateName: "Harishh Build Tech & Soumiya Constructions",
    url: SITE_URL,
    description: siteConfig.description,
    publisher: { "@id": ENTITY_IDS.organization },
    inLanguage: "en-IN",
  };

  return [organization, localBusiness, website];
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function buildServiceJsonLd(opts: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: opts.url.startsWith("http") ? opts.url : `${SITE_URL}${opts.url}`,
    image: opts.image
      ? opts.image.startsWith("http")
        ? opts.image
        : `${SITE_URL}${opts.image}`
      : `${SITE_URL}${OG_IMAGE_PATH}`,
    provider: { "@id": ENTITY_IDS.localBusiness },
    areaServed: {
      "@type": "City",
      name: "Dindigul",
    },
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

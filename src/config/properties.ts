export interface PropertyListing {
  slug: string;
  name: string;
  location: string;
  plotArea: string;
  builtUpArea: string;
  coverImage: string;
  imageAlt: string;
  isIllustrativeImage: boolean;
  availabilityStatus: "Pending Confirmation" | "Available" | "Reserved" | "Sold";
  summary: string;
  description: string;
  gallery: Array<{ src: string; alt: string; label: string }>;
  seo: {
    title: string;
    description: string;
  };
}

/**
 * Reusable property listings catalog.
 * Note: Pricing, amenities, bedroom counts, and final availability are intentionally
 * omitted until explicitly confirmed by the client.
 */
export const propertyListings: PropertyListing[] = [
  {
    slug: "sr-homes-plot-39",
    name: "SR HOMES — Plot No. 39",
    location: "Near RVS College, Dindigul",
    plotArea: "1,500 sq.ft",
    builtUpArea: "1,228 sq.ft",
    coverImage: "/images/platinum-3d/building-3-1.jpg",
    imageAlt:
      "Illustrative architectural elevation preview for SR HOMES Plot No. 39, Near RVS College, Dindigul",
    isIllustrativeImage: true,
    availabilityStatus: "Pending Confirmation",
    summary:
      "Dedicated residential property listing located near RVS College, Dindigul. Contact our office to confirm current availability, site visit slots, and final approved drawings.",
    description:
      "SR HOMES (Plot No. 39) is situated near RVS College in Dindigul, Tamil Nadu, with a plot area of 1,500 sq.ft and a built-up area of 1,228 sq.ft. Reach out to HARISHH BUILD TECH directly via enquiry, WhatsApp, or phone to schedule a site visit and verify current availability.",
    gallery: [
      {
        src: "/images/platinum-3d/building-3-1.jpg",
        alt: "Illustrative exterior elevation view (pending final approved site photo)",
        label: "Illustrative Exterior Elevation",
      },
    ],
    seo: {
      title: "SR HOMES — Plot No. 39, Dindigul | HARISHH BUILD TECH",
      description:
        "SR HOMES Plot No. 39 near RVS College, Dindigul. Plot area: 1,500 sq.ft, built-up area: 1,228 sq.ft. Book a site visit with HARISHH BUILD TECH.",
    },
  },
];

export function getPropertyBySlug(slug: string): PropertyListing | undefined {
  return propertyListings.find((item) => item.slug === slug);
}

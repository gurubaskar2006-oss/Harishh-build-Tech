import type { SequenceAsset, SiteConfig } from "@/types/architecture";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://www.harishhbuildtech.com";

/**
 * Only production deployments may be indexed by search engines.
 * Preview/branch deployments automatically emit noindex headers & directives
 * to prevent duplicate-content indexing across Vercel URLs.
 */
export const IS_PRODUCTION_INDEXABLE =
  process.env.VERCEL_ENV === "production" ||
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const OG_IMAGE_PATH = "/og-image.png";

export const SEQUENCES: Record<"hero" | "exterior" | "interior", SequenceAsset> = {
  hero: {
    id: "hero",
    basePath: "/sequences/hero",
    frameCount: 79,
    poster: "/images/posters/hero-poster.jpg",
    startPoster: "/images/architectural/hero-blueprint-still.jpg",
    alt: "HARISHH BUILD TECH conceptual architectural blueprint elevation transforming into a completed contemporary residence",
    aspectRatio: "16/9",
    stages: [
      { threshold: 0, label: "Architectural Blueprint" },
      { threshold: 0.35, label: "Structural Framing" },
      { threshold: 0.72, label: "Built Reality" },
    ],
  },
  exterior: {
    id: "exterior",
    basePath: "/sequences/exterior",
    frameCount: 79,
    poster: "/images/posters/exterior-poster.jpg",
    startPoster: "/images/architectural/exterior-elevation-still.jpg",
    alt: "HARISHH BUILD TECH conceptual exterior elevation wireframe transforming into a completed stone and timber residence",
    aspectRatio: "16/9",
    stages: [
      { threshold: 0, label: "Elevation Grid" },
      { threshold: 0.38, label: "Facade Cladding" },
      { threshold: 0.75, label: "Dusk Illumination" },
    ],
  },
  interior: {
    id: "interior",
    basePath: "/sequences/interior",
    frameCount: 79,
    poster: "/images/posters/interior-poster.jpg",
    startPoster: "/images/architectural/interior-plan-still.jpg",
    alt: "HARISHH BUILD TECH conceptual interior floor plan descending into a double-height living room",
    aspectRatio: "16/9",
    stages: [
      { threshold: 0, label: "Spatial Floor Plan" },
      { threshold: 0.38, label: "Volume & Joinery" },
      { threshold: 0.75, label: "Finished Living Space" },
    ],
  },
};

export const siteConfig: SiteConfig = {
  brandName: "HARISHH BUILD TECH",
  shortBrand: "HBT",
  tagline: "Building Strength. Delivering Trust.",
  conceptTagline: "From Blueprint to Reality.",
  description:
    "HARISHH BUILD TECH is a civil engineering, building construction, and specialist waterproofing company based in Dindigul, Tamil Nadu, established in 2001 with over 20 years of experience across residential, commercial, and industrial projects.",
  establishedYear: 2001,
  baiMembership: "Long-term member of the Builders Association of India (BAI)",
  logoPath: "/favicon.svg",
  domain: SITE_URL,
  unconfirmedDomains: {
    civilProfile: "www.harishhbuildtech.in",
    waterproofingProfile: "www.harishbuildtech.in",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
      label: "Services",
      href: "/services",
      children: [
        {
          label: "All Services",
          href: "/services",
          description:
            "Civil engineering, building construction, and specialist waterproofing divisions.",
        },
        {
          label: "Building Construction",
          href: "/services/building-construction",
          description:
            "Residential, commercial, industrial, RCC framed structures, and turnkey solutions.",
        },
        {
          label: "Specialist Waterproofing",
          href: "/services/waterproofing",
          description:
            "Terrace, roof, water tank, epoxy & hot-top flooring, micro-concrete, and carbon fibre systems.",
        },
        {
          label: "Structural & Renovation",
          href: "/services/structural-renovation",
          description:
            "Structural strengthening, retrofitting, modernization, and finishing works.",
        },
        {
          label: "Civil Infrastructure",
          href: "/services/civil-infrastructure",
          description:
            "Compound walls, paving, landscaping, roads, drainage, and rainwater harvesting.",
        },
        {
          label: "Industrial Construction",
          href: "/services/industrial-construction",
          description:
            "Factory sheds, warehouses, machine foundations, and heavy-duty flooring.",
        },
        {
          label: "Interior Works",
          href: "/services/interior-works",
          description:
            "Modular kitchens, TV units, living rooms, wardrobes, and interior finishing.",
        },
        {
          label: "Exterior Works",
          href: "/services/exterior-works",
          description:
            "Elevations, facades, vertical gardens, pergolas, and exterior finishing.",
        },
      ],
    },
    { label: "Waterproofing", href: "/services/waterproofing" },
    { label: "Projects", href: "/projects" },
    { label: "Properties", href: "/properties" },
    { label: "Contact", href: "/contact" },
  ],
};

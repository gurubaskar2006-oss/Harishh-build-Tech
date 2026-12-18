export type ServiceSlug =
  | "building-construction"
  | "structural-renovation"
  | "civil-infrastructure"
  | "industrial-construction"
  | "allied-services"
  | "waterproofing"
  | "interior-works"
  | "exterior-works"
  | "planning-design"
  | "construction"
  | "renovation";

export type ServiceDivision =
  | "Civil Engineering & Construction"
  | "Specialist Waterproofing Services"
  | "Architectural & Interior Showcase";

export type ProjectCategory = "Silver" | "Gold" | "Platinum" | "Waterproofing";

export type ProjectDiscipline =
  | "Residential"
  | "Commercial"
  | "Industrial"
  | "Interiors"
  | "Waterproofing"
  | "Structural Repairs"
  | "Infrastructure";

export interface NavChild {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface SequenceStageLabel {
  threshold: number;
  label: string;
}

export interface SequenceAsset {
  id: "hero" | "exterior" | "interior";
  basePath: string;
  frameCount: number;
  poster: string;
  startPoster: string;
  alt: string;
  aspectRatio: "16/9";
  stages: SequenceStageLabel[];
}

export interface ServiceItem {
  slug: ServiceSlug;
  division: ServiceDivision;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  overview: string;
  approach: string[];
  deliverables: string[];
  materialsAndFocus: string[];
  heroImage: string;
  secondaryImage: string;
  sequence?: SequenceAsset;
  seo: {
    title: string;
    description: string;
  };
}

export interface PortfolioProject {
  slug: string;
  code: string;
  title: string;
  category: ProjectCategory;
  discipline: ProjectDiscipline;
  location: string;
  clientReference?: string;
  sourceProfile: "Civil Profile" | "Waterproofing Profile";
  summary: string;
  narrative: string;
  scopeHighlights: string[];
  coverImage: string;
  secondaryImage?: string;
  platinumModelId?: string;
  beforeAfter?: {
    beforeImage: string;
    afterImage: string;
    label: string;
  };
  seo: {
    title: string;
    description: string;
  };
}

export interface ProcessStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverableNote: string;
}

export interface ClientReference {
  name: string;
  location?: string;
  sector: string;
}

export interface PendingMetric {
  label: string;
  value: string;
  source: string;
  status: "pending_client_confirmation";
  published: false;
}

export interface SiteConfig {
  brandName: string;
  shortBrand: string;
  tagline: string;
  conceptTagline: string;
  description: string;
  establishedYear: number;
  baiMembership: string;
  logoPath: string;
  domain: string;
  unconfirmedDomains: {
    civilProfile: string;
    waterproofingProfile: string;
  };
  navigation: NavItem[];
}

export interface ContactConfig {
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  addressLines: string[];
  fullAddress: string;
  googleMapsUrl: string;
  socialLinks: {
    instagram: string | null;
    linkedin: string | null;
    youtube: string | null;
  };
  isPlaceholderConfig: boolean;
}

export interface CoreServiceCard {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

export const coreServicesCards: CoreServiceCard[] = [
  {
    id: "building-construction",
    number: "01",
    title: "Building Construction",
    description:
      "Residential, commercial, and industrial RCC framed structures with turnkey execution.",
    image: "/images/platinum-3d/building-3-1.jpg",
    imageAlt: "Building construction residential villa by HARISHH BUILD TECH",
    href: "/services/building-construction",
  },
  {
    id: "interior-design",
    number: "02",
    title: "Interior Design",
    description:
      "Modular kitchens, living rooms, wardrobes, TV units, false ceilings, and finishing.",
    image: "/images/projects/civil/living-room-vk-nagar.jpg",
    imageAlt: "Interior design living room at VK Nagar by HARISHH BUILD TECH",
    href: "/services/interior-works",
  },
  {
    id: "waterproofing",
    number: "03",
    title: "Waterproofing",
    description:
      "Terrace, roof, sump, bathroom, and apartment seepage protection systems.",
    image: "/images/projects/waterproofing/ssm-mill-hot-top-flooring.jpg",
    imageAlt: "Specialist waterproofing and industrial flooring at SSM Mill",
    href: "/services/waterproofing",
  },
  {
    id: "exterior-works",
    number: "04",
    title: "Exterior Works",
    description:
      "Contemporary elevations, stone cladding, pergolas, vertical gardens, and facades.",
    image: "/images/projects/civil/vertical-garden-pergola-vk-nagar.jpg",
    imageAlt: "Exterior vertical garden and pergola structure at VK Nagar",
    href: "/services/exterior-works",
  },
  {
    id: "structural-repair",
    number: "05",
    title: "Structural Repair",
    description:
      "Micro-concrete rehabilitation, carbon fibre reinforcement, grouting, and retrofitting.",
    image: "/images/projects/waterproofing/lmw-coimbatore-micro-concrete.jpg",
    imageAlt: "Micro-concrete structural repair at LMW Coimbatore",
    href: "/services/structural-renovation",
  },
  {
    id: "industrial-works",
    number: "06",
    title: "Industrial Works",
    description:
      "Factory floors, food-grade epoxy, hot-top screeds, warehouses, and plant maintenance.",
    image: "/images/projects/waterproofing/craftsman-hot-top-arasur.jpg",
    imageAlt: "Industrial hot-top flooring at Craftsman Automation Arasur",
    href: "/services/industrial-construction",
  },
];

export interface SignatureProjectCard {
  tier: "SILVER" | "GOLD" | "PLATINUM";
  title: string;
  location: string;
  summary: string;
  image: string;
  imageAlt: string;
  href: string;
}

export const signatureProjects: SignatureProjectCard[] = [
  {
    tier: "SILVER",
    title: "Residential Building — Chettinayakanpatti",
    location: "Chettinayakanpatti, Dindigul",
    summary:
      "Quality RCC residential construction built for durability and everyday comfort.",
    image: "/images/projects/civil/chettinayakanpatti-building.jpg",
    imageAlt: "Silver tier residential building at Chettinayakanpatti",
    href: "/projects/chettinayakanpatti-building",
  },
  {
    tier: "GOLD",
    title: "Terracotta & Pergola Villa",
    location: "Dindigul, Tamil Nadu",
    summary:
      "Multi-level elevation combining stone cladding, timber soffits, and tailored finishes.",
    image: "/images/platinum-3d/building-2-1.jpg",
    imageAlt: "Gold tier contemporary terracotta and pergola residence",
    href: "/projects/platinum-terracotta-pergola-villa",
  },
  {
    tier: "PLATINUM",
    title: "Curved Balcony Luxury Villa",
    location: "Tamil Nadu",
    summary:
      "Signature architectural residence with sculpted balcony frame and 3D visualization.",
    image: "/images/platinum-3d/building-1-1.jpg",
    imageAlt: "Platinum tier curved balcony luxury villa",
    href: "/projects/platinum-curved-balcony-villa",
  },
];

export interface JourneyStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  statusNote: string;
  isPlaceholder?: boolean;
}

export const constructionJourneyStages: JourneyStage[] = [
  {
    number: "01",
    title: "Planning",
    subtitle: "Drawings & Site Assessment",
    description:
      "Architectural layouts, soil checks, structural coordination, and project scheduling before ground work begins.",
    image: "/images/architectural/hero-blueprint-still.jpg",
    imageAlt: "Architectural blueprint elevation planning illustration",
    statusNote: "Illustrative visual — single-project photo pending client approval",
    isPlaceholder: true,
  },
  {
    number: "02",
    title: "Foundation",
    subtitle: "Excavation & Footing Systems",
    description:
      "Precision excavation, PCC beds, steel reinforcement cages, and engineered footing execution.",
    image: "/images/projects/waterproofing/lmw-coimbatore-micro-concrete.jpg",
    imageAlt: "Reinforcement and structural concrete stage reference",
    statusNote: "Illustrative reference — same-project foundation photo pending",
    isPlaceholder: true,
  },
  {
    number: "03",
    title: "RCC Structure",
    subtitle: "Columns, Beams & Slabs",
    description:
      "Stage-wise shuttering, reinforcement checks, concrete pouring, and curing supervision for structural integrity.",
    image: "/images/projects/waterproofing/structural-repair-micro-concrete.jpg",
    imageAlt: "RCC structural execution reference",
    statusNote: "Illustrative reference — same-project RCC photo pending",
    isPlaceholder: true,
  },
  {
    number: "04",
    title: "Brickwork",
    subtitle: "Masonry & Wall Alignment",
    description:
      "Accurate wall layout, lintels, window openings, and concealed service routing across all floors.",
    image: "/images/architectural/exterior-elevation-still.jpg",
    imageAlt: "Masonry and elevation grid placeholder — actual site photo pending",
    statusNote: "Actual brickwork site photo requested from client",
    isPlaceholder: true,
  },
  {
    number: "05",
    title: "Finishing",
    subtitle: "Interiors, Waterproofing & Elevation",
    description:
      "Plastering, waterproofing coats, flooring, modular joinery, painting, lighting, and facade finishes.",
    image: "/images/projects/civil/modular-kitchen-dindigul.jpg",
    imageAlt: "Interior modular kitchen finishing work in Dindigul",
    statusNote: "Approved HBT finishing photograph",
  },
  {
    number: "06",
    title: "Handover",
    subtitle: "Inspection & Keys Delivered",
    description:
      "Final quality walkthrough covering structural finishes, plumbing, electrical, and waterproofing integrity.",
    image: "/images/projects/civil/chettinayakanpatti-building.jpg",
    imageAlt: "Completed residential handover at Chettinayakanpatti",
    statusNote: "Completed HBT project photograph",
  },
];

export type InteriorCategory =
  | "All"
  | "Living Room"
  | "Modular Kitchen"
  | "Bedroom"
  | "Wardrobe"
  | "TV Unit"
  | "False Ceiling"
  | "Commercial Interiors";

export const INTERIOR_CATEGORIES: InteriorCategory[] = [
  "All",
  "Living Room",
  "Modular Kitchen",
  "Bedroom",
  "Wardrobe",
  "TV Unit",
  "False Ceiling",
  "Commercial Interiors",
];

export interface InteriorGalleryItem {
  id: string;
  category: Exclude<InteriorCategory, "All">;
  title: string;
  location: string;
  image: string;
  alt: string;
  isIllustrative?: boolean;
}

export const interiorGalleryItems: InteriorGalleryItem[] = [
  {
    id: "living-vk-nagar",
    category: "Living Room",
    title: "Living Room Interior",
    location: "VK Nagar, Dindigul",
    image: "/images/projects/civil/living-room-vk-nagar.jpg",
    alt: "Living room interior at VK Nagar, Dindigul by HARISHH BUILD TECH",
  },
  {
    id: "kitchen-dindigul",
    category: "Modular Kitchen",
    title: "Modular Kitchen",
    location: "Dindigul, Tamil Nadu",
    image: "/images/projects/civil/modular-kitchen-dindigul.jpg",
    alt: "Modular kitchen installation in Dindigul by HARISHH BUILD TECH",
  },
  {
    id: "tv-unit-dindigul",
    category: "TV Unit",
    title: "Custom TV Unit & Media Wall",
    location: "Dindigul, Tamil Nadu",
    image: "/images/projects/civil/tv-unit-dindigul.jpg",
    alt: "Custom TV unit joinery in Dindigul by HARISHH BUILD TECH",
  },
  {
    id: "commercial-clinic",
    category: "Commercial Interiors",
    title: "Bhanumathi Clinic Interiors",
    location: "Dindigul, Tamil Nadu",
    image: "/images/projects/civil/bhanumathi-clinic-dindigul.jpg",
    alt: "Commercial healthcare clinic interior at Dindigul",
  },
  {
    id: "interior-plan-concept",
    category: "False Ceiling",
    title: "Lighting & Spatial Ceiling Concept",
    location: "Illustrative Preview",
    image: "/images/architectural/interior-transition-still.jpg",
    alt: "Illustrative interior spatial and ceiling concept",
    isIllustrative: true,
  },
];

export interface WaterproofingComparisonCase {
  id: string;
  category:
    | "Terrace Waterproofing"
    | "Bathroom Waterproofing"
    | "Sump Waterproofing"
    | "Beam Repair"
    | "Concrete Repair"
    | "Industrial Flooring";
  title: string;
  location: string;
  problem: string;
  treatment: string;
  result: string;
  beforeImage?: string;
  afterImage: string;
  afterAlt: string;
  isVerifiedPair: boolean;
}

export const waterproofingComparisonCases: WaterproofingComparisonCase[] = [
  {
    id: "concrete-repair-oddanchatram",
    category: "Concrete Repair",
    title: "Government School Grout & Concrete Restoration",
    location: "Oddanchatram, Tamil Nadu",
    problem:
      "Visible seepage damage, surface cracking, and deteriorated masonry/concrete zones.",
    treatment:
      "Systematic crack routing, structural grouting, and protective surface restoration.",
    result:
      "Active leakage arrested and slab surfaces sealed for long-term durability.",
    beforeImage: "/images/projects/waterproofing/govt-school-oddanchatram-before.jpg",
    afterImage: "/images/projects/waterproofing/govt-school-oddanchatram-after.jpg",
    afterAlt: "Restored concrete and grout finish at Government School Oddanchatram",
    isVerifiedPair: true,
  },
  {
    id: "industrial-flooring-ssm",
    category: "Industrial Flooring",
    title: "SSM Mill Self-Levelling Hot-Top Flooring",
    location: "Dindigul, Tamil Nadu",
    problem: "Worn and pitted concrete aisles inside an active textile spinning floor.",
    treatment: "Self-levelling Hot-Top screed (5mm–10mm thickness) over prepared concrete.",
    result: "Smooth, dust-free, abrasion-resistant industrial aisle finish.",
    afterImage: "/images/projects/waterproofing/ssm-mill-hot-top-flooring.jpg",
    afterAlt: "Hot-top industrial flooring at SSM Mill Dindigul",
    isVerifiedPair: false,
  },
  {
    id: "beam-repair-lmw",
    category: "Beam Repair",
    title: "LMW Micro-Concrete Structural Rehabilitation",
    location: "Coimbatore, Tamil Nadu",
    problem: "Damaged industrial concrete beams and exposed reinforcement steel.",
    treatment:
      "Chipped loose concrete, cleaned/primed rebar, and poured non-shrink micro-concrete.",
    result: "Structural profile restored and reinforcement protected from corrosion.",
    afterImage: "/images/projects/waterproofing/lmw-coimbatore-micro-concrete.jpg",
    afterAlt: "Micro-concrete beam repair at LMW Coimbatore",
    isVerifiedPair: false,
  },
  {
    id: "terrace-wp-gutter",
    category: "Terrace Waterproofing",
    title: "Terrace & Rainwater Gutter Waterproofing",
    location: "Craftsman Automation",
    problem: "Rainwater gutter ponding and potential seepage into working bays below.",
    treatment:
      "Flexible elastomeric waterproofing barrier and joint/outlet sealing system.",
    result: "Continuous moisture defense against monsoon overflow.",
    afterImage: "/images/projects/waterproofing/craftsman-rainwater-gutter-wp.jpg",
    afterAlt: "Rainwater gutter waterproofing at Craftsman Automation",
    isVerifiedPair: false,
  },
  {
    id: "bathroom-wp-pending",
    category: "Bathroom Waterproofing",
    title: "Sunken Bathroom Waterproofing",
    location: "Approved Before/After Pending",
    problem: "Dampness and downward seepage from wet bathroom slabs.",
    treatment: "Internal sunken slab chemical coating and epoxy tile joint sealing.",
    result: "Before/after photographs awaiting client project approval.",
    afterImage: "/images/projects/waterproofing/kaveri-hospital-hosur-epoxy.jpg",
    afterAlt: "Illustrative wet-area flooring reference — bathroom pair pending",
    isVerifiedPair: false,
  },
  {
    id: "sump-wp-pending",
    category: "Sump Waterproofing",
    title: "Water Tank & Sump Waterproofing",
    location: "Approved Before/After Pending",
    problem: "Groundwater ingress or water loss through tank walls and floor joints.",
    treatment: "Food-safe internal crystalline coating and joint sealing.",
    result: "Before/after photographs awaiting client project approval.",
    afterImage: "/images/projects/waterproofing/carbon-fibre-reinforcement.jpg",
    afterAlt: "Illustrative structural sealing reference — sump pair pending",
    isVerifiedPair: false,
  },
];

export const corporateClientsList = [
  { name: "LMW", fullName: "LMW Group of Companies", location: "Coimbatore" },
  { name: "PSG", fullName: "PSG IMSR & TECH", location: "Coimbatore" },
  { name: "Ramraj Cottons", fullName: "Ramraj Cottons", location: "Tiruppur" },
  {
    name: "Craftsman Automation",
    fullName: "Craftsman Automation Ltd.",
    location: "Coimbatore",
  },
];

export interface TestimonialItem {
  id: string;
  customerName: string;
  projectRef: string;
  feedback: string;
  handoverImage?: string;
  videoUrl?: string;
}

/**
 * Intentionally empty until verified, consented customer feedback is approved by client.
 * Never add fictional reviews, names, or ratings.
 */
export const approvedTestimonials: TestimonialItem[] = [];

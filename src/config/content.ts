import type {
  ClientReference,
  PendingMetric,
  ProcessStage,
} from "@/types/architecture";

export const heroContent = {
  eyebrow: "HARISHH BUILD TECH — EST. 2001 • DINDIGUL, TAMIL NADU",
  headlineLine1: "FROM BLUEPRINT",
  headlineLine2: "TO REALITY.",
  description:
    "Building Strength. Delivering Trust. Civil engineering, residential & industrial construction, and specialist waterproofing across Tamil Nadu.",
  primaryCta: {
    label: "Explore Projects",
    href: "/projects",
  },
  secondaryCta: {
    label: "Discuss Your Project",
    href: "/contact",
  },
};

export const brandIntroContent = {
  label: "01 / ABOUT HARISHH BUILD TECH",
  heading: "Building Strength. Delivering Trust. Since 2001.",
  lead: "Over two decades of civil engineering, building construction, and specialist waterproofing across Tamil Nadu.",
  paragraphs: [
    "HARISHH BUILD TECH is a Civil Engineering and Building Construction Company based in Dindigul, Tamil Nadu, established in 2001. With over 20 years of experience, we have executed residential, commercial, and industrial projects built around quality, reliability, and professionalism.",
    "Our scope spans from architectural planning and structural works to complete turnkey construction solutions and specialized waterproofing—supported by experienced Engineers, Supervisors, and a Skilled Workforce. We are a proud long-term member of the Builders Association of India (BAI).",
  ],
  pillars: [
    {
      code: "01",
      title: "Established 2001",
      text: "Over 20 years of hands-on civil engineering, construction, and waterproofing execution across Tamil Nadu.",
    },
    {
      code: "02",
      title: "Two Specialized Divisions",
      text: "Integrated Civil Engineering & Construction paired with Specialist Waterproofing & Industrial Flooring.",
    },
    {
      code: "03",
      title: "BAI Member Standards",
      text: "Long-term member of the Builders Association of India (BAI), committed to ethical and safe site practices.",
    },
  ],
};

export const missionVisionContent = {
  label: "MISSION & VISION",
  mission: {
    title: "Our Mission",
    quote:
      "To deliver durable, cost-effective, and high-quality construction solutions, ensuring complete customer satisfaction and sustainable development.",
  },
  vision: {
    title: "Our Vision",
    quote:
      "To be recognized as one of Tamil Nadu's most trusted construction companies, known for quality, innovation, and integrity.",
  },
};

export const interiorShowcaseContent = {
  label: "04 / INTERIOR WORKS & FINISHING",
  heading: "Interiors Built for Daily Comfort and Craft.",
  description:
    "From modular kitchens and custom TV units to living room furnishing, false ceilings, tiling, and space optimization—our finishing teams bring clarity and warmth to residential interiors.",
  capabilities: [
    "Living room interior design & furnishing",
    "Modular kitchen design",
    "TV unit & custom joinery",
    "Wardrobes & storage",
    "False ceiling & lighting works",
    "Tiling, flooring & painting",
    "Sunken bathroom waterproofing",
    "Building renovation & modernization",
  ],
  cta: {
    label: "Explore Interior Works",
    href: "/services/interior-works",
  },
};

export const exteriorShowcaseContent = {
  label: "05 / EXTERIOR WORKS & ELEVATIONS",
  heading: "Elevations Engineered for Presence and Weather.",
  description:
    "Residential and commercial elevations combining RCC structural clarity with stone cladding, vertical gardens, pergola structures, compound walls, and protective exterior coatings.",
  capabilities: [
    "Residential & commercial elevations",
    "Exterior finishing & stone cladding",
    "Vertical garden & pergola structures",
    "Compound walls & paving",
    "Terrace & roof waterproofing",
    "Summer cool coating",
    "Exterior renovation & retrofitting",
  ],
  cta: {
    label: "Explore Exterior Works",
    href: "/services/exterior-works",
  },
};

export const constructionPlanningContent = {
  label: "CONSTRUCTION & PLANNING",
  heading: "Where Drawing Board Precision Meets On-Site Craft.",
  description:
    "Our expertise spans from design and RCC structural works to complete turnkey construction solutions—managed by experienced Engineers, Supervisors, and a Skilled Workforce.",
  items: [
    {
      code: "01",
      title: "Planning & Design",
      detail:
        "Architectural layouts, elevation studies, and RCC structural coordination before site mobilization.",
    },
    {
      code: "02",
      title: "RCC & Turnkey Construction",
      detail:
        "Foundation works, RCC framed structures, and design-and-build turnkey delivery for residential, commercial, and industrial buildings.",
    },
    {
      code: "03",
      title: "Waterproofing & Protection",
      detail:
        "Integrated foundation, sunken bathroom, water tank, and terrace waterproofing built into the construction cycle.",
    },
    {
      code: "04",
      title: "Allied Trades & Finishing",
      detail:
        "Coordinated electrical, plumbing, sanitary, painting, tiling, and false ceiling execution.",
    },
  ],
};

export const waterproofingDivisionContent = {
  label: "03 / SPECIALIST WATERPROOFING DIVISION",
  heading: "Protecting Structures From Foundation to Terrace.",
  description:
    "Waterproofing keeps buildings in sound condition for years. Our specialist division serves both new constructions and aging residential, institutional, and industrial structures.",
  services: [
    "Terrace & Roof Waterproofing",
    "Building & Apartment Waterproofing",
    "Water Tank & Sunken Bathroom Waterproofing",
    "Crack Filling & Sealant Works",
    "Epoxy Flooring & Hot-Top Flooring",
    "Epoxy Tile Joint Filling",
    "Summer Cool Coating & Construction Chemicals",
    "Micro-Concrete & Carbon Fibre Reinforcement",
  ],
  process: [
    {
      step: "01",
      title: "Site Inspection",
      detail:
        "Engineers inspect the site to identify visible leaks, moisture ingress, and substrate conditions.",
    },
    {
      step: "02",
      title: "Problem Assessment",
      detail:
        "Tailored diagnosis and treatment strategy accommodating new construction or older building restoration.",
    },
    {
      step: "03",
      title: "Repair & Waterproofing",
      detail:
        "Trained applicators execute terrace, tank, retaining wall, grouting, or industrial flooring systems.",
    },
    {
      step: "04",
      title: "Technical Support",
      detail:
        "Ongoing guidance on economical, functional chemical systems and first-time product usage.",
    },
  ],
};

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "DISCOVERY",
    subtitle: "Site Inspection & Brief",
    description:
      "Understand client requirements, site conditions, structural scope, and project priorities.",
    deliverableNote: "Site Assessment & Project Brief",
  },
  {
    number: "02",
    title: "PLANNING",
    subtitle: "Layouts & Structural Logic",
    description:
      "Develop architectural layouts, RCC structural plans, waterproofing strategies, and execution schedules.",
    deliverableNote: "Working Drawings & Scope Plan",
  },
  {
    number: "03",
    title: "DESIGN",
    subtitle: "Elevations, Interiors & Materials",
    description:
      "Refine facade elevations, modular interiors, construction chemicals, and finishing specifications.",
    deliverableNote: "Material & Finish Specifications",
  },
  {
    number: "04",
    title: "EXECUTION",
    subtitle: "Engineers, Supervisors & Craft",
    description:
      "Execute foundation, RCC, masonry, waterproofing, MEP, and finishing works with precision and safety.",
    deliverableNote: "Supervised Site Execution",
  },
  {
    number: "05",
    title: "COMPLETION",
    subtitle: "Quality Check & Handover",
    description:
      "Final inspection of structural finishes, waterproofing integrity, and utilities prior to handover.",
    deliverableNote: "Verified Project Handover",
  },
];

export const clientReferences: ClientReference[] = [
  { name: "Kodaikanal International School", location: "Kodaikanal", sector: "Education" },
  { name: "Craftsman Automation Ltd.", location: "Coimbatore", sector: "Industrial" },
  { name: "PSG IMSR & TECH", location: "Coimbatore", sector: "Healthcare & Education" },
  { name: "LMW Group of Companies", location: "Coimbatore", sector: "Industrial" },
  { name: "Ramraj Cottons", location: "Tiruppur", sector: "Textiles" },
  { name: "SSM Textiles", location: "Dindigul", sector: "Textiles" },
  { name: "Measure Cutting Tools", location: "Coimbatore", sector: "Industrial" },
  { name: "KPR Mills Ltd.", location: "Coimbatore", sector: "Textiles" },
  { name: "GRD Group of Institutions", location: "Coimbatore", sector: "Education" },
  { name: "Balaji Bavan", location: "Dindigul", sector: "Hospitality" },
  { name: "Eden Gardens", location: "Kodaikanal", sector: "Hospitality / Residential" },
  { name: "Government School", location: "Oddanchatram", sector: "Public Infrastructure" },
  { name: "Christian Hospital", location: "Ambilikkai", sector: "Healthcare" },
];

/**
 * Numerical claims from HBT_WP_PROFILE.pdf kept unpublished until confirmed by client.
 */
export const pendingVerificationMetrics: PendingMetric[] = [
  {
    label: "Completed Projects",
    value: "300+",
    source: "HBT_WP_PROFILE.pdf (Page 6)",
    status: "pending_client_confirmation",
    published: false,
  },
  {
    label: "Satisfied Clients",
    value: "1,500",
    source: "HBT_WP_PROFILE.pdf (Page 6)",
    status: "pending_client_confirmation",
    published: false,
  },
  {
    label: "Technicians",
    value: "30+",
    source: "HBT_WP_PROFILE.pdf (Page 7)",
    status: "pending_client_confirmation",
    published: false,
  },
  {
    label: "Years of Experience (WP Profile)",
    value: "21",
    source: "HBT_WP_PROFILE.pdf (Page 7)",
    status: "pending_client_confirmation",
    published: false,
  },
];

export const whyChooseUsContent = {
  label: "WHY HARISHH BUILD TECH",
  heading: "Built on Two Decades of Civil & Waterproofing Discipline.",
  subtitle:
    "From residential homes to industrial plants and institutional campuses across Tamil Nadu.",
  reasons: [
    {
      title: "Over 20+ Years of Experience",
      description:
        "Established in 2001, bringing proven civil engineering and construction experience across Tamil Nadu.",
    },
    {
      title: "End-to-End Turnkey Execution",
      description:
        "Unified responsibility from design and RCC structural works to interiors, exteriors, and handover.",
    },
    {
      title: "Skilled Engineering & Applicator Teams",
      description:
        "Experienced Engineers, Supervisors, trained waterproofing applicators, and skilled site workforce.",
    },
    {
      title: "Quality Materials & Workmanship",
      description:
        "Durable concrete, construction chemicals, and finishing materials selected for long-term performance.",
    },
    {
      title: "Long-Term BAI Member",
      description:
        "Member of the Builders Association of India (BAI), upholding professional standards and ethical practices.",
    },
    {
      title: "Safety & Clean Site Standards",
      description:
        "Paramount focus on site safety, eco-conscious cleanliness, and reliable technical support.",
    },
  ],
};

export const contactSectionContent = {
  label: "CONTACT HARISHH BUILD TECH",
  heading: "Let's Build Something Enduring.",
  description:
    "Reach our Dindigul office to discuss residential, commercial, or industrial construction, structural repairs, or specialist waterproofing.",
};

export const aboutPageContent = {
  label: "01 / ABOUT HARISHH BUILD TECH",
  heading: "Building Strength. Delivering Trust. Since 2001.",
  intro:
    "HARISHH BUILD TECH is a leading Civil Engineering, Building Construction, and Specialist Waterproofing company based in Dindigul, Tamil Nadu, established in 2001.",
  sections: [
    {
      title: "Two Decades of Civil Construction",
      body: "With over 20 years of experience, we have executed a wide range of residential, commercial, and industrial projects across Tamil Nadu—earning a reputation for quality, reliability, and professionalism.",
    },
    {
      title: "Design, Structural Works & Turnkey Solutions",
      body: "Our expertise spans from architectural planning and RCC structural works to complete turnkey construction solutions, structural retrofitting, and specialist waterproofing. Our team of experienced Engineers, Supervisors, and Skilled Workforce ensures precision, safety, and excellence at every stage.",
    },
    {
      title: "Builders Association of India (BAI) Membership",
      body: "We are proud to be a long-term member of the Builders Association of India (BAI), reinforcing our ongoing commitment to professional engineering standards and ethical business practices.",
    },
  ],
};

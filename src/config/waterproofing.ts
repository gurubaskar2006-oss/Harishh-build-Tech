export interface WaterproofingMindmapNode {
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  angleDeg: number;
  iconName:
    | "building"
    | "layers"
    | "droplets"
    | "wrench"
    | "flask"
    | "grid"
    | "sun"
    | "sparkles";
}

export interface WaterproofingWorkItem {
  id: string;
  number: string;
  category: string;
  title: string;
  location: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  beforeImage?: string;
  beforeAlt?: string;
}

export const waterproofingHeroContent = {
  eyebrow: "HARISHH WATERPROOFING DIVISION",
  heading: "Engineered Protection Against Moisture, Seepage & Wear.",
  subtitle:
    "Explore our complete waterproofing, industrial flooring, and structural restoration ecosystem — sourced directly from our specialist division profile.",
};

/** 8 connected branches from Page 4 of HBT_WP_PROFILE.pdf */
export const waterproofingMindmapNodes: WaterproofingMindmapNode[] = [
  {
    id: "building-wp",
    title: "Building & Apartment Waterproofing",
    shortLabel: "Building & Apartment",
    summary:
      "End-to-end exterior and structural moisture barriers protecting multi-storey residential complexes, apartments, and commercial buildings from seepage and dampness.",
    angleDeg: -90,
    iconName: "building",
  },
  {
    id: "terrace-wp",
    title: "Terrace & Roof Waterproofing",
    shortLabel: "Terrace & Roof",
    summary:
      "Durable chemical membranes, elastomeric coatings, and protective screeds engineered to eliminate ponding leaks and monsoon water ingress on flat and sloped roofs.",
    angleDeg: -45,
    iconName: "layers",
  },
  {
    id: "tank-bathroom-wp",
    title: "Water Tank & Sunken Bathroom Waterproofing",
    shortLabel: "Tank & Sunken Slab",
    summary:
      "Specialized internal coating and sunken slab sealing systems designed for overhead tanks, sumps, and wet bathroom zones before tiling.",
    angleDeg: 0,
    iconName: "droplets",
  },
  {
    id: "crack-filling",
    title: "Crack Filling & Sealant Work",
    shortLabel: "Crack & Sealant",
    summary:
      "Precision routing, epoxy/PU injection grouting, and flexible joint sealants to arrest active structural cracks and expansion-joint leaks.",
    angleDeg: 45,
    iconName: "wrench",
  },
  {
    id: "construction-chemicals",
    title: "Construction Chemicals",
    shortLabel: "Construction Chemicals",
    summary:
      "Technical specification and application of admixtures, bonding agents, repair mortars, grouts, and protective industrial coatings.",
    angleDeg: 90,
    iconName: "flask",
  },
  {
    id: "epoxy-hottop",
    title: "Epoxy Flooring & Hot-Top Flooring",
    shortLabel: "Epoxy & Hot-Top",
    summary:
      "Heavy-duty self-levelling hot-top screeds (5mm–10mm) and food-grade hygienic epoxy flooring built for factories, textile mills, and hospitals.",
    angleDeg: 135,
    iconName: "grid",
  },
  {
    id: "summer-cool",
    title: "Summer Cool Coating",
    shortLabel: "Summer Cool Coating",
    summary:
      "High-reflectivity solar heat-reflective roof coatings that reduce indoor heat gain, lower surface thermal stress, and extend terrace waterproofing life.",
    angleDeg: 180,
    iconName: "sun",
  },
  {
    id: "epoxy-tile-joint",
    title: "Epoxy Tile Joint Filling",
    shortLabel: "Epoxy Tile Grouting",
    summary:
      "Stain-proof, water-impermeable epoxy tile joint grouting ideal for bathrooms, kitchens, swimming decks, and high-hygiene hospital floors.",
    angleDeg: -135,
    iconName: "sparkles",
  },
];

/** Zigzag project gallery from HBT_WP_PROFILE.pdf pages 12–22 */
export const waterproofingWorks: WaterproofingWorkItem[] = [
  {
    id: "ssm-mill-hot-top",
    number: "01",
    category: "Industrial Flooring",
    title: "SL Hot-Top Flooring (5mm–10mm Screed)",
    location: "SSM Mill, Dindigul",
    description:
      "Self-levelling hot-top flooring applied over heavy-traffic industrial mill floors, transforming worn concrete surfaces into seamless, abrasion-resistant working bays.",
    highlights: ["5mm to 10mm screed thickness", "Abrasion-resistant finish", "Seamless heavy-duty surface"],
    image: "/images/projects/waterproofing/ssm-mill-hot-top-flooring.jpg",
    imageAlt: "Self-levelling hot-top flooring at SSM Mill Dindigul",
  },
  {
    id: "kaveri-hospital-epoxy",
    number: "02",
    category: "Healthcare Epoxy",
    title: "Food-Grade Epoxy Flooring",
    location: "Kaveri Hospital, Hosur",
    description:
      "Hygienic, seamless food-grade epoxy floor system engineered for easy sanitation, chemical resistance, and reliable slip safety in clinical environments.",
    highlights: ["Food-grade hygienic finish", "Non-porous & seamless", "Chemical & stain resistant"],
    image: "/images/projects/waterproofing/kaveri-hospital-hosur-epoxy.jpg",
    imageAlt: "Food-grade epoxy flooring at Kaveri Hospital Hosur",
  },
  {
    id: "craftsman-hot-top",
    number: "03",
    category: "Industrial Flooring",
    title: "Craftsman Industrial Hot-Top Flooring",
    location: "Craftsman Automation, Arasur",
    description:
      "High-strength industrial flooring engineered to withstand forklifts, pallet movement, and continuous manufacturing loads without dusting or spalling.",
    highlights: ["High compressive strength", "Dust-free industrial bay", "Long service life"],
    image: "/images/projects/waterproofing/craftsman-hot-top-arasur.jpg",
    imageAlt: "Industrial hot-top flooring at Craftsman Automation Arasur",
  },
  {
    id: "craftsman-gutter-wp",
    number: "04",
    category: "Gutter Waterproofing",
    title: "Waterproofing Work on Rainwater Gutter",
    location: "Craftsman Automation",
    description:
      "Targeted waterproofing membrane and joint sealing across industrial rainwater gutters to prevent overflow seepage into production bays below.",
    highlights: ["Continuous flexible barrier", "UV & weather resistant", "Joint & outlet sealing"],
    image: "/images/projects/waterproofing/craftsman-rainwater-gutter-wp.jpg",
    imageAlt: "Rainwater gutter waterproofing at Craftsman Automation",
  },
  {
    id: "lmw-micro-concrete",
    number: "05",
    category: "Structural Repair",
    title: "Structural Repair Using Micro-Concrete",
    location: "LMW, Coimbatore",
    description:
      "Precision structural rehabilitation using high-strength, free-flowing micro-concrete to restore damaged industrial beams, columns, and concrete sections.",
    highlights: ["Non-shrink high-strength grout", "Restored structural profile", "Corrosion protection"],
    image: "/images/projects/waterproofing/lmw-coimbatore-micro-concrete.jpg",
    imageAlt: "Micro-concrete structural repair work at LMW Coimbatore",
  },
  {
    id: "craftsman-grout",
    number: "06",
    category: "Industrial Grouting",
    title: "Industrial Grout Works",
    location: "Craftsman Automation",
    description:
      "Heavy-duty precision grouting for machinery bases, concrete joints, and industrial slabs requiring stable load transfer and moisture exclusion.",
    highlights: ["Precision void filling", "Dynamic load stability", "Moisture barrier"],
    image: "/images/projects/waterproofing/craftsman-industrial-grout.jpg",
    imageAlt: "Industrial grout works at Craftsman Automation",
  },
  {
    id: "govt-school-grout",
    number: "07",
    category: "Restoration • Before & After",
    title: "Government School Grout Works",
    location: "Oddanchatram",
    description:
      "Complete structural grouting and surface restoration reversing severe seepage damage and cracking across classrooms and structural slabs.",
    highlights: ["Before & after documented", "Active leak arrest", "Long-term slab protection"],
    image: "/images/projects/waterproofing/govt-school-oddanchatram-after.jpg",
    imageAlt: "Government school grout works after restoration at Oddanchatram",
    beforeImage: "/images/projects/waterproofing/govt-school-oddanchatram-before.jpg",
    beforeAlt: "Government school grout works before restoration at Oddanchatram",
  },
  {
    id: "carbon-fibre",
    number: "08",
    category: "Structural Strengthening",
    title: "Carbon Fibre Reinforcement System",
    location: "Industrial & Commercial Structures",
    description:
      "Advanced carbon fibre wrapping (CFRP) applied to load-bearing structural elements to enhance flexural and shear capacity without adding dead weight.",
    highlights: ["High tensile strength-to-weight", "Minimal downtime", "Non-corrosive reinforcement"],
    image: "/images/projects/waterproofing/carbon-fibre-reinforcement.jpg",
    imageAlt: "Carbon fibre reinforcement system structural strengthening",
  },
  {
    id: "ssm-textiles",
    number: "09",
    category: "Industrial Waterproofing",
    title: "Textile Facility Waterproofing & Coating",
    location: "SSM Textiles, Dindigul",
    description:
      "Protective waterproofing and surface durability treatment engineered for large-span textile facility roofs and moisture-sensitive work areas.",
    highlights: ["Large-span roof coverage", "Thermal & leak defense", "Low maintenance"],
    image: "/images/projects/waterproofing/ssm-textiles-dindigul.jpg",
    imageAlt: "Waterproofing and flooring works at SSM Textiles Dindigul",
  },
  {
    id: "ramraj-cottons",
    number: "10",
    category: "Industrial Facility",
    title: "Commercial & Mill Protection Works",
    location: "Ramraj Cottons, Tiruppur",
    description:
      "Specialized waterproofing and industrial surface solutions supporting high-uptime textile manufacturing and warehouse operations.",
    highlights: ["Moisture-proof envelope", "Industrial-grade chemicals", "Engineered execution"],
    image: "/images/projects/waterproofing/ramraj-cottons-tiruppur.jpg",
    imageAlt: "Waterproofing works at Ramraj Cottons Tiruppur",
  },
];

/** New & Old Building Waterproofing copy from Page 23 of HBT_WP_PROFILE.pdf */
export const newVsOldWaterproofing = [
  {
    label: "NEW CONSTRUCTION",
    title: "New Building Waterproofing",
    description:
      "For new constructions, our expert team employs advanced techniques and premium-grade materials to create a robust waterproofing barrier right from the foundation, safeguarding the structure from potential leaks and dampness over the long term.",
  },
  {
    label: "RESTORATION & RETROFIT",
    title: "Old Building Waterproofing",
    description:
      "For older buildings, we offer meticulous restoration and renovation services, addressing existing waterproofing issues with precision and efficiency. Through thorough assessment and tailored solutions, we rejuvenate aging structures, fortifying them against water ingress and extending their lifespan.",
  },
];

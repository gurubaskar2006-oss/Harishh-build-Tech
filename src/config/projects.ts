import type { PortfolioProject } from "@/types/architecture";

/**
 * Real Project Portfolio extracted from HBT CIVIL PROFILE.pdf & HBT_WP_PROFILE.pdf.
 * No budgets, square footage, completion dates, or testimonials are invented.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "platinum-curved-balcony-villa",
    code: "PLATINUM 01",
    title: "Curved Balcony Luxury Villa",
    category: "Platinum",
    discipline: "Residential",
    platinumModelId: "platinum-01",
    location: "Dindigul, Tamil Nadu",
    sourceProfile: "Civil Profile",
    summary:
      "Two-storey contemporary residence featuring an extruded curved balcony frame, stone cladding, vertical stairwell tower, and interactive 360° 3D architectural view.",
    narrative:
      "Flagship Platinum residential construction featuring a signature cantilevered curved balcony frame with glass balustrade, timber-slatted louvers, cream stairwell tower, and landscaped compound perimeter—presented with an interactive 360° 3D architectural model and multi-angle elevation views.",
    scopeHighlights: [
      "Interactive 360° 3D architectural model",
      "Cantilevered curved balcony & glass balustrade",
      "Stone cladding, timber louvers & slatted gate",
      "Complete turnkey RCC & interior execution",
    ],
    coverImage: "/images/platinum-3d/building-1-1.jpg",
    secondaryImage: "/images/platinum-3d/building-1-3.jpg",
    seo: {
      title: "Curved Balcony Luxury Villa (3D) | HARISHH BUILD TECH",
      description:
        "Platinum residential project with interactive 360-degree 3D architectural model by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "platinum-terracotta-pergola-villa",
    code: "PLATINUM 02",
    title: "Terracotta Portico & Pergola Villa",
    category: "Platinum",
    discipline: "Residential",
    platinumModelId: "platinum-02",
    location: "Dindigul, Tamil Nadu",
    sourceProfile: "Civil Profile",
    summary:
      "Multi-level luxury residence combining a pitched terracotta portico roof, CNC jaali screen, upper pergola terrace, and interactive 360° 3D model.",
    narrative:
      "Designed and executed as a Platinum residence blending warm terracotta roof tiles over the entrance portico with contemporary charcoal pergola fins, timber soffits, and full-height architectural feature walls.",
    scopeHighlights: [
      "Interactive 360° 3D architectural model",
      "Pitched terracotta portico & pergola terrace",
      "Timber cladding, CNC jaali & glass balcony",
      "Landscaped compound wall & lighting",
    ],
    coverImage: "/images/platinum-3d/building-2-1.jpg",
    secondaryImage: "/images/platinum-3d/building-2-3.jpg",
    seo: {
      title: "Terracotta Portico & Pergola Villa (3D) | HARISHH BUILD TECH",
      description:
        "Platinum residence with interactive 360-degree 3D model by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "platinum-brick-glass-villa",
    code: "PLATINUM 03",
    title: "Brick & Glass Balcony Villa",
    category: "Platinum",
    discipline: "Residential",
    platinumModelId: "platinum-03",
    location: "Dindigul, Tamil Nadu",
    sourceProfile: "Civil Profile",
    summary:
      "Completed luxury two-storey residence with exposed brick piers, recessed twin glass balconies, and interactive 360° 3D architectural view.",
    narrative:
      "Recently completed Platinum residence pairing crisp white architectural massing with warm exposed brick carport piers, horizontal steel-slatted gates, and wide upper-level glass balconies.",
    scopeHighlights: [
      "Interactive 360° 3D architectural model",
      "Exposed brick piers & steel pergola carport",
      "Twin upper balconies with timber & glass",
      "Turnkey civil, waterproofing & finishing",
    ],
    coverImage: "/images/platinum-3d/building-3-1.jpg",
    secondaryImage: "/images/platinum-3d/building-3-2.jpg",
    seo: {
      title: "Brick & Glass Balcony Villa (3D) | HARISHH BUILD TECH",
      description:
        "Completed Platinum luxury residence with interactive 360-degree 3D model by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "platinum-corner-frame-residence",
    code: "PLATINUM 04",
    title: "Contemporary Corner Residence",
    category: "Platinum",
    discipline: "Residential",
    platinumModelId: "platinum-04",
    location: "Dindigul, Tamil Nadu",
    sourceProfile: "Civil Profile",
    summary:
      "Two-storey corner-plot residence featuring a cantilevered terracotta-trimmed balcony box, stone entry cladding, and interactive 360° 3D model.",
    narrative:
      "Corner-plot Platinum residential project with dual street-facing elevations, recessed upper balcony framing, stone-clad entrance porch, and coordinated sunshade projections.",
    scopeHighlights: [
      "Interactive 360° 3D architectural model",
      "Corner-plot dual-facade elevation",
      "Stone cladding & cantilevered balcony box",
      "Complete structural & exterior finishing",
    ],
    coverImage: "/images/platinum-3d/building-4-1.jpg",
    secondaryImage: "/images/platinum-3d/building-4-2.jpg",
    seo: {
      title: "Contemporary Corner Residence (3D) | HARISHH BUILD TECH",
      description:
        "Platinum corner-plot residence with interactive 360-degree 3D model by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "platinum-modern-single-level-home",
    code: "PLATINUM 05",
    title: "Modern Single-Level Residence",
    category: "Platinum",
    discipline: "Residential",
    platinumModelId: "platinum-05",
    location: "Dindigul, Tamil Nadu",
    sourceProfile: "Civil Profile",
    summary:
      "Clean horizontal single-level Platinum home with recessed linear-lit portal canopy, vertical slatted gate, and interactive 360° 3D model.",
    narrative:
      "Single-level Platinum residence featuring bold cantilevered portal framing, recessed warm vertical architectural lighting, integrated front planter, and clean modern proportions.",
    scopeHighlights: [
      "Interactive 360° 3D architectural model",
      "Cantilevered portal frame & linear lighting",
      "Vertical slatted main gate & planter box",
      "Turnkey residential construction",
    ],
    coverImage: "/images/platinum-3d/building-5-1.jpg",
    secondaryImage: "/images/platinum-3d/building-5-2.jpg",
    seo: {
      title: "Modern Single-Level Residence (3D) | HARISHH BUILD TECH",
      description:
        "Single-level Platinum residence with interactive 360-degree 3D model by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "chettinayakanpatti-building",
    code: "CIVIL 01",
    title: "Chettinayakanpatti Building",
    category: "Gold",
    discipline: "Residential",
    location: "Chettinayakanpatti, Dindigul, Tamil Nadu",
    clientReference: "Mr. Ramalingam",
    sourceProfile: "Civil Profile",
    summary:
      "Contemporary multi-level residential building featuring a curved balcony frame, stone cladding, and integrated compound wall.",
    narrative:
      "Executed as a residential building project in Chettinayakanpatti for Mr. Ramalingam, combining RCC framed construction with a contemporary curved upper-level balcony, textured elevation surfaces, and gated compound wall.",
    scopeHighlights: [
      "RCC framed residential construction",
      "Curved balcony & glass balustrade elevation",
      "Stone cladding & exterior texture finishing",
      "Compound wall & main gate integration",
    ],
    coverImage: "/images/projects/civil/chettinayakanpatti-building.jpg",
    seo: {
      title: "Chettinayakanpatti Building | HARISHH BUILD TECH",
      description:
        "Residential building construction at Chettinayakanpatti by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "oddanchatram-building",
    code: "CIVIL 02",
    title: "Oddanchatram Building",
    category: "Silver",
    discipline: "Residential",
    location: "Oddanchatram, Tamil Nadu",
    clientReference: "Mr. Natchimuthu",
    sourceProfile: "Civil Profile",
    summary:
      "Residential building construction in Oddanchatram with clean geometric massing and modern facade detailing.",
    narrative:
      "A residential building project executed in Oddanchatram for Mr. Natchimuthu, integrating durable civil construction with contemporary exterior proportions and finishing.",
    scopeHighlights: [
      "Complete residential building construction",
      "RCC framed structure",
      "Contemporary elevation & exterior finishing",
    ],
    coverImage: "/images/projects/civil/oddanchatram-building.jpg",
    seo: {
      title: "Oddanchatram Building | HARISHH BUILD TECH",
      description:
        "Residential building construction at Oddanchatram by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "rm-colony-12th-cross-dindigul",
    code: "CIVIL 03",
    title: "RM Colony 12th Cross Residence",
    category: "Gold",
    discipline: "Residential",
    location: "RM Colony 12th Cross, Dindigul, Tamil Nadu",
    clientReference: "Mr. Ravi Arumugam",
    sourceProfile: "Civil Profile",
    summary:
      "Residential building executed at RM Colony 12th Cross, Dindigul with layered balcony and facade detailing.",
    narrative:
      "Residential building constructed at RM Colony 12th Cross in Dindigul for Mr. Ravi Arumugam, delivering functional living spaces and refined exterior finishes.",
    scopeHighlights: [
      "RCC residential structure",
      "Exterior elevation & balcony detailing",
      "Civil & allied finishing works",
    ],
    coverImage: "/images/projects/civil/rm-colony-dindigul.jpg",
    seo: {
      title: "RM Colony 12th Cross Residence | HARISHH BUILD TECH",
      description:
        "Residential building at RM Colony 12th Cross, Dindigul by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "sirumalai-dindigul-residences",
    code: "CIVIL 04",
    title: "Sirumalai Residential Buildings",
    category: "Gold",
    discipline: "Residential",
    location: "Sirumalai, Dindigul, Tamil Nadu",
    clientReference: "Dr. Muthuraman & Dr. Balamurugan",
    sourceProfile: "Civil Profile",
    summary:
      "Two residential building projects in Sirumalai, Dindigul featuring warm timber-tone accents, balconies, and compound walls.",
    narrative:
      "Residential building works executed in Sirumalai, Dindigul for Dr. Muthuraman and Dr. Balamurugan, designed to suit the hillside setting with durable RCC structures and weather-resistant exterior finishes.",
    scopeHighlights: [
      "Site-adapted residential construction",
      "Layered facade & balcony projections",
      "Exterior finishing & compound walls",
    ],
    coverImage: "/images/projects/civil/sirumalai-dindigul-2.jpg",
    secondaryImage: "/images/projects/civil/sirumalai-dindigul-1.jpg",
    seo: {
      title: "Sirumalai Residential Buildings | HARISHH BUILD TECH",
      description:
        "Residential buildings constructed at Sirumalai, Dindigul by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "bhanumathi-clinic-dindigul",
    code: "CIVIL 05",
    title: "Bhanumathi Clinic",
    category: "Gold",
    discipline: "Commercial",
    location: "Dindigul, Tamil Nadu",
    clientReference: "Dr. Yogananth",
    sourceProfile: "Civil Profile",
    summary:
      "Commercial healthcare clinic building in Dindigul executed for Dr. Yogananth with clean contemporary elevation.",
    narrative:
      "Commercial clinic building constructed in Dindigul for Dr. Yogananth, combining patient-friendly spatial planning with a clean, professional street-facing facade.",
    scopeHighlights: [
      "Commercial healthcare building construction",
      "RCC framed structure & MEP coordination",
      "Contemporary commercial facade finishing",
    ],
    coverImage: "/images/projects/civil/bhanumathi-clinic-dindigul.jpg",
    seo: {
      title: "Bhanumathi Clinic, Dindigul | HARISHH BUILD TECH",
      description:
        "Commercial healthcare clinic building in Dindigul constructed by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "mengles-road-dindigul-buildings",
    code: "CIVIL 06",
    title: "Mengles Road Buildings",
    category: "Silver",
    discipline: "Residential",
    location: "Mengles Road, Dindigul, Tamil Nadu",
    clientReference: "Mr. Kumar & Mr. Sekar",
    sourceProfile: "Civil Profile",
    summary:
      "Two building projects executed on Mengles Road, Dindigul with modern elevations and urban plot optimization.",
    narrative:
      "Urban residential building projects on Mengles Road, Dindigul for Mr. Kumar and Mr. Sekar, maximizing compact plot utility with clean vertical facade compositions.",
    scopeHighlights: [
      "Urban plot residential construction",
      "Multi-level RCC structure",
      "Modern elevation & exterior finishing",
    ],
    coverImage: "/images/projects/civil/mengles-road-dindigul-1.jpg",
    secondaryImage: "/images/projects/civil/mengles-road-dindigul-2.jpg",
    seo: {
      title: "Mengles Road Buildings, Dindigul | HARISHH BUILD TECH",
      description:
        "Building construction projects on Mengles Road, Dindigul by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "namakkal-tiruppur-buildings",
    code: "CIVIL 07",
    title: "Namakkal & Tiruppur Residences",
    category: "Silver",
    discipline: "Residential",
    location: "Namakkal & Tiruppur, Tamil Nadu",
    clientReference: "Mr. Murugesan & Mr. Senbagalingam",
    sourceProfile: "Civil Profile",
    summary:
      "Regional residential building projects executed across Namakkal and Tiruppur.",
    narrative:
      "Demonstrating HARISHH BUILD TECH's regional execution across Tamil Nadu, these residential buildings in Namakkal (Mr. Murugesan) and Tiruppur (Mr. Senbagalingam) deliver complete structural and finishing quality.",
    scopeHighlights: [
      "Regional residential construction across Tamil Nadu",
      "RCC framed structures & turnkey delivery",
      "Exterior cladding & compound wall works",
    ],
    coverImage: "/images/projects/civil/namakkal-building.jpg",
    secondaryImage: "/images/projects/civil/tiruppur-building.jpg",
    seo: {
      title: "Namakkal & Tiruppur Residences | HARISHH BUILD TECH",
      description:
        "Residential building construction in Namakkal and Tiruppur by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "dindigul-urban-residences",
    code: "CIVIL 08",
    title: "Airport Nagar, Shastri Nagar & NS Nagar Residences",
    category: "Gold",
    discipline: "Residential",
    location: "Dindigul, Tamil Nadu",
    clientReference:
      "Mr. Kasi Viswanathan, Mr. Murugan, Mr. Easwaran, Ms. Anthony Ammal & Mr. Vinoth",
    sourceProfile: "Civil Profile",
    summary:
      "Portfolio of residential buildings across Airport Nagar, Collector Office area, VK Nagar, Shastri Nagar, Dream City, and NS Nagar in Dindigul.",
    narrative:
      "A collection of residential projects executed across Dindigul neighborhoods—including Airport Nagar, Collector Office area, VK Nagar, Shastri Nagar, Dream City, and NS Nagar—tailored to each family's plot and architectural preferences.",
    scopeHighlights: [
      "Custom residential elevations & floor plans",
      "RCC structure, masonry & waterproofing",
      "Complete interior & exterior finishing",
    ],
    coverImage: "/images/projects/civil/airport-nagar-dindigul.jpg",
    secondaryImage: "/images/projects/civil/ns-nagar-dindigul.jpg",
    seo: {
      title: "Dindigul Residential Portfolio | HARISHH BUILD TECH",
      description:
        "Residential building projects across Dindigul by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "collector-office-area-dindigul",
    code: "CIVIL 09",
    title: "Collector Office Area Residence",
    category: "Gold",
    discipline: "Residential",
    location: "Collector Office Area, Dindigul, Tamil Nadu",
    sourceProfile: "Civil Profile",
    summary:
      "Multi-level residential building near Collector Office, Dindigul featuring stone cladding, vertical louvers, and covered car parking.",
    narrative:
      "Executed near the Collector Office area in Dindigul, this residential building pairs an RCC framed structure with textured stone cladding, recessed window framing, and integrated covered parking.",
    scopeHighlights: [
      "RCC framed residential construction",
      "Stone cladding & modern facade detailing",
      "Covered parking & compound gate works",
    ],
    coverImage: "/images/projects/civil/collector-dindigul.jpg",
    seo: {
      title: "Collector Office Area Residence | HARISHH BUILD TECH",
      description:
        "Residential building near Collector Office, Dindigul by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "dream-city-dindigul",
    code: "CIVIL 10",
    title: "Dream City Residence",
    category: "Gold",
    discipline: "Residential",
    location: "Dream City, Dindigul, Tamil Nadu",
    sourceProfile: "Civil Profile",
    summary:
      "Contemporary duplex residence in Dream City, Dindigul with timber-tone cladding, glass balcony railing, and pergola roof.",
    narrative:
      "Constructed at Dream City in Dindigul, this residence combines clean geometric volumes, timber-accented exterior paneling, and a cantilevered upper-floor balcony.",
    scopeHighlights: [
      "Complete residential building construction",
      "Contemporary elevation & glass balustrade",
      "Exterior cladding & compound wall works",
    ],
    coverImage: "/images/projects/civil/dream-city-dindigul.jpg",
    seo: {
      title: "Dream City Residence, Dindigul | HARISHH BUILD TECH",
      description:
        "Residential building at Dream City, Dindigul by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "shastri-nagar-dindigul",
    code: "CIVIL 11",
    title: "Shastri Nagar Residence",
    category: "Silver",
    discipline: "Residential",
    location: "Shastri Nagar, Dindigul, Tamil Nadu",
    sourceProfile: "Civil Profile",
    summary:
      "Residential building at Shastri Nagar, Dindigul with textured stone facade, recessed exterior lighting, and custom compound gate.",
    narrative:
      "Built at Shastri Nagar, Dindigul, this residential project integrates functional ground-and-first floor planning with durable stone-textured elevation finishes and coordinated compound wall lighting.",
    scopeHighlights: [
      "RCC residential structure",
      "Textured facade & stone cladding",
      "Compound wall & custom entrance gate",
    ],
    coverImage: "/images/projects/civil/shastri-nagar-dindigul.jpg",
    seo: {
      title: "Shastri Nagar Residence, Dindigul | HARISHH BUILD TECH",
      description:
        "Residential building at Shastri Nagar, Dindigul by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "vk-nagar-residence-dindigul",
    code: "CIVIL 12",
    title: "VK Nagar Multi-Storey Residence",
    category: "Gold",
    discipline: "Residential",
    location: "VK Nagar, Dindigul, Tamil Nadu",
    sourceProfile: "Civil Profile",
    summary:
      "Vertical urban residential building at VK Nagar, Dindigul with stone-clad stairwell tower and glass-railed balconies.",
    narrative:
      "Executed on a compact urban plot in VK Nagar, Dindigul, this multi-storey residence maximizes living area with a vertical stone-clad facade band and private balcony projections.",
    scopeHighlights: [
      "Multi-storey urban plot RCC construction",
      "Glass balcony railings & stone cladding",
      "Complete interior & exterior finishing",
    ],
    coverImage: "/images/projects/civil/vk-nagar-dindigul.jpg",
    seo: {
      title: "VK Nagar Multi-Storey Residence | HARISHH BUILD TECH",
      description:
        "Multi-storey residential building at VK Nagar, Dindigul by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "living-room-vk-nagar-dindigul",
    code: "INT 01",
    title: "Living Room Interior & Furnishing",
    category: "Gold",
    discipline: "Interiors",
    location: "VK Nagar, Dindigul, Tamil Nadu",
    sourceProfile: "Civil Profile",
    summary:
      "Residential living room interior design and furnishing work at VK Nagar, Dindigul featuring corner glazing and tailored seating.",
    narrative:
      "Executed at VK Nagar, Dindigul, this residential living room interior project pairs corner timber-framed windows and soft drapery with coordinated seating and clean wall finishes.",
    scopeHighlights: [
      "Living room space planning & furnishing",
      "Corner window framing & drapery integration",
      "Interior lighting & surface finishing",
    ],
    coverImage: "/images/projects/civil/living-room-vk-nagar.jpg",
    seo: {
      title: "Living Room Interior, VK Nagar | HARISHH BUILD TECH",
      description:
        "Residential living room interior design and furnishing at VK Nagar, Dindigul by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "modular-kitchen-tv-unit-dindigul",
    code: "INT 02",
    title: "Modular Kitchen & TV Unit Designs",
    category: "Gold",
    discipline: "Interiors",
    location: "Dindigul, Tamil Nadu",
    clientReference: "Mr. Balan, Mr. Prakash, Mr. Santha Suresh, Ms. Kavitha & Mr. Easwaran",
    sourceProfile: "Civil Profile",
    summary:
      "Bespoke modular kitchen installations and custom TV unit joinery executed across residences in Dindigul.",
    narrative:
      "Custom residential interior joinery projects across Dindigul—combining ergonomic modular kitchens with overhead storage, stone countertops, and tailored living-room TV wall units.",
    scopeHighlights: [
      "Ergonomic modular kitchen cabinetry",
      "Custom TV unit & media wall paneling",
      "Integrated task & ambient lighting",
    ],
    coverImage: "/images/projects/civil/modular-kitchen-dindigul.jpg",
    secondaryImage: "/images/projects/civil/tv-unit-dindigul.jpg",
    seo: {
      title: "Modular Kitchen & TV Unit Designs | HARISHH BUILD TECH",
      description:
        "Modular kitchen and TV unit interior projects in Dindigul by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "vertical-garden-pergola-vk-nagar",
    code: "INFRA 01",
    title: "Vertical Garden & Pergola Structure",
    category: "Gold",
    discipline: "Residential",
    location: "VK Nagar, Dindigul, Tamil Nadu",
    sourceProfile: "Civil Profile",
    summary:
      "Custom pergola structure and vertical garden landscaping integration at VK Nagar, Dindigul.",
    narrative:
      "Outdoor architectural enhancement at VK Nagar, Dindigul featuring a structured pergola canopy paired with a vertical green wall for shaded outdoor living.",
    scopeHighlights: [
      "Pergola structural framing",
      "Vertical garden wall integration",
      "Outdoor paving & lighting",
    ],
    coverImage: "/images/projects/civil/vertical-garden-pergola-vk-nagar.jpg",
    seo: {
      title: "Vertical Garden & Pergola Structure | HARISHH BUILD TECH",
      description:
        "Vertical garden and pergola structure design at VK Nagar, Dindigul by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "govt-school-manapparai-rotary",
    code: "INFRA 02",
    title: "Government School Toilet Block – Rotary Project",
    category: "Silver",
    discipline: "Infrastructure",
    location: "Manapparai Kavarapatti, Tamil Nadu",
    sourceProfile: "Civil Profile",
    summary:
      "Construction of a dedicated Government School toilet block at Manapparai Kavarapatti under a Rotary community project.",
    narrative:
      "Institutional civil and sanitary infrastructure project at Government School, Manapparai Kavarapatti executed as a Rotary community initiative with durable masonry, plumbing, and tiled finishes.",
    scopeHighlights: [
      "Institutional civil construction",
      "Plumbing, drainage & sanitary installation",
      "Durable exterior & interior tiling",
    ],
    coverImage: "/images/projects/civil/govt-school-manapparai-rotary.jpg",
    seo: {
      title: "Government School Toilet Block, Manapparai | HARISHH BUILD TECH",
      description:
        "Government School toilet block construction at Manapparai Kavarapatti by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "ramraj-cottons-tiruppur-epoxy",
    code: "WP 01",
    title: "Ramraj Cottons – Industrial Epoxy Coatings",
    category: "Waterproofing",
    discipline: "Industrial",
    location: "Tiruppur, Tamil Nadu",
    clientReference: "Ramraj Cottons, Tiruppur",
    sourceProfile: "Waterproofing Profile",
    summary:
      "Industrial protective epoxy paint and surface coating works executed for Ramraj Cottons in Tiruppur.",
    narrative:
      "Industrial surface protection and epoxy coating execution at Ramraj Cottons, Tiruppur, providing clean, dust-free, and abrasion-resistant operational floors.",
    scopeHighlights: [
      "Substrate preparation & surface cleaning",
      "Industrial epoxy paint application",
      "Clean, wear-resistant facility finish",
    ],
    coverImage: "/images/projects/waterproofing/ramraj-cottons-tiruppur.jpg",
    seo: {
      title: "Ramraj Cottons, Tiruppur | HARISHH BUILD TECH",
      description:
        "Epoxy coating and waterproofing works at Ramraj Cottons, Tiruppur by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "kaveri-hospital-hosur-epoxy",
    code: "WP 02",
    title: "Kaveri Hospital – Food-Grade Epoxy Flooring",
    category: "Waterproofing",
    discipline: "Industrial",
    location: "Hosur, Tamil Nadu",
    clientReference: "Kaveri Hospital",
    sourceProfile: "Waterproofing Profile",
    summary:
      "Hygienic food-grade epoxy flooring system installed at Kaveri Hospital, Hosur.",
    narrative:
      "Seamless, easy-to-sanitize food-grade epoxy flooring application at Kaveri Hospital, Hosur, engineered for healthcare hygiene and heavy foot/trolley traffic.",
    scopeHighlights: [
      "Food-grade hygienic epoxy system",
      "Seamless joint-free floor finish",
      "Chemical & stain resistance",
    ],
    coverImage: "/images/projects/waterproofing/kaveri-hospital-hosur-epoxy.jpg",
    seo: {
      title: "Kaveri Hospital Epoxy Flooring, Hosur | HARISHH BUILD TECH",
      description:
        "Food-grade epoxy flooring at Kaveri Hospital, Hosur by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "ssm-mill-dindigul-hot-top-flooring",
    code: "WP 03",
    title: "SSM Mill – Self-Levelling Hot-Top Flooring",
    category: "Waterproofing",
    discipline: "Industrial",
    location: "Dindigul, Tamil Nadu",
    clientReference: "SSM Textiles, Dindigul",
    sourceProfile: "Waterproofing Profile",
    summary:
      "Self-levelling Hot-Top flooring screed (5mm to 10mm thickness) transforming worn textile mill aisles at SSM Mill, Dindigul.",
    narrative:
      "Executed inside an active textile spinning floor at SSM Mill, Dindigul, replacing worn and pitted concrete aisles with a smooth, high-strength 5mm–10mm Hot-Top screed.",
    scopeHighlights: [
      "SL Hot-Top screed (5mm–10mm thickness)",
      "Active textile mill aisle rehabilitation",
      "Dust-free, high-abrasion industrial finish",
    ],
    coverImage: "/images/projects/waterproofing/ssm-mill-hot-top-flooring.jpg",
    secondaryImage: "/images/projects/waterproofing/ssm-textiles-dindigul.jpg",
    seo: {
      title: "SSM Mill Hot-Top Flooring, Dindigul | HARISHH BUILD TECH",
      description:
        "Industrial Hot-Top flooring at SSM Mill, Dindigul by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "craftsman-automation-industrial-works",
    code: "WP 04",
    title: "Craftsman Automation – Flooring, Grout & Gutter Waterproofing",
    category: "Waterproofing",
    discipline: "Industrial",
    location: "Coimbatore & Arasur, Tamil Nadu",
    clientReference: "Craftsman Automation Ltd.",
    sourceProfile: "Waterproofing Profile",
    summary:
      "Multi-scope industrial works at Craftsman Automation including Hot-Top flooring at Arasur, rainwater gutter waterproofing, and industrial grout works.",
    narrative:
      "Comprehensive industrial waterproofing and flooring package for Craftsman Automation Ltd. across Coimbatore and Arasur—covering heavy-duty Hot-Top flooring, rainwater gutter waterproofing, and precision industrial grouting.",
    scopeHighlights: [
      "Industrial Hot-Top flooring @ Arasur",
      "Rainwater gutter waterproofing",
      "Industrial grout works",
    ],
    coverImage: "/images/projects/waterproofing/craftsman-hot-top-arasur.jpg",
    secondaryImage: "/images/projects/waterproofing/craftsman-rainwater-gutter-wp.jpg",
    seo: {
      title: "Craftsman Automation Industrial Works | HARISHH BUILD TECH",
      description:
        "Industrial Hot-Top flooring, grouting, and rainwater gutter waterproofing at Craftsman Automation by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "craftsman-automation-coimbatore-facility",
    code: "WP 05",
    title: "Craftsman Automation – Coimbatore Industrial Flooring",
    category: "Waterproofing",
    discipline: "Industrial",
    location: "Coimbatore, Tamil Nadu",
    clientReference: "Craftsman Automation Ltd., Coimbatore",
    sourceProfile: "Waterproofing Profile",
    summary:
      "Heavy-duty industrial flooring and protective coating works executed at Craftsman Automation Ltd., Coimbatore.",
    narrative:
      "Seamless industrial floor finishing and surface protection system installed inside an active CNC manufacturing facility at Craftsman Automation Ltd., Coimbatore, engineered for abrasion resistance, chemical durability, and clean day-to-day operations.",
    scopeHighlights: [
      "CNC manufacturing bay surface protection",
      "Abrasion & oil-resistant coating system",
      "High-durability industrial finish",
    ],
    coverImage: "/images/projects/waterproofing/craftsman-automation-coimbatore.jpg",
    seo: {
      title: "Craftsman Automation Coimbatore Flooring | HARISHH BUILD TECH",
      description:
        "Industrial flooring and protective coatings at Craftsman Automation Ltd., Coimbatore by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "craftsman-industrial-grout-works",
    code: "WP 06",
    title: "Craftsman Automation – Industrial Grout Works",
    category: "Waterproofing",
    discipline: "Industrial",
    location: "Coimbatore, Tamil Nadu",
    clientReference: "Craftsman Automation Ltd.",
    sourceProfile: "Waterproofing Profile",
    summary:
      "Precision industrial grouting works executed for heavy machinery bases, slabs, and concrete joints at Craftsman Automation.",
    narrative:
      "Dedicated non-shrink precision grouting package executed at Craftsman Automation to stabilize industrial floor joints and load-bearing equipment areas while sealing pathways against moisture ingress.",
    scopeHighlights: [
      "Non-shrink precision industrial grouting",
      "Dynamic load-transfer stabilization",
      "Joint & void moisture sealing",
    ],
    coverImage: "/images/projects/waterproofing/craftsman-industrial-grout.jpg",
    seo: {
      title: "Craftsman Industrial Grout Works | HARISHH BUILD TECH",
      description:
        "Industrial grout works executed at Craftsman Automation by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "lmw-coimbatore-micro-concrete",
    code: "SR 01",
    title: "LMW Coimbatore – Micro-Concrete Structural Repair",
    category: "Waterproofing",
    discipline: "Structural Repairs",
    location: "Coimbatore, Tamil Nadu",
    clientReference: "LMW Group of Companies, Coimbatore",
    sourceProfile: "Waterproofing Profile",
    summary:
      "Structural repair work using micro-concrete and reinforcement treatment at LMW, Coimbatore.",
    narrative:
      "Targeted structural rehabilitation at LMW, Coimbatore—exposing and treating corroded reinforcement bars with anti-corrosion primer followed by high-strength micro-concrete restoration.",
    scopeHighlights: [
      "Damaged concrete chipping & rebar cleaning",
      "Anti-corrosion reinforcement coating",
      "High-strength micro-concrete restoration",
    ],
    coverImage: "/images/projects/waterproofing/lmw-coimbatore-micro-concrete.jpg",
    secondaryImage: "/images/projects/waterproofing/structural-repair-micro-concrete.jpg",
    seo: {
      title: "LMW Coimbatore Structural Repair | HARISHH BUILD TECH",
      description:
        "Micro-concrete structural repair at LMW, Coimbatore by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "govt-school-oddanchatram-grout",
    code: "SR 02",
    title: "Government School Oddanchatram – Grout Works",
    category: "Waterproofing",
    discipline: "Structural Repairs",
    location: "Oddanchatram, Tamil Nadu",
    clientReference: "Government School, Oddanchatram",
    sourceProfile: "Waterproofing Profile",
    summary:
      "Before-and-after structural grout and surface restoration works at Government School, Oddanchatram.",
    narrative:
      "Restoration of deteriorated masonry and concrete surfaces at Government School, Oddanchatram through systematic grouting and protective finishing.",
    scopeHighlights: [
      "Crack & void grouting treatment",
      "Substrate restoration & surface protection",
      "Documented before-and-after execution",
    ],
    coverImage: "/images/projects/waterproofing/govt-school-oddanchatram-after.jpg",
    beforeAfter: {
      beforeImage: "/images/projects/waterproofing/govt-school-oddanchatram-before.jpg",
      afterImage: "/images/projects/waterproofing/govt-school-oddanchatram-after.jpg",
      label: "Before & After Restoration",
    },
    seo: {
      title: "Government School Oddanchatram Grout Works | HARISHH BUILD TECH",
      description:
        "Before-and-after grout and structural repair works at Government School, Oddanchatram by HARISHH BUILD TECH.",
    },
  },
  {
    slug: "carbon-fibre-reinforcement-system",
    code: "SR 03",
    title: "Carbon Fibre Structural Reinforcement System",
    category: "Waterproofing",
    discipline: "Structural Repairs",
    location: "Tamil Nadu",
    sourceProfile: "Waterproofing Profile",
    summary:
      "Advanced carbon fibre wrapping and structural strengthening system for load-bearing RCC elements.",
    narrative:
      "Specialized structural retrofitting utilizing high-tensile carbon fibre reinforcement wrapping to restore and enhance the load capacity of RCC beams and columns.",
    scopeHighlights: [
      "Surface preparation & resin priming",
      "Carbon fibre fabric wrapping",
      "Structural load-capacity enhancement",
    ],
    coverImage: "/images/projects/waterproofing/carbon-fibre-reinforcement.jpg",
    seo: {
      title: "Carbon Fibre Reinforcement System | HARISHH BUILD TECH",
      description:
        "Carbon fibre structural reinforcement and retrofitting by HARISHH BUILD TECH.",
    },
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((project) => project.slug === slug);
}

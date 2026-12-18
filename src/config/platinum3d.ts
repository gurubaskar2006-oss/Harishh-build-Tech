export interface Platinum3DView {
  label: string;
  image: string;
}

export interface Platinum3DBuilding {
  id: string;
  title: string;
  subtitle: string;
  floors: 1 | 2;
  /** Optional path to an exported Blender/Tripo .glb/.gltf model under /public/models/ */
  glbPath?: string;
  views: Platinum3DView[];
}

export const platinum3DBuildings: Platinum3DBuilding[] = [
  {
    id: "platinum-01",
    title: "Platinum Residence I — Curved Balcony Villa",
    subtitle: "Two-storey contemporary facade with curved balcony frame, stone cladding & landscaped lawn",
    floors: 2,
    views: [
      { label: "Front-Right Perspective", image: "/images/platinum-3d/building-1-1.jpg" },
      { label: "Front-Left Perspective", image: "/images/platinum-3d/building-1-2.jpg" },
      { label: "Rear & Garden Elevation", image: "/images/platinum-3d/building-1-3.jpg" },
    ],
  },
  {
    id: "platinum-02",
    title: "Platinum Residence II — Terracotta & Pergola Villa",
    subtitle: "Multi-level residence with terracotta portico, CNC jaali screen & timber cladding",
    floors: 2,
    views: [
      { label: "Front Elevation", image: "/images/platinum-3d/building-2-1.jpg" },
      { label: "Side Elevation", image: "/images/platinum-3d/building-2-2.jpg" },
      { label: "Rear Garden Elevation", image: "/images/platinum-3d/building-2-3.jpg" },
    ],
  },
  {
    id: "platinum-03",
    title: "Platinum Residence III — Brick & Glass Balcony Villa",
    subtitle: "Completed luxury residence with exposed brick piers, glass balustrades & slatted gate",
    floors: 2,
    views: [
      { label: "Front-Right Perspective", image: "/images/platinum-3d/building-3-1.jpg" },
      { label: "Front-Left Perspective", image: "/images/platinum-3d/building-3-2.jpg" },
    ],
  },
  {
    id: "platinum-04",
    title: "Platinum Residence IV — Contemporary Corner Residence",
    subtitle: "Two-storey corner plot residence with recessed terrace frame & stone cladding",
    floors: 2,
    views: [
      { label: "Front Corner View", image: "/images/platinum-3d/building-4-1.jpg" },
      { label: "Side Perspective", image: "/images/platinum-3d/building-4-2.jpg" },
      { label: "Alternate Elevation", image: "/images/platinum-3d/building-4-3.jpg" },
    ],
  },
  {
    id: "platinum-05",
    title: "Platinum Residence V — Modern Single-Level Home",
    subtitle: "Clean horizontal massing with recessed linear lighting, timber-tone portal & vertical gate",
    floors: 1,
    views: [
      { label: "Front Perspective", image: "/images/platinum-3d/building-5-1.jpg" },
      { label: "Alternate Perspective", image: "/images/platinum-3d/building-5-2.jpg" },
    ],
  },
];

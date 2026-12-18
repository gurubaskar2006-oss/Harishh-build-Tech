export interface MembershipOrganisation {
  id: string;
  name: string;
  /**
   * Path to verified transparent official logo under /public/images/affiliations/.
   * Undefined when exact organisational identity / official asset is not verified.
   */
  logo?: string;
  /** Documentation note when an official logo asset is pending verification. */
  assetStatus?: string;
}

export const membershipsContent = {
  eyebrow: "PROFESSIONAL MEMBERSHIPS",
  heading: "Professional Memberships & Affiliations",
  subtitle:
    "Active memberships across engineering, business, and civic associations supporting technical excellence and community development.",
};

/**
 * TRACK 01 (Left-to-Right): First group of verified transparent logos.
 */
export const membershipTrackOne: MembershipOrganisation[] = [
  {
    id: "yes-connect",
    name: "Young Entrepreneur School (YES Connect)",
    logo: "/images/affiliations/yes-connect.png",
  },
  {
    id: "rotary-international",
    name: "Rotary International",
    logo: "/images/affiliations/rotary-international.svg",
  },
  {
    id: "builders-association-of-india",
    name: "Builders' Association of India (BAI)",
    logo: "/images/affiliations/bai.png",
  },
];

/**
 * TRACK 02 (Right-to-Left): Remaining verified transparent logos.
 */
export const membershipTrackTwo: MembershipOrganisation[] = [
  {
    id: "bni",
    name: "BNI",
    logo: "/images/affiliations/bni.png",
  },
  {
    id: "lions-clubs-international",
    name: "Lions Clubs International",
    logo: "/images/affiliations/lions-clubs-international.svg",
  },
];

/**
 * Additional regional/body entries pending verified official logo URLs.
 */
export const pendingMembershipAssets: MembershipOrganisation[] = [
  {
    id: "professional-civil-engineers-association",
    name: "Professional Civil Engineers Association",
    assetStatus:
      "Pending verified official asset: multiple regional bodies exist; exact chapter logo unverified.",
  },
  {
    id: "ccda",
    name: "CCDA",
    assetStatus:
      "Pending verified official asset: exact organisational identity and official logo unverified.",
  },
  {
    id: "chamber-of-commerce",
    name: "Chamber of Commerce",
    assetStatus:
      "Pending verified official asset: regional chapter and official logo unverified.",
  },
];

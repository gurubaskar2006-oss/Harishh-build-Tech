# HARISHH BUILD TECH — Client Final Minor Corrections Report

**Branch:** `client-corrections`  
**Recovery Checkpoint:** `backup/client-corrections-before-final-polish-20261231` (commit `76ef88d`)  
**Protected Branches (Untouched):**
- `original-website` (`ede4c91`)
- `main` (`03426f9`)  
**Target Preview URL:** `https://harishh-build-tech-git-client-corrections-guru-9506.vercel.app/`  
**Date:** 31 December 2026

---

## 1. Typography Restoration Audit
A direct `git diff original-website client-corrections` on `src/app/layout.tsx`, `src/app/globals.css`, and `src/components/home/HeroSection.tsx` confirmed **zero** font regressions were introduced by the PDF corrections:
- **Display Font:** `Cormorant Garamond` (`--font-cormorant`, weights `400, 500, 600`, normal & italic)
- **Body / UI Font:** `Plus Jakarta Sans` (`--font-jakarta`, weights `400, 500, 600, 700`)
- **Monospace Font:** `JetBrains Mono` (`--font-jetbrains-mono`, weights `400, 500`)
- **Hero `<h1>` Classes:** `font-display text-5xl leading-[0.94] font-normal tracking-tight text-soft-white sm:text-6xl lg:text-7xl xl:text-8xl` (line 2: `mt-1 block italic text-ivory`)

---

## 2. Core Services Order (Updated)
| # | Previous Order | Updated Client-Approved Order | Route |
|---|---|---|---|
| 01 | Building Construction | **Building Construction** | `/services/building-construction` |
| 02 | Interior Design | **Structural Repair** | `/services/structural-renovation` |
| 03 | Waterproofing | **Waterproofing** | `/services/waterproofing` |
| 04 | Exterior Works | **Exterior Works** | `/services/exterior-works` |
| 05 | Structural Repair | **Interior Design** | `/services/interior-works` |
| 06 | Industrial Works | **Industrial Works** | `/services/industrial-construction` |

Mobile, tablet, and desktop all render in this exact `01` → `06` sequence.

---

## 3. Sliding Animation Restoration
- **Root cause:** `src/components/home/MembershipsClientsSection.tsx` had replaced the original `ProfessionalMembershipsSection` dual-row infinite horizontal marquee (`ProfessionalMembershipsSection.module.css`) with a static 5-column logo grid.
- **Fix:** Restored the exact dual-row CSS marquee animation (`marqueeLtr` top row, `marqueeRtl` bottom row, uniform box sizing, `38s linear infinite`, hover-to-pause, and `prefers-reduced-motion` accessibility fallback) directly inside `MembershipsClientsSection.tsx`.
- **Other animations verified intact:** Hero GSAP `ScrollTrigger` canvas scrub, Construction Journey animated progress bar & transitions, Interior Gallery lightbox transitions, Waterproofing draggable Before/After slider.

---

## 4. Corporate Client Logos Status
Searched `public/images/affiliations/` and `company content/`. No official local logo files exist for:
- `LMW Group of Companies` (Coimbatore)
- `PSG IMSR & TECH` (Coimbatore)
- `Ramraj Cottons` (Tiruppur)
- `Craftsman Automation Ltd.` (Coimbatore)

Per client rules (*"do not fabricate logos or use AI-generated approximations"*), verified clean typographic cards showing full name and location are retained until official SVG/PNG brand assets are supplied and approved. All 5 verified membership logos (`bai.png`, `bni.png`, `lions-clubs-international.svg`, `rotary-international.svg`, `yes-connect.png`) remain intact.

---

## 5. Client & Project References Reuse
- Reused the exact existing **`ClientReferencesSection`** (`src/components/home/ClientReferencesSection.tsx`, reading all 13 verified entries from `src/config/content.ts`) on the homepage immediately **above `ContactSection`** (after `TestimonialsSection`).
- Original `/about` page instance remains untouched — zero code duplication.

---

## 6. Duplicate Photograph Audit & Replacements
Eliminated repeated photographs across homepage sections using distinct verified assets already in the repo:

| Section / Item | Replaced From | Replaced With (Unique on Homepage) |
|---|---|---|
| Core Services `01` — Building Construction | `building-3-1.jpg` | `/images/projects/civil/rm-colony-dindigul.jpg` |
| Core Services `02` — Structural Repair | `lmw-coimbatore-micro-concrete.jpg` | `/images/projects/waterproofing/structural-repair-micro-concrete.jpg` |
| Core Services `03` — Waterproofing | `ssm-mill-hot-top-flooring.jpg` | `/images/projects/waterproofing/craftsman-rainwater-gutter-wp.jpg` |
| Core Services `05` — Interior Design | `living-room-vk-nagar.jpg` | `/images/posters/interior-poster.jpg` |
| Core Services `06` — Industrial Works | `craftsman-hot-top-arasur.jpg` | `/images/projects/waterproofing/craftsman-automation-coimbatore.jpg` |
| Construction Journey `02` — Foundation | `lmw-coimbatore-micro-concrete.jpg` | `/images/projects/waterproofing/craftsman-industrial-grout.jpg` |
| Construction Journey `03` — RCC Structure | `structural-repair-micro-concrete.jpg` | `/images/projects/waterproofing/carbon-fibre-reinforcement.jpg` |
| Construction Journey `05` — Finishing | `modular-kitchen-dindigul.jpg` | `/images/projects/civil/mengles-road-dindigul-1.jpg` |
| Construction Journey `06` — Handover | `chettinayakanpatti-building.jpg` | `/images/projects/civil/airport-nagar-dindigul.jpg` |
| Waterproofing `Terrace Waterproofing` | `craftsman-rainwater-gutter-wp.jpg` | `/images/projects/waterproofing/craftsman-hot-top-arasur.jpg` |
| Waterproofing `Sump Waterproofing` | `carbon-fibre-reinforcement.jpg` | `/images/projects/waterproofing/ramraj-cottons-tiruppur.jpg` |
| About Us & Engineering Team | `chettinayakanpatti-building.jpg` | `/images/projects/civil/shastri-nagar-dindigul.jpg` |

*(Only intentional link reuse remains: `SR HOMES` gallery reuses its own `coverImage` on its detail page.)*

---

## 7. Final Homepage Order
1. `HeroSection`
2. `CoreServicesSection`
3. `SignatureProjectsSection`
4. `ConstructionJourneySection`
5. `InteriorGallerySection`
6. `WaterproofingBeforeAfterSection`
7. `PropertiesSection`
8. `AboutTeamSection`
9. `MembershipsClientsSection` *(with restored dual-row sliding marquee)*
10. `TestimonialsSection`
11. `ClientReferencesSection` *(reused directly above Contact)*
12. `ContactSection`
13. Existing `SiteFooter`

---

## 8. Files Modified
- `src/config/homepage.ts`
- `src/components/home/AboutTeamSection.tsx`
- `src/components/home/MembershipsClientsSection.tsx`
- `src/app/page.tsx`
- `HBT_CLIENT_FINAL_MINOR_CORRECTIONS_REPORT.md`

---

## 9. Testing & Branch Protection
- `pnpm run build` (`next build --webpack`): Verified before pushing to `client-corrections`.
- **`main`** (`03426f9`) and **`original-website`** (`ede4c91`): **Untouched**.

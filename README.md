# HARISHH BUILD TECH — Website

**Building Strength. Delivering Trust.** — Established 2001, Dindigul, Tamil Nadu.

Civil engineering, building construction, and specialist waterproofing company website built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and GSAP ScrollTrigger.

---

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Typography:** Cormorant Garamond (Editorial Display), Plus Jakarta Sans (Body), JetBrains Mono (Architectural Labels)
- **Motion:** Framer Motion & GSAP + ScrollTrigger (with `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Package Manager:** `pnpm`

---

## Project Structure

```text
├── videos/                              # Original source videos (preserved untouched)
│   ├── video1.mp4
│   ├── video2.mp4
│   └── video3.mp4
├── public/
│   ├── sequences/                       # Scroll-controlled 1440x810 WebP frame sequences (79 frames each)
│   │   ├── hero/                        # Sequence 01: Blueprint -> Villa
│   │   ├── exterior/                    # Sequence 02: Elevation -> Completed Exterior
│   │   └── interior/                    # Sequence 03: Floor Plan -> Completed Interior
│   └── images/
│       ├── posters/                     # High-res poster images extracted from real frames
│       └── architectural/               # Architectural blueprint & floor-plan stills
└── src/
    ├── app/                             # App Router pages, layout, sitemap, robots, icon
    │   ├── about/
    │   ├── contact/
    │   ├── projects/
    │   │   └── [slug]/
    │   └── services/
    │       ├── interior-works/
    │       ├── exterior-works/
    │       ├── construction/
    │       ├── planning-design/
    │       └── renovation/
    ├── components/
    │   ├── contact/                     # ProjectEnquiryForm with honest validation & conditional dispatch
    │   ├── home/                        # Redesigned homepage sections + pinned sequence stages
    │   ├── layout/                      # Floating glass SiteHeader & SiteFooter
    │   ├── services/                    # Reusable ServiceDetailTemplate
    │   └── ui/                          # ScrollSequenceCanvas, SequenceShowcasePanel, Button, PageBanner
    ├── config/                          # Centralized editable content & configuration
    │   ├── site.ts                      # Brand, domain, navigation, video references
    │   ├── contact.ts                   # Contact placeholders & WhatsApp/Email builders
    │   ├── services.ts                  # Typed service records
    │   ├── projects.ts                  # Typed illustrative project concepts
    │   └── content.ts                   # Homepage & About copy
    └── types/
        └── architecture.ts              # Shared TypeScript interfaces
```

---

## Local Development

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Run Development Server

```bash
pnpm dev
```

Open `http://localhost:3000`.

### 3. Type Check, Lint & Production Build

```bash
pnpm exec tsc --noEmit
pnpm run lint
pnpm run build
pnpm start
```

---

## Managing Content & Assets

### Video Files

- **Original videos** are preserved in `/videos/`.
- **Web-served videos** live in `/public/videos/`:
  - `hero-blueprint.mp4` — Homepage Hero (Video 01)
  - `exterior-transformation.mp4` — Exterior Works (Video 02)
  - `interior-transformation.mp4` — Interior Works (Video 03)
- To replace a video, place the new H.264 MP4 (ideally encoded with `-movflags +faststart -an`) in `public/videos/` and update its poster image in `public/images/posters/`. Paths are centralized in `src/config/site.ts` (`VIDEOS`).

### Images

- Poster images and architectural stills are stored in `public/images/posters/` and `public/images/architectural/`.
- Update image paths in `src/config/site.ts`, `src/config/services.ts`, and `src/config/projects.ts`.

### Service Content

- Edit `src/config/services.ts` to update titles, summaries, approach points, deliverables, or material focus for any of the five services.

### Contact Details & Production Domain

- Edit `src/config/contact.ts` (or set environment variables):
  - `NEXT_PUBLIC_WHATSAPP_NUMBER` (E.164 digits without `+`, e.g. `9198XXXXXXXX`)
  - `NEXT_PUBLIC_CONTACT_PHONE`
  - `NEXT_PUBLIC_CONTACT_EMAIL`
  - `NEXT_PUBLIC_STUDIO_LOCATION`
- Edit `NEXT_PUBLIC_SITE_URL` (or `SITE_URL` in `src/config/site.ts`) before production deployment so canonical URLs, Open Graph tags, `sitemap.xml`, and `robots.txt` point to the live domain.

### Adding Real Project Records

- `src/config/projects.ts` currently holds **Illustrative Architectural Concepts** (`isConceptualShowcase: true`).
- To add verified completed client projects, extend `ProjectConcept` or add verified entries in `src/config/projects.ts` with real photography and project details.

---

## Incomplete / External Configuration Notes

1. **Contact Endpoints:** Phone, WhatsApp number, email address, and studio address in `src/config/contact.ts` are currently configurable placeholders.
2. **Backend Form Submission:** There is no backend database or email API wired; the enquiry form prepares a structured project brief and dispatches via WhatsApp (`wa.me`), Email (`mailto:`), or Clipboard copy.
3. **Production Domain:** `SITE_URL` in `src/config/site.ts` defaults to `https://harishbuildtech.example.com` until `NEXT_PUBLIC_SITE_URL` is configured.

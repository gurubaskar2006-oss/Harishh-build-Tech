# HBT Final SEO & Brand Identity Acceptance Checklist

- [x] Recovery checkpoint created (`backup/client-corrections-before-seo-20270101` at `6428f5e`)
- [x] Official HBT emblem extracted from `public/images/hbt-logo-light.svg` (no redesign / AI art)
- [x] Generated `favicon.ico` (16/32/48), `favicon.svg`, `src/app/icon.svg`, `favicon-96x96.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `og-image.png`
- [x] Added `src/app/manifest.ts` and complete icon/OG/Twitter/viewport metadata in `src/app/layout.tsx`
- [x] Updated homepage SEO title & meta description while preserving approved 12-section design & animations
- [x] Environment-aware preview `noindex` protection (`X-Robots-Tag` header + `robots.ts` + metadata `robots`)
- [x] Unified `@id`-linked JSON-LD (`Organization`, `GeneralContractor`, `WebSite`, `Service`, `BreadcrumbList`, `FAQPage`)
- [x] Accessible, server-rendered AEO FAQ sections on `/about` and `/services/waterproofing`
- [x] Privacy-safe conversion tracking helper (`src/lib/analytics.ts`) wired to floating WhatsApp & Call Now buttons
- [x] All 9 deliverable reports created
- [ ] **Owner Action:** Confirm final production canonical domain (`harishhbuildtech.com` vs `harishhbuildtech.in`)
- [ ] **Owner Action:** Set `NEXT_PUBLIC_SITE_URL`, GSC/Bing verification tags, and `NEXT_PUBLIC_GA_MEASUREMENT_ID` in Vercel production
- [ ] **Owner Action:** Verify/optimise Google Business Profile and submit `sitemap.xml` after production merge

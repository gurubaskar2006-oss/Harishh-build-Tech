# HBT SEO, Favicon & Digital Brand Identity Implementation Report

**Branch:** `client-corrections`  
**Backup Checkpoint:** `backup/client-corrections-before-seo-20270101` (`6428f5e`)  
**Date:** 1 January 2027

## 1. Official Favicon & Brand Identity Assets
- **Original logo source:** `public/images/hbt-logo-light.svg` (pure vector; 2 exact paths form the house-handshake emblem: `x=[85.66, 150.46]`, `y=[233.71, 294.98]`).
- **Generated assets:**
  - `public/favicon.svg` & `src/app/icon.svg` — scalable vector emblem on `#101820` navy with subtle `#C49A62` bronze border
  - `public/favicon.ico` & `src/app/favicon.ico` — multi-resolution `16×16`, `32×32`, `48×48`
  - `public/favicon-96x96.png` — `96×96` PNG (exceeds Google Search `>48×48` requirement)
  - `public/apple-touch-icon.png` — `180×180` PNG
  - `public/icon-192.png` — `192×192` PNG
  - `public/icon-512.png` — `512×512` PNG (referenced by `Organization` & `GeneralContractor` JSON-LD)
  - `public/icon-maskable-512.png` — `512×512` maskable PNG with safe-area padding
  - `public/og-image.png` — `1200×630` branded Open Graph preview card
  - `src/app/manifest.ts` — Web App Manifest (`theme_color: #101820`, `background_color: #101820`)

## 2. Technical SEO & Preview Indexing Protection
- **`src/config/site.ts`:** Added `IS_PRODUCTION_INDEXABLE` (true only when `VERCEL_ENV === "production"` or `NEXT_PUBLIC_ALLOW_INDEXING === "true"`) and `OG_IMAGE_PATH = "/og-image.png"`.
- **`next.config.ts`:** Emits `X-Robots-Tag: noindex, nofollow, noarchive` on all non-production preview deployments.
- **`src/app/robots.ts`:** Blocks crawling on preview deployments (`disallow: "/"`). On production, allows `Googlebot`, `Googlebot-Image`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, and `Applebot`. Training crawlers (`GPTBot`, `CCBot`) are not given expanded rules pending owner confirmation.
- **`src/app/layout.tsx`:** Updated `viewport`, title template (`%s | Harishh Build Tech`), complete `icons`, Open Graph, Twitter/X, environment-aware `robots`, optional verification env vars (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION`), and optional GA4 loader (`NEXT_PUBLIC_GA_MEASUREMENT_ID`, production-only).
- **`src/app/page.tsx`:** Applied target homepage title (`Construction Company in Dindigul | Harishh Build Tech`) and meta description without altering the approved 12-section homepage layout or animations.

## 3. Structured Data & AEO
- **`src/lib/seo/structuredData.ts`:** Unified `@id`-linked schema builders (`Organization`, `GeneralContractor`, `WebSite`, `BreadcrumbList`, `Service`, `FAQPage`) strictly using verified HBT business data (address, coordinates, phones, verified socials, est. 2001, BAI membership). Zero fabricated ratings/reviews.
- **`src/config/faq.ts` & `src/components/ui/FaqSection.tsx`:** Reusable, accessible, server-rendered FAQ component with `FAQPage` JSON-LD deployed on `/services/waterproofing` and `/about`.

## 4. Privacy-Safe Conversion Tracking
- **`src/lib/analytics.ts`:** Lightweight `trackEvent()` helper (sends zero PII). Wired to WhatsApp and Call Now clicks in `src/components/layout/FloatingContactActions.tsx`.

## 5. Pending Owner-Dependent Actions
- Confirm final canonical domain (`https://harishhbuildtech.com` vs `https://www.harishhbuildtech.in`) and set `NEXT_PUBLIC_SITE_URL` in Vercel.
- Add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION`, and `NEXT_PUBLIC_GA_MEASUREMENT_ID` in Vercel when ready.
- Submit `sitemap.xml` and request homepage recrawl (for favicon + updated metadata) in Google Search Console after production launch.

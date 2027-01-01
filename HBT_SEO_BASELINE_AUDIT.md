# HBT SEO Baseline Audit

**Project:** Harishh Build Tech & Soumiya Constructions (`Dindigul, Tamil Nadu`)  
**Branch audited:** `client-corrections` (checkpoint `backup/client-corrections-before-seo-20270101` at `6428f5e`)  
**Date:** 1 January 2027

## Verified Baseline Findings

| Area | Baseline Finding | Status Before Changes |
|---|---|---|
| **Title & Description** | Root layout used `brandName | tagline` and a generic description instead of Dindigul non-branded target terms. | Needs optimisation |
| **Title Template** | `template: "%s"` forced manual suffixing across routes. | Needs standardisation |
| **Favicon (`src/app/icon.svg`)** | Generic geometric "H" monogram rather than the official HBT house-handshake emblem. | **Critical fix required** |
| **Favicon (`src/app/favicon.ico`)** | Default 15,086-byte Next.js favicon. | **Critical fix required** |
| **App Icons / Manifest** | No `apple-touch-icon.png`, `favicon-96x96.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, or `manifest.ts`. | Missing |
| **Open Graph Image** | Pointed to raw project JPG (`chettinayakanpatti-building.jpg`) without brand overlay. | Needs branded 1200×630 card |
| **Preview Indexing Protection** | `robots.ts` returned `allow: "/"` on **all** deployments, including Vercel preview URLs. No `X-Robots-Tag: noindex` header on previews. | **High-risk duplicate indexing issue** |
| **Structured Data** | Basic inline JSON-LD without `@id` entity graph, `GeneralContractor`, `Service`, `BreadcrumbList`, `FAQPage`, `hasMap`, `sameAs`, or official logo object. | Needs upgrade |
| **AEO / FAQ Content** | No structured, crawlable FAQ blocks with direct engineering answers on core pages. | Missing |
| **Canonical Domain** | `site.ts` defaults to `https://www.harishhbuildtech.in`, while mobile screenshots showed `harishhbuildtech.com`. Requires final owner confirmation. | **Pending owner confirmation** |
| **Analytics & Conversion Tracking** | No privacy-safe event tracking helper or optional GA4 loader. | Missing |
| **Sitemaps** | `src/app/sitemap.ts` already covers static, service, project, and property routes. | Good baseline |
| **Mobile Hero & Header** | Resolved in commit `6428f5e` (`hidden lg:flex` wrapper for CTA button + `100svh` full-bleed `fit="cover"` hero). | Fixed |

## Core Preservation Requirements
- Preserve approved navy/gold theme, `Cormorant Garamond` display font, GSAP/Framer Motion animations, glassmorphism, marquee rows, 3D viewers, and exact 12-section homepage order.
- Do not modify `main` (`03426f9`) or `original-website` (`ede4c91`).

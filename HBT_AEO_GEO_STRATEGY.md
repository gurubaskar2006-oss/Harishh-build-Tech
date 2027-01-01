# HBT AEO & GEO Strategy

## Answer Engine Optimisation (AEO)
- Direct, engineer-grounded Q&A blocks deployed using server-rendered HTML `<details>` elements and `FAQPage` JSON-LD (`src/components/ui/FaqSection.tsx`).
- Live on `/about` (`generalConstructionFaqs`) and `/services/waterproofing` (`waterproofingFaqs`).
- Zero fabricated pricing, timelines, or guarantees.

## Generative Engine Optimisation (GEO)
- Unified `@id`-linked `Organization` + `GeneralContractor` + `WebSite` entity graph helps AI search engines (Google AI Overviews, ChatGPT Search, Perplexity, Copilot, Gemini) accurately identify Harishh Build Tech & Soumiya Constructions in Dindigul.
- Production `robots.ts` explicitly allows documented search discovery crawlers (`Googlebot`, `Googlebot-Image`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Applebot`).
- Model-training crawlers (`GPTBot`, `CCBot`) are left separate pending owner approval.
- All preview deployments are blocked with both `X-Robots-Tag: noindex, nofollow, noarchive` and `robots.txt` `Disallow: /`.

# HBT Search Console, Bing & GA4 Setup Guide

## Required Environment Variables (Set in Vercel Production Only)
1. `NEXT_PUBLIC_SITE_URL` — Final verified canonical domain (confirm `.com` vs `.in`)
2. `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Meta tag content from Google Search Console
3. `NEXT_PUBLIC_BING_SITE_VERIFICATION` — Meta tag content from Bing Webmaster Tools
4. `NEXT_PUBLIC_GA_MEASUREMENT_ID` — GA4 Measurement ID (`G-XXXXXXXXXX`)

> GA4 script only loads when `IS_PRODUCTION_INDEXABLE === true` so preview traffic never pollutes production analytics.

## Post-Launch Steps
1. Verify ownership in Google Search Console (Domain property preferred via DNS TXT).
2. Submit `https://<canonical-domain>/sitemap.xml`.
3. Inspect and request indexing for `/`, `/services/building-construction`, `/services/waterproofing`, `/services/interior-works`, `/services/exterior-works`, `/services/structural-renovation`, `/services/industrial-construction`, `/projects`, `/about`, and `/contact`.
4. Request homepage recrawl after favicon deployment so Google updates the search result icon.
5. Import the verified GSC property into Bing Webmaster Tools.

import type { MetadataRoute } from "next";
import { IS_PRODUCTION_INDEXABLE, SITE_URL } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  if (!IS_PRODUCTION_INDEXABLE) {
    // Allow crawlers to fetch preview pages so they can discover and obey
    // the X-Robots-Tag: noindex header and <meta name="robots" content="noindex">.
    // Omit sitemap and host so previews are never associated with production.
    return {
      rules: [
        {
          userAgent: "*",
          allow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        // Documented search discovery crawlers for AI-powered search citations.
        // Model-training crawlers (e.g., GPTBot, CCBot) are intentionally not
        // granted separate expanded access pending business-owner confirmation.
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Bingbot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Applebot",
        ],
        allow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

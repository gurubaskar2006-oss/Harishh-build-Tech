import type { MetadataRoute } from "next";
import { IS_PRODUCTION_INDEXABLE, SITE_URL } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  if (!IS_PRODUCTION_INDEXABLE) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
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
        // given separate expanded access pending business-owner confirmation.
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

import type { MetadataRoute } from "next";
import { getSiteOrigin, isSiteIndexingEnabled } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const siteOrigin = getSiteOrigin();

  if (!isSiteIndexingEnabled() || !siteOrigin) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteOrigin}/sitemap.xml`,
  };
}

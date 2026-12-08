import type { MetadataRoute } from "next";
import { serviceSlugs } from "@/data/service-slugs";
import { workSlugs } from "@/data/work-slugs";
import { locales } from "@/lib/i18n";
import { getSiteOrigin, isSiteIndexingEnabled } from "@/lib/seo";

const indexablePaths = [
  "",
  "/services",
  ...serviceSlugs.map((slug) => `/services/${slug}`),
  "/works",
  ...workSlugs.map((slug) => `/works/${slug}`),
  "/calculator",
  "/about",
  "/contacts",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const siteOrigin = getSiteOrigin();
  if (!isSiteIndexingEnabled() || !siteOrigin) return [];

  const absoluteUrl = (locale: (typeof locales)[number], path: string) =>
    new URL(`/${locale}${path}`, siteOrigin).toString();

  return locales.flatMap((locale) =>
    indexablePaths.map((path) => ({
      url: absoluteUrl(locale, path),
      alternates: {
        languages: {
          ru: absoluteUrl("ru", path),
          kk: absoluteUrl("kk", path),
        },
      },
    })),
  );
}

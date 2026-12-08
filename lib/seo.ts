import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n";

export type SeoImage = {
  src: string;
  alt: string;
};

const PREVIEW_HOST_SUFFIXES = [
  "vercel.app",
  "netlify.app",
  "pages.dev",
  "web.app",
  "localhost",
  "local",
  "test",
  "invalid",
  "example",
] as const;
const RESERVED_EXAMPLE_HOSTS = new Set([
  "example.com",
  "example.org",
  "example.net",
]);
const OPEN_GRAPH_IMAGE_PATHS: Readonly<Record<string, string>> = {
  "/images/hero-detailing.webp": "/images/og/hero-detailing-og.jpg",
  "/images/finish-detail.webp": "/images/og/finish-detail-og.jpg",
  "/images/interior-detail.webp": "/images/og/interior-detail-og.jpg",
  "/images/wheel-detail.webp": "/images/og/wheel-detail-og.jpg",
};

const NOINDEX_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
};

function isPreviewHost(hostname: string): boolean {
  return PREVIEW_HOST_SUFFIXES.some(
    (suffix) => hostname === suffix || hostname.endsWith(`.${suffix}`),
  );
}

export function getSiteOrigin(): string | null {
  const configuredUrl = process.env.SITE_URL?.trim();
  if (!configuredUrl) return null;

  try {
    const url = new URL(configuredUrl);
    const hostname = url.hostname.toLowerCase();
    const hostWithoutIpv6Brackets = hostname.replace(/^\[|\]$/g, "");
    const isIpAddress =
      /^(?:\d{1,3}\.){3}\d{1,3}$/.test(hostname) ||
      hostname.includes(":");

    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.port ||
      url.pathname !== "/" ||
      url.search ||
      url.hash ||
      !hostname.includes(".") ||
      isIpAddress ||
      RESERVED_EXAMPLE_HOSTS.has(hostname) ||
      hostWithoutIpv6Brackets === "localhost" ||
      isPreviewHost(hostname)
    ) {
      return null;
    }

    return url.origin;
  } catch {
    return null;
  }
}

export function isSiteIndexingEnabled(): boolean {
  return (
    process.env.SITE_INDEXING_ENABLED?.trim().toLowerCase() === "true" &&
    getSiteOrigin() !== null
  );
}

export function getSiteRobotsMetadata(): NonNullable<Metadata["robots"]> {
  return isSiteIndexingEnabled()
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
        },
      }
    : NOINDEX_ROBOTS;
}

function localizedPath(pathname: string, locale: Locale): string {
  const prefix = `/${locale}`;
  if (pathname !== prefix && !pathname.startsWith(`${prefix}/`)) {
    throw new Error(`SEO path does not match locale ${locale}: ${pathname}`);
  }

  return pathname.slice(prefix.length);
}

function openGraphLocale(locale: Locale): string {
  return locale === "ru" ? "ru_RU" : "kk_KZ";
}

export function withLocalizedMetadata(
  locale: Locale,
  pathname: string,
  metadata: Metadata,
  options: { image?: SeoImage; noindex?: boolean } = {},
): Metadata {
  const origin = getSiteOrigin();
  const routeSuffix = localizedPath(pathname, locale);
  const title = typeof metadata.title === "string" ? metadata.title : "Auto Studio";
  const description =
    typeof metadata.description === "string" ? metadata.description : "";
  const otherLocale = locale === "ru" ? "kk" : "ru";
  const ogLocale = openGraphLocale(locale);
  const otherOgLocale = openGraphLocale(otherLocale);

  const alternates: Metadata["alternates"] = origin
    ? {
        canonical: new URL(pathname, origin).toString(),
        languages: Object.fromEntries(
          locales.map((language) => [
            language,
            new URL(`/${language}${routeSuffix}`, origin).toString(),
          ]),
        ),
      }
    : undefined;

  const imagePath = options.image
    ? OPEN_GRAPH_IMAGE_PATHS[options.image.src]
    : undefined;
  const imageUrl = origin && imagePath ? new URL(imagePath, origin).toString() : undefined;

  return {
    ...metadata,
    ...(alternates ? { alternates } : {}),
    openGraph: {
      type: "website",
      siteName: "Auto Studio",
      title,
      description,
      locale: ogLocale,
      alternateLocale: [otherOgLocale],
      ...(origin ? { url: new URL(pathname, origin).toString() } : {}),
      ...(imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                width: 1200,
                height: 630,
                type: "image/jpeg",
                alt: options.image?.alt,
              },
            ],
          }
        : {}),
    },
    ...(options.noindex ? { robots: NOINDEX_ROBOTS } : {}),
  };
}

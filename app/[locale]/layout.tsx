import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import {
  getSiteOrigin,
  getSiteRobotsMetadata,
  withLocalizedMetadata,
} from "@/lib/seo";
import "../globals.css";

const autoFontLatin = localFont({
  src: "../fonts/NotoSans-latin.woff2",
  variable: "--font-auto-latin",
  weight: "400 900",
  display: "swap",
});

const autoFontCyrillic = localFont({
  src: "../fonts/NotoSans-cyrillic.woff2",
  variable: "--font-auto-cyrillic",
  weight: "400 900",
  display: "swap",
});

const autoFontCyrillicExt = localFont({
  src: "../fonts/NotoSans-cyrillic-ext.woff2",
  variable: "--font-auto-cyrillic-ext",
  weight: "400 900",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type LocaleLayoutProps = LayoutProps<"/[locale]">;

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) notFound();

  const copy = getDictionary(rawLocale);

  return (
    <html
      lang={rawLocale}
      className={`${autoFontLatin.variable} ${autoFontCyrillic.variable} ${autoFontCyrillicExt.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          {copy.placeholder.skipLink}
        </a>
        <SiteHeader locale={rawLocale} copy={copy} />
        <main className="site-main" id="main-content">
          {children}
        </main>
        <SiteFooter locale={rawLocale} copy={copy} />
      </body>
    </html>
  );
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const copy = getDictionary(rawLocale);
  const siteOrigin = getSiteOrigin();

  return withLocalizedMetadata(
    rawLocale,
    `/${rawLocale}`,
    {
      title: copy.metadata.title,
      description: copy.metadata.description,
      icons: { icon: "/favicon.ico" },
      robots: getSiteRobotsMetadata(),
      ...(siteOrigin ? { metadataBase: new URL(siteOrigin) } : {}),
    },
    {
      image: {
        src: "/images/hero-detailing.webp",
        alt: copy.metadata.description,
      },
    },
  );
}

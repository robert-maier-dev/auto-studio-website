import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/home-page";
import { getHomeContent } from "@/data/home";
import { isLocale } from "@/lib/i18n";
import { withLocalizedMetadata } from "@/lib/seo";

type LocalePageProps = PageProps<"/[locale]">;

export default async function LocaleHomePage({ params }: LocalePageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  return <HomePage locale={rawLocale} content={getHomeContent(rawLocale)} />;
}

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const content = getHomeContent(rawLocale);
  return withLocalizedMetadata(
    rawLocale,
    `/${rawLocale}`,
    content.metadata,
    {
      image: {
        src: "/images/hero-detailing.webp",
        alt: content.hero.imageAlt,
      },
    },
  );
}

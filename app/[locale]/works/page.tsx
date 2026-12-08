import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkCatalogPage } from "@/components/work-catalog-page";
import { getWorkSummaries, workCatalogCopy } from "@/data/works";
import { isLocale } from "@/lib/i18n";
import { withLocalizedMetadata } from "@/lib/seo";

type WorksPageProps = PageProps<"/[locale]/works">;

export default async function WorksPage({ params }: WorksPageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  return <WorkCatalogPage locale={rawLocale} />;
}

export async function generateMetadata({ params }: WorksPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const copy = workCatalogCopy[rawLocale];
  const featuredImage = getWorkSummaries(rawLocale)[0]?.image;
  return withLocalizedMetadata(
    rawLocale,
    `/${rawLocale}/works`,
    copy.metadata,
    featuredImage
      ? { image: { src: featuredImage.src, alt: featuredImage.alt[rawLocale] } }
      : {},
  );
}

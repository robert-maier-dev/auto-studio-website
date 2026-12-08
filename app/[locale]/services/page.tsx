import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceCatalogPage } from "@/components/service-catalog-page";
import { serviceCatalogCopy } from "@/data/services";
import { isLocale } from "@/lib/i18n";
import { withLocalizedMetadata } from "@/lib/seo";

type ServicesPageProps = PageProps<"/[locale]/services">;

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  return <ServiceCatalogPage locale={rawLocale} />;
}

export async function generateMetadata({
  params,
}: ServicesPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const copy = serviceCatalogCopy[rawLocale];
  return withLocalizedMetadata(
    rawLocale,
    `/${rawLocale}/services`,
    copy.metadata,
    {
      image: {
        src: "/images/finish-detail.webp",
        alt: copy.visualAlt,
      },
    },
  );
}

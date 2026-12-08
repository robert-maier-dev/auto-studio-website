import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/service-detail-page";
import {
  getService,
  serviceSlugs,
} from "@/data/services";
import { isLocale } from "@/lib/i18n";
import { withLocalizedMetadata } from "@/lib/seo";

type ServicePageProps = PageProps<"/[locale]/services/[slug]">;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();

  const service = getService(slug, rawLocale);
  if (!service) notFound();

  const relatedServices = service.relatedSlugs.flatMap((relatedSlug) => {
    const relatedService = getService(relatedSlug, rawLocale);
    return relatedService ? [relatedService] : [];
  });

  return (
    <ServiceDetailPage
      locale={rawLocale}
      service={service}
      relatedServices={relatedServices}
    />
  );
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();

  const service = getService(slug, rawLocale);
  if (!service) notFound();

  return withLocalizedMetadata(
    rawLocale,
    `/${rawLocale}/services/${slug}`,
    service.content.seo,
    {
      image: {
        src: service.image,
        alt: service.imageAlt[rawLocale],
      },
    },
  );
}

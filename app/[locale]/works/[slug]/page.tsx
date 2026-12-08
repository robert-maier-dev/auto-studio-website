import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { WorkDetailPage } from "@/components/work-detail-page";
import { getService } from "@/data/services";
import { getWork, getWorkSummary, workSlugs } from "@/data/works";
import { isLocale } from "@/lib/i18n";
import { withLocalizedMetadata } from "@/lib/seo";

type WorkPageProps = PageProps<"/[locale]/works/[slug]">;
type ResolvedWorkPageProps = Pick<WorkPageProps, "params">;

export function generateStaticParams() {
  return workSlugs.map((slug) => ({ slug }));
}

export default function WorkPage({ params }: WorkPageProps) {
  return (
    <Suspense fallback={<WorkPageFallback />}>
      <ResolvedWorkPage params={params} />
    </Suspense>
  );
}

async function ResolvedWorkPage({ params }: ResolvedWorkPageProps) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();

  const work = getWork(slug, rawLocale);
  if (!work) notFound();

  const relatedService = getService(work.relatedService, rawLocale);
  if (!relatedService) {
    throw new Error("Work references an unknown service: " + work.slug);
  }

  const relatedWorks = work.relatedWorks.map((relatedSlug) =>
    getWorkSummary(relatedSlug, rawLocale),
  );

  return (
    <WorkDetailPage
      locale={rawLocale}
      work={work}
      relatedService={relatedService}
      relatedWorks={relatedWorks}
    />
  );
}

function WorkPageFallback() {
  return (
    <section className="work-page-fallback" aria-busy="true">
      <div className="page-container" aria-hidden="true">
        <div className="work-page-fallback__crumb" />
        <div className="work-page-fallback__hero">
          <div>
            <div className="work-page-fallback__line work-page-fallback__line--short" />
            <div className="work-page-fallback__title" />
            <div className="work-page-fallback__line" />
            <div className="work-page-fallback__line work-page-fallback__line--medium" />
          </div>
          <div className="work-page-fallback__visual" />
        </div>
      </div>
    </section>
  );
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();

  const work = getWork(slug, rawLocale);
  if (!work) notFound();
  const openGraphImage = work.images.find(
    (image) => !image.src.toLowerCase().endsWith(".svg"),
  );

  return withLocalizedMetadata(
    rawLocale,
    `/${rawLocale}/works/${slug}`,
    work.content.seo,
    {
      ...(openGraphImage
        ? {
            image: {
              src: openGraphImage.src,
              alt: openGraphImage.alt[rawLocale],
            },
          }
        : {}),
    },
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPage } from "@/components/about-page";
import { companyPages } from "@/data/company-pages";
import { getDictionary, isLocale } from "@/lib/i18n";
import { withLocalizedMetadata } from "@/lib/seo";

type AboutRouteProps = PageProps<"/[locale]/about">;

export default async function AboutRoute({ params }: AboutRouteProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const dictionary = getDictionary(rawLocale);
  const copy = companyPages[rawLocale];
  return (
    <AboutPage
      locale={rawLocale}
      copy={copy.about}
      breadcrumbLabel={copy.breadcrumbs.label}
      homeLabel={copy.breadcrumbs.home}
      pageLabel={dictionary.pages.about}
    />
  );
}

export async function generateMetadata({ params }: AboutRouteProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const copy = companyPages[rawLocale].about;
  return withLocalizedMetadata(
    rawLocale,
    `/${rawLocale}/about`,
    copy.metadata,
    { image: { src: copy.hero.image.src, alt: copy.hero.image.alt } },
  );
}

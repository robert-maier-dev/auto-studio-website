import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrivacyPage } from "@/components/privacy-page";
import { companyPages } from "@/data/company-pages";
import { getDictionary, isLocale } from "@/lib/i18n";
import { withLocalizedMetadata } from "@/lib/seo";

type PrivacyRouteProps = PageProps<"/[locale]/privacy">;

export default async function PrivacyRoute({ params }: PrivacyRouteProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const dictionary = getDictionary(rawLocale);
  const copy = companyPages[rawLocale];
  return (
    <PrivacyPage
      locale={rawLocale}
      copy={copy.privacy}
      breadcrumbLabel={copy.breadcrumbs.label}
      homeLabel={copy.breadcrumbs.home}
      pageLabel={dictionary.pages.privacy}
    />
  );
}

export async function generateMetadata({ params }: PrivacyRouteProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  return withLocalizedMetadata(
    rawLocale,
    `/${rawLocale}/privacy`,
    companyPages[rawLocale].privacy.metadata,
    { noindex: true },
  );
}

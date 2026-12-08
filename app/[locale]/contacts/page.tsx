import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactsPage } from "@/components/contacts-page";
import { companyPages } from "@/data/company-pages";
import { getDictionary, isLocale } from "@/lib/i18n";
import { withLocalizedMetadata } from "@/lib/seo";

type ContactsRouteProps = PageProps<"/[locale]/contacts">;

export default async function ContactsRoute({ params }: ContactsRouteProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const dictionary = getDictionary(rawLocale);
  const copy = companyPages[rawLocale];
  return (
    <ContactsPage
      locale={rawLocale}
      copy={copy.contacts}
      breadcrumbLabel={copy.breadcrumbs.label}
      homeLabel={copy.breadcrumbs.home}
      pageLabel={dictionary.pages.contacts}
    />
  );
}

export async function generateMetadata({ params }: ContactsRouteProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const copy = companyPages[rawLocale].contacts;
  return withLocalizedMetadata(
    rawLocale,
    `/${rawLocale}/contacts`,
    copy.metadata,
    { image: { src: copy.hero.image.src, alt: copy.hero.image.alt } },
  );
}

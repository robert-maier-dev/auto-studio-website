import Image from "next/image";
import Link from "next/link";
import type { CompanyPagesLocale } from "@/data/company-pages";
import type { Locale } from "@/lib/i18n";
import { CompanyBreadcrumbs } from "@/components/company-page-primitives";

type ContactsPageProps = {
  locale: Locale;
  copy: CompanyPagesLocale["contacts"];
  breadcrumbLabel: string;
  homeLabel: string;
  pageLabel: string;
};

export function ContactsPage({
  locale,
  copy,
  breadcrumbLabel,
  homeLabel,
  pageLabel,
}: ContactsPageProps) {
  return (
    <div className="company-page contacts-page">
      <section className="company-hero company-hero--contacts" aria-labelledby="contacts-title">
        <div className="company-hero__image">
          <Image
            src={copy.hero.image.src}
            alt={copy.hero.image.alt}
            fill
            preload
            sizes="100vw"
          />
        </div>
        <div className="company-hero__shade" aria-hidden="true" />
        <div className="page-container company-hero__inner">
          <CompanyBreadcrumbs
            locale={locale}
            label={breadcrumbLabel}
            home={homeLabel}
            current={pageLabel}
            light
          />
          <div className={`company-hero__copy${locale === "kk" ? " company-hero__copy--kk" : ""}`}>
            <p className="home-eyebrow home-eyebrow--light">
              <span className="home-eyebrow__dot" aria-hidden="true" />
              {copy.hero.eyebrow}
            </p>
            <h1 id="contacts-title">{copy.hero.title}</h1>
            <p className="company-hero__description">{copy.hero.description}</p>
          </div>
          <p className="company-hero__caption">{copy.hero.image.caption}</p>
        </div>
      </section>

      <section className="contacts-notice-section home-section" aria-labelledby="contacts-notice-title">
        <div className="page-container">
          <div className="contacts-notice" role="note">
            <span aria-hidden="true">!</span>
            <div>
              <p className="home-eyebrow">{copy.channels.eyebrow}</p>
              <h2 id="contacts-notice-title">{copy.notice}</h2>
            </div>
          </div>
        </div>
      </section>

      <section className="contacts-channels home-section" aria-labelledby="contacts-channels-title">
        <div className="page-container contacts-channels__layout">
          <div>
            <p className="home-eyebrow">{copy.channels.eyebrow}</p>
            <h2 className="home-heading" id="contacts-channels-title">
              {copy.channels.title}
            </h2>
            <p className="contacts-channels__description">{copy.channels.description}</p>
          </div>
          <ul className="contacts-channel-list">
            {copy.channels.items.map((item, index) => (
              <li key={item.title}>
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="contacts-location" aria-labelledby="contacts-location-title">
        <div className="page-container contacts-location__layout">
          <div>
            <p className="home-eyebrow home-eyebrow--light">{copy.location.eyebrow}</p>
            <h2 className="home-heading home-heading--light" id="contacts-location-title">
              {copy.location.title}
            </h2>
          </div>
          <div>
            <p>{copy.location.description}</p>
            <p className="contacts-location__status" role="note">
              {copy.location.status}
            </p>
          </div>
        </div>
      </section>

      <section className="contacts-actions home-section" aria-labelledby="contacts-actions-title">
        <div className="page-container">
          <p className="home-eyebrow">{copy.actions.eyebrow}</p>
          <div className="contacts-actions__layout">
            <div>
              <h2 className="home-heading" id="contacts-actions-title">
                {copy.actions.title}
              </h2>
              <p>{copy.actions.description}</p>
            </div>
            <div className="contacts-actions__links">
              <Link className="home-button home-button--dark" href={`/${locale}/services`}>
                {copy.actions.services} <span aria-hidden="true">↗</span>
              </Link>
              <Link className="home-button home-button--outline-dark" href={`/${locale}/calculator`}>
                {copy.actions.calculator} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <nav className="contacts-more" aria-label={copy.more.eyebrow}>
            <span>{copy.more.eyebrow}</span>
            <Link href={`/${locale}/about`}>{copy.more.about}</Link>
            <Link href={`/${locale}/privacy`}>{copy.more.privacy}</Link>
          </nav>
        </div>
      </section>
    </div>
  );
}

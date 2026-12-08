import Image from "next/image";
import Link from "next/link";
import { getServiceSummaries } from "@/data/services";
import type { CompanyPagesLocale } from "@/data/company-pages";
import type { Locale } from "@/lib/i18n";
import { CompanyBreadcrumbs } from "@/components/company-page-primitives";

type AboutPageProps = {
  locale: Locale;
  copy: CompanyPagesLocale["about"];
  breadcrumbLabel: string;
  homeLabel: string;
  pageLabel: string;
};

export function AboutPage({
  locale,
  copy,
  breadcrumbLabel,
  homeLabel,
  pageLabel,
}: AboutPageProps) {
  const services = getServiceSummaries(locale);

  return (
    <div className="company-page about-page">
      <section className="company-hero" aria-labelledby="about-title">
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
            <h1 id="about-title">{copy.hero.title}</h1>
            <p className="company-hero__description">
              {copy.hero.description}
            </p>
            <p className="company-demo-notice" role="note">
              <span aria-hidden="true">A.</span>
              {copy.hero.demoNotice}
            </p>
            <div className="home-hero__actions">
              <Link
                className="home-button home-button--lime"
                href={`/${locale}/services`}
              >
                {copy.hero.servicesAction}
                <span aria-hidden="true">↗</span>
              </Link>
              <Link
                className="home-button home-button--outline"
                href={`/${locale}/contacts`}
              >
                {copy.hero.contactsAction}
              </Link>
            </div>
          </div>
          <p className="company-hero__caption">{copy.hero.image.caption}</p>
        </div>
      </section>

      <section className="company-introduction home-section" aria-labelledby="about-intro-title">
        <div className="page-container company-introduction__layout">
          <div>
            <p className="home-eyebrow">{copy.introduction.eyebrow}</p>
            <h2 className="home-heading" id="about-intro-title">
              {copy.introduction.title}
            </h2>
          </div>
          <div className="company-introduction__body">
            {copy.introduction.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="company-principles" aria-labelledby="about-principles-title">
        <div className="page-container">
          <div className="company-section-heading">
            <p className="home-eyebrow home-eyebrow--light">
              {copy.principles.eyebrow}
            </p>
            <h2 className="home-heading home-heading--light" id="about-principles-title">
              {copy.principles.title}
            </h2>
          </div>
          <ol className="company-principles__list">
            {copy.principles.items.map((item, index) => (
              <li key={item.title}>
                <span className="company-principles__number" aria-hidden="true">
                  0{index + 1}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="company-distinction home-section" aria-labelledby="about-distinction-title">
        <div className="page-container">
          <p className="home-eyebrow">{copy.distinction.eyebrow}</p>
          <h2 className="home-heading" id="about-distinction-title">
            {copy.distinction.title}
          </h2>
          <div className="company-distinction__columns">
            <article>
              <span aria-hidden="true">01</span>
              <h3>{copy.distinction.everydayTitle}</h3>
              <p>{copy.distinction.everydayText}</p>
            </article>
            <article>
              <span aria-hidden="true">02</span>
              <h3>{copy.distinction.specialistTitle}</h3>
              <p>{copy.distinction.specialistText}</p>
            </article>
          </div>
          <p className="company-muted-note">{copy.distinction.note}</p>
        </div>
      </section>

      <section className="company-gallery home-section" aria-labelledby="about-gallery-title">
        <div className="page-container">
          <div className="company-gallery__heading">
            <div>
              <p className="home-eyebrow">{copy.gallery.eyebrow}</p>
              <h2 className="home-heading" id="about-gallery-title">
                {copy.gallery.title}
              </h2>
            </div>
            <p>{copy.gallery.description}</p>
          </div>
          <ul className="company-gallery__grid">
            {copy.gallery.items.map((item, index) => (
              <li className={`company-gallery__item company-gallery__item--${index + 1}`} key={item.src}>
                <div className="company-gallery__image">
                  <Image src={item.src} alt={item.alt} fill sizes="(max-width: 48rem) 100vw, 33vw" />
                  <span className="company-gallery__index" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>
                <p>{item.caption}</p>
              </li>
            ))}
          </ul>
          <p className="company-gallery__note" role="note">
            {copy.gallery.demoNote}
          </p>
        </div>
      </section>

      <section className="company-services home-section" aria-labelledby="about-services-title">
        <div className="page-container">
          <div className="home-section__intro home-section__intro--split">
            <div>
              <p className="home-eyebrow">{copy.services.eyebrow}</p>
              <h2 className="home-heading" id="about-services-title">
                {copy.services.title}
              </h2>
            </div>
            <div className="home-section__intro-side">
              <p>{copy.services.description}</p>
              <Link className="home-text-link" href={`/${locale}/services`}>
                {copy.services.link} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <ol className="company-service-list">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/${locale}/services/${service.slug}`}>
                  <span className="company-service-list__number">{service.number}</span>
                  <span className="company-service-list__copy">
                    <span className="company-service-list__category">{service.category}</span>
                    <span className="company-service-list__title">{service.title}</span>
                    <span className="company-service-list__description">{service.description}</span>
                  </span>
                  <span className="company-service-list__arrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-cta company-final-cta" aria-labelledby="about-cta-title">
        <div className="page-container home-cta__inner">
          <div>
            <p className="home-eyebrow home-eyebrow--light">{copy.cta.eyebrow}</p>
            <h2 className="home-heading home-heading--light" id="about-cta-title">
              {copy.cta.title}
            </h2>
            <p className="home-cta__description">{copy.cta.description}</p>
          </div>
          <Link className="home-button home-button--lime" href={`/${locale}/services`}>
            {copy.cta.link} <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <span className="home-cta__mark" aria-hidden="true">A</span>
      </section>
    </div>
  );
}

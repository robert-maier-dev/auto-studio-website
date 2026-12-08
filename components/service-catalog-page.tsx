import Image from "next/image";
import Link from "next/link";
import { getServices, serviceCatalogCopy } from "@/data/services";
import type { Locale } from "@/lib/i18n";

type ServiceCatalogPageProps = {
  locale: Locale;
};

export function ServiceCatalogPage({ locale }: ServiceCatalogPageProps) {
  const copy = serviceCatalogCopy[locale];
  const catalog = getServices(locale);

  return (
    <div className="services-page">
      <section className="services-intro" aria-labelledby="services-title">
        <div className="page-container services-intro__layout">
          <div className="services-intro__copy">
            <p className="home-eyebrow">{copy.eyebrow}</p>
            <h1 className="services-intro__title" id="services-title">
              {copy.title}
            </h1>
            <p className="services-intro__description">{copy.introduction}</p>
            <div className="services-intro__count" aria-label={copy.indexLabel}>
              <span>06</span>
              <span>{copy.indexLabel}</span>
            </div>
          </div>

          <figure className="services-intro__visual">
            <Image
              src="/images/finish-detail.webp"
              alt={copy.visualAlt}
              fill
              preload
              sizes="(max-width: 767px) 100vw, 48vw"
            />
            <figcaption>{copy.visualLabel}</figcaption>
            <span className="services-intro__visual-index" aria-hidden="true">
              01 — 06
            </span>
          </figure>
        </div>
      </section>

      <section
        className="service-catalog"
        aria-labelledby="service-catalog-title"
      >
        <div className="page-container">
          <div className="service-catalog__heading">
            <p className="home-eyebrow">{copy.indexLabel}</p>
            <h2 className="home-heading" id="service-catalog-title">
              {copy.gridTitle}
            </h2>
          </div>

          <div className="service-catalog__grid">
            {catalog.map((service, index) => (
              <article
                className={"service-tile service-tile--" + (index + 1)}
                key={service.slug}
              >
                <Link
                  className="service-tile__link"
                  href={"/" + locale + "/services/" + service.slug}
                >
                  <div className="service-tile__media">
                    <Image
                      src={service.image}
                      alt={service.imageAlt[locale]}
                      fill
                      sizes="(max-width: 699px) 100vw, (max-width: 1023px) 50vw, 42vw"
                    />
                    <span className="service-tile__demo">
                      {copy.demoLabel}
                    </span>
                    <span
                      className="service-tile__number"
                      aria-hidden="true"
                    >
                      {service.number}
                    </span>
                  </div>
                  <div className="service-tile__body">
                    <p className="service-tile__category">
                      {service.content.category}
                    </p>
                    <h3>{service.content.title}</h3>
                    <p className="service-tile__description">
                      {service.content.shortDescription}
                    </p>
                    <span className="service-tile__action">
                      {copy.detailAction}
                      <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-cta" aria-labelledby="services-cta-title">
        <div className="page-container services-cta__inner">
          <div>
            <p className="home-eyebrow home-eyebrow--light">
              {copy.ctaEyebrow}
            </p>
            <h2 className="home-heading home-heading--light" id="services-cta-title">
              {copy.ctaTitle}
            </h2>
            <p className="services-cta__description">{copy.ctaDescription}</p>
          </div>
          <Link className="home-button home-button--lime" href={"/" + locale + "/contacts"}>
            {copy.ctaLink}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

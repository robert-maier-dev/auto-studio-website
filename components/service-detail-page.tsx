import Image from "next/image";
import Link from "next/link";
import {
  serviceDetailCopy,
  type LocalizedService,
} from "@/data/services";
import type { Locale } from "@/lib/i18n";

type ServiceDetailPageProps = {
  locale: Locale;
  service: LocalizedService;
  relatedServices: LocalizedService[];
};

export function ServiceDetailPage({
  locale,
  service,
  relatedServices,
}: ServiceDetailPageProps) {
  const labels = serviceDetailCopy[locale];
  const content = service.content;
  const catalogHref = "/" + locale + "/services";

  return (
    <article className={"service-detail service-detail--" + service.slug}>
      <header className="service-detail__hero">
        <div className="page-container">
          <nav className="service-breadcrumbs" aria-label={labels.breadcrumbs}>
            <ol>
              <li>
                <Link href={"/" + locale}>{labels.home}</Link>
                <span aria-hidden="true">/</span>
              </li>
              <li>
                <Link href={catalogHref}>{labels.services}</Link>
                <span aria-hidden="true">/</span>
              </li>
              <li aria-current="page">{content.title}</li>
            </ol>
          </nav>

          <div className="service-detail__hero-grid">
            <div className="service-detail__hero-copy">
              <p className="service-detail__number">
                {service.number} <span aria-hidden="true">/</span> 06
              </p>
              <p className="home-eyebrow home-eyebrow--light">
                {content.category}
              </p>
              <h1 id="service-title">{content.title}</h1>
              <p className="service-detail__introduction">
                {content.introduction}
              </p>
              <Link
                className="service-detail__back service-detail__back--light"
                href={catalogHref}
              >
                <span aria-hidden="true">←</span>
                {labels.backToCatalog}
              </Link>
            </div>

            <figure className="service-detail__visual">
              <Image
                src={service.image}
                alt={service.imageAlt[locale]}
                fill
                preload
                sizes="(max-width: 767px) 100vw, 52vw"
              />
              <figcaption>{labels.demoNotice}</figcaption>
              <span className="service-detail__visual-number" aria-hidden="true">
                {service.number}
              </span>
            </figure>
          </div>
        </div>
      </header>

      <section className="service-detail__purpose" aria-labelledby="purpose-title">
        <div className="page-container service-detail__purpose-grid">
          <div className="service-detail__section-heading">
            <p className="home-eyebrow">{content.category}</p>
            <h2 className="home-heading" id="purpose-title">
              {content.purposeTitle}
            </h2>
          </div>
          <div className="service-detail__purpose-copy">
            <p>{content.purposeDescription}</p>
            <h3>{content.situationsTitle}</h3>
            <ul className="service-check-list">
              {content.situations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="service-detail__features" aria-labelledby="features-title">
        <div className="page-container">
          <div className="service-detail__section-heading service-detail__section-heading--wide">
            <p className="home-eyebrow">{labels.featuresLabel}</p>
            <h2 className="home-heading" id="features-title">
              {content.featuresTitle}
            </h2>
          </div>
          <ol className="service-feature-list">
            {content.features.map((feature, index) => (
              <li className="service-feature" key={feature.title}>
                <span className="service-feature__number" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="service-detail__scope" aria-labelledby="scope-title">
        <div className="page-container service-detail__scope-grid">
          <div className="service-detail__section-heading">
            <p className="home-eyebrow">{labels.scopeLabel}</p>
            <h2 className="home-heading" id="scope-title">
              {content.scopeTitle}
            </h2>
            <p className="service-detail__notice">{content.scopeNotice}</p>
          </div>
          <ol className="service-scope-list">
            {content.scope.map((item, index) => (
              <li key={item}>
                <span aria-hidden="true">0{index + 1}</span>
                <p>{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="service-detail__process" aria-labelledby="process-title">
        <div className="page-container">
          <div className="service-detail__process-intro">
            <p className="home-eyebrow home-eyebrow--light">
              {labels.stepLabel} 01 — 03
            </p>
            <h2 className="home-heading home-heading--light" id="process-title">
              {content.processTitle}
            </h2>
            <p>{content.processIntro}</p>
          </div>
          <ol className="service-process-list">
            {content.process.map((step, index) => (
              <li key={step.title}>
                <span className="service-process-list__number" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="service-detail__cost" aria-labelledby="cost-title">
        <div className="page-container service-cost-panel">
          <div className="service-cost-panel__copy">
            <p className="home-eyebrow">{labels.costEyebrow}</p>
            <h2 className="home-heading" id="cost-title">
              {content.priceTitle}
            </h2>
            <p>{content.priceText}</p>
          </div>
          <div className="service-cost-panel__details">
            <h3>
              {labels.costFactorsTitle}
            </h3>
            <ul className="service-check-list">
              {content.priceFactors.map((factor) => (
                <li key={factor}>{factor}</li>
              ))}
            </ul>
            <p className="service-detail__notice">{content.priceDisclaimer}</p>
          </div>
        </div>
      </section>

      <section className="service-detail__faq" aria-labelledby="service-faq-title">
        <div className="page-container service-detail__faq-grid">
          <div className="service-detail__section-heading">
            <p className="home-eyebrow">{labels.faqTitle}</p>
            <h2 className="home-heading" id="service-faq-title">
              {labels.faqHeading}
            </h2>
          </div>
          <div className="service-faq-list">
            {content.faq.map((item, index) => (
              <details className="service-faq" key={item.question}>
                <summary>
                  <span aria-hidden="true">0{index + 1}</span>
                  <span>{item.question}</span>
                  <span className="service-faq__toggle" aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section
          className="service-detail__related"
          aria-labelledby="related-services-title"
        >
          <div className="page-container">
            <div className="service-detail__related-heading">
              <p className="home-eyebrow">{labels.relatedTitle}</p>
              <h2 className="home-heading" id="related-services-title">
                {labels.relatedHeading}
              </h2>
            </div>
            <div className="related-service-list">
              {relatedServices.map((related) => (
                <Link
                  className="related-service"
                  href={"/" + locale + "/services/" + related.slug}
                  key={related.slug}
                >
                  <span className="related-service__number" aria-hidden="true">
                    {related.number}
                  </span>
                  <span className="related-service__copy">
                    <span>{related.content.category}</span>
                    <strong>{related.content.title}</strong>
                    <span>{related.content.shortDescription}</span>
                  </span>
                  <span className="related-service__arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="service-detail__cta" aria-labelledby="service-cta-title">
        <div className="page-container service-detail__cta-inner">
          <div>
            <p className="home-eyebrow home-eyebrow--light">
              {labels.ctaEyebrow}
            </p>
            <h2 className="home-heading home-heading--light" id="service-cta-title">
              {labels.ctaTitle}
            </h2>
            <p>{labels.ctaDescription}</p>
          </div>
          <div className="service-detail__cta-actions">
            <Link className="home-button home-button--lime" href={"/" + locale + "/contacts"}>
              {labels.ctaLink}
              <span aria-hidden="true">↗</span>
            </Link>
            <Link className="service-detail__back service-detail__back--light" href={catalogHref}>
              <span aria-hidden="true">←</span>
              {labels.backToCatalog}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

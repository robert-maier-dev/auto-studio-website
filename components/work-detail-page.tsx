import Image from "next/image";
import Link from "next/link";
import type { LocalizedService } from "@/data/services";
import {
  workCategoryLabels,
  workDetailCopy,
  type LocalizedWork,
  type WorkSummary,
} from "@/data/works";
import type { Locale } from "@/lib/i18n";

type WorkDetailPageProps = {
  locale: Locale;
  work: LocalizedWork;
  relatedService: LocalizedService;
  relatedWorks: WorkSummary[];
};

export function WorkDetailPage({
  locale,
  work,
  relatedService,
  relatedWorks,
}: WorkDetailPageProps) {
  const copy = workDetailCopy[locale];
  const category = workCategoryLabels[locale][work.category];
  const worksHref = "/" + locale + "/works";

  return (
    <article className={"work-detail work-detail--" + work.layout}>
      <header className="work-detail__hero">
        <div className="page-container">
          <nav className="work-breadcrumbs" aria-label={copy.breadcrumbs}>
            <ol>
              <li>
                <Link href={"/" + locale}>{copy.home}</Link>
                <span aria-hidden="true">/</span>
              </li>
              <li>
                <Link href={worksHref}>{copy.works}</Link>
                <span aria-hidden="true">/</span>
              </li>
              <li aria-current="page">{work.content.title}</li>
            </ol>
          </nav>

          <div className="work-detail__hero-grid">
            <div className="work-detail__hero-copy">
              <p className="work-detail__number">
                {work.number} <span aria-hidden="true">/</span> 06
              </p>
              <p className="home-eyebrow home-eyebrow--light">{category}</p>
              <span className="work-detail__badge">{copy.demoBadge}</span>
              <h1 id="work-title">{work.content.title}</h1>
              <p className="work-detail__introduction">
                {work.content.introduction}
              </p>
              <p className="work-detail__notice">{copy.demoNotice}</p>
              <Link className="work-detail__back" href={worksHref}>
                <span aria-hidden="true">←</span>
                {copy.backToWorks}
              </Link>
            </div>

            <figure className="work-detail__visual">
              <div className="work-detail__image">
                <Image
                  src={work.mainImage.src}
                  alt={work.mainImage.alt[locale]}
                  fill
                  preload
                  sizes="(max-width: 767px) 100vw, 54vw"
                  unoptimized={work.mainImage.src.endsWith(".svg")}
                />
              </div>
              <figcaption>{work.mainImage.caption[locale]}</figcaption>
              <span className="work-detail__visual-number" aria-hidden="true">
                {work.number}
              </span>
            </figure>
          </div>
        </div>
      </header>

      <section className="work-detail__concept" aria-labelledby="work-concept-title">
        <div className="page-container work-detail__concept-grid">
          <div className="work-detail__section-heading">
            <p className="home-eyebrow">{copy.conceptEyebrow}</p>
            <h2 className="home-heading" id="work-concept-title">
              {work.content.conceptTitle}
            </h2>
          </div>
          <div className="work-detail__description">
            <p className="work-detail__concept-copy">
              {work.content.conceptDescription}
            </p>
            {work.content.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {work.gallery.length > 0 && (
        <section className="work-detail__gallery" aria-labelledby="work-gallery-title">
          <div className="page-container">
            <div className="work-detail__gallery-heading">
              <div>
                <p className="home-eyebrow">{copy.galleryTitle}</p>
                <h2 className="home-heading" id="work-gallery-title">
                  {copy.galleryHeading}
                </h2>
              </div>
              <p>{copy.galleryDescription}</p>
            </div>
            <div className="work-gallery">
              {work.gallery.map((image, index) => (
                <figure className="work-gallery__item" key={image.src}>
                  <div className="work-gallery__media">
                    <Image
                      src={image.src}
                      alt={image.alt[locale]}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      unoptimized={image.src.endsWith(".svg")}
                    />
                    <span className="work-gallery__number" aria-hidden="true">
                      0{index + 2}
                    </span>
                  </div>
                  <figcaption>{image.caption[locale]}</figcaption>
                </figure>
              ))}
              <aside className="work-gallery__note">
                <p className="home-eyebrow">{copy.demoBadge}</p>
                <p>{copy.galleryDescription}</p>
              </aside>
            </div>
          </div>
        </section>
      )}

      <section className="work-detail__stages" aria-labelledby="work-stages-title">
        <div className="page-container">
          <div className="work-detail__stages-heading">
            <p className="home-eyebrow home-eyebrow--light">
              {copy.stagesEyebrow} <span aria-hidden="true">/ 03</span>
            </p>
            <h2 className="home-heading home-heading--light" id="work-stages-title">
              {work.content.stagesTitle}
            </h2>
            <p>{copy.stagesNotice}</p>
          </div>
          <ol className="work-stage-list">
            {work.content.stages.map((stage, index) => (
              <li className="work-stage" key={stage.title}>
                <span className="work-stage__number" aria-hidden="true">
                  0{index + 1}
                </span>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="work-detail__service" aria-labelledby="work-service-title">
        <div className="page-container work-service-panel">
          <div className="work-service-panel__index">
            <span aria-hidden="true">↗</span>
            <p className="home-eyebrow">{copy.serviceTitle}</p>
            <p>{relatedService.content.category}</p>
          </div>
          <div className="work-service-panel__copy">
            <h2 className="home-heading" id="work-service-title">
              {relatedService.content.title}
            </h2>
            <p>{relatedService.content.shortDescription}</p>
            <p className="work-service-panel__notice">
              {copy.serviceDescription}
            </p>
            <Link
              className="home-text-link"
              href={"/" + locale + "/services/" + relatedService.slug}
            >
              {copy.serviceAction}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {relatedWorks.length > 0 && (
        <section
          className="work-detail__related"
          aria-labelledby="related-works-title"
        >
          <div className="page-container">
            <div className="work-detail__related-heading">
              <p className="home-eyebrow">{copy.relatedTitle}</p>
              <h2 className="home-heading" id="related-works-title">
                {copy.relatedHeading}
              </h2>
            </div>
            <div className="related-work-list">
              {relatedWorks.map((related) => (
                <Link
                  className="related-work"
                  href={"/" + locale + "/works/" + related.slug}
                  key={related.slug}
                >
                  <span className="related-work__number" aria-hidden="true">
                    {related.number}
                  </span>
                  <span className="related-work__copy">
                    <span>{related.categoryLabel}</span>
                    <strong>{related.title}</strong>
                    <span>{related.shortDescription}</span>
                  </span>
                  <span className="related-work__arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="work-detail__cta" aria-labelledby="work-cta-title">
        <div className="page-container work-detail__cta-inner">
          <div>
            <p className="home-eyebrow home-eyebrow--light">{copy.ctaEyebrow}</p>
            <h2 className="home-heading home-heading--light" id="work-cta-title">
              {copy.ctaTitle}
            </h2>
            <p>{copy.ctaDescription}</p>
          </div>
          <div className="work-detail__cta-actions">
            <Link className="home-button home-button--lime" href={"/" + locale + "/contacts"}>
              {copy.contactLink}
              <span aria-hidden="true">↗</span>
            </Link>
            <Link className="work-detail__back" href={worksHref}>
              <span aria-hidden="true">←</span>
              {copy.backToWorks}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

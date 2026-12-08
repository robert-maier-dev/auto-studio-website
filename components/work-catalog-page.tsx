import Image from "next/image";
import Link from "next/link";
import {
  getWorkFilterOptions,
  getWorkSummaries,
  workCatalogCopy,
} from "@/data/works";
import type { Locale } from "@/lib/i18n";
import { WorkCatalogFilter } from "@/components/work-catalog-filter";

type WorkCatalogPageProps = {
  locale: Locale;
};

export function WorkCatalogPage({ locale }: WorkCatalogPageProps) {
  const copy = workCatalogCopy[locale];

  return (
    <div className="works-page">
      <section className="works-intro" aria-labelledby="works-title">
        <div className="page-container works-intro__layout">
          <div className="works-intro__copy">
            <p className="home-eyebrow">{copy.eyebrow}</p>
            <h1 className="works-intro__title" id="works-title">
              {copy.title}
            </h1>
            <p className="works-intro__description">{copy.introduction}</p>
            <p className="works-intro__notice">
              <span aria-hidden="true">✳</span>
              {copy.demoNotice}
            </p>
            <p className="works-intro__count">
              <span>06</span>
              <span>{copy.indexLabel}</span>
            </p>
          </div>

          <figure className="works-intro__visual">
            <Image
              src="/images/hero-detailing.webp"
              alt={copy.visualAlt}
              fill
              preload
              sizes="(max-width: 767px) 100vw, 48vw"
            />
            <figcaption>{copy.visualCaption}</figcaption>
            <span className="works-intro__visual-mark" aria-hidden="true">
              A / 06
            </span>
          </figure>
        </div>
      </section>

      <section className="works-catalog" aria-labelledby="works-catalog-title">
        <div className="page-container">
          <div className="works-catalog__heading">
            <div>
              <p className="home-eyebrow">{copy.indexLabel} / 06</p>
              <h2 className="home-heading" id="works-catalog-title">
                {copy.catalogTitle}
              </h2>
            </div>
            <Link className="home-text-link" href={"/" + locale + "/services"}>
              {copy.serviceCatalogAction}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <WorkCatalogFilter
            locale={locale}
            projects={getWorkSummaries(locale)}
            filters={getWorkFilterOptions(locale)}
            copy={{
              filterLabel: copy.filterLabel,
              resultCount: copy.resultCount,
              emptyTitle: copy.emptyTitle,
              emptyMessage: copy.emptyMessage,
              resetFilter: copy.resetFilter,
              detailAction: copy.detailAction,
              demoBadge: copy.demoBadge,
            }}
          />
        </div>
      </section>

      <section className="works-cta" aria-labelledby="works-cta-title">
        <div className="page-container works-cta__inner">
          <div>
            <p className="home-eyebrow home-eyebrow--light">{copy.ctaEyebrow}</p>
            <h2 className="home-heading home-heading--light" id="works-cta-title">
              {copy.ctaTitle}
            </h2>
            <p>{copy.ctaDescription}</p>
          </div>
          <Link
            className="home-button home-button--lime"
            href={"/" + locale + "/services"}
          >
            {copy.ctaLink}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

import type { CompanyPagesLocale } from "@/data/company-pages";
import type { Locale } from "@/lib/i18n";
import { CompanyBreadcrumbs } from "@/components/company-page-primitives";

type PrivacyPageProps = {
  locale: Locale;
  copy: CompanyPagesLocale["privacy"];
  breadcrumbLabel: string;
  homeLabel: string;
  pageLabel: string;
};

export function PrivacyPage({
  locale,
  copy,
  breadcrumbLabel,
  homeLabel,
  pageLabel,
}: PrivacyPageProps) {
  return (
    <div className="company-page privacy-page">
      <section className="privacy-hero" aria-labelledby="privacy-title">
        <div className="page-container privacy-hero__inner">
          <CompanyBreadcrumbs
            locale={locale}
            label={breadcrumbLabel}
            home={homeLabel}
            current={pageLabel}
          />
          <p className="home-eyebrow">{copy.hero.eyebrow}</p>
          <h1 className="home-heading" id="privacy-title">{copy.hero.title}</h1>
          <p className="privacy-hero__description">{copy.hero.description}</p>
          <p className="privacy-notice" role="note">
            <span aria-hidden="true">!</span>
            {copy.notice}
          </p>
        </div>
      </section>

      <div className="page-container privacy-body">
        <aside className="privacy-scope" role="note">
          <p className="home-eyebrow">{copy.scopeLabel}</p>
          <p>{copy.scope}</p>
        </aside>

        <div className="privacy-sections">
          {copy.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <span aria-hidden="true">{section.title.slice(0, 1).padStart(2, "0")}</span>
              <div>
                <h2 id={`${section.id}-title`}>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="privacy-launch-review" aria-labelledby="privacy-review-title">
          <div>
            <p className="home-eyebrow home-eyebrow--light">
              {copy.launchLabel}
            </p>
            <h2 className="home-heading home-heading--light" id="privacy-review-title">
              {copy.launchReview.title}
            </h2>
            <p>{copy.launchReview.description}</p>
          </div>
          <ol>
            {copy.launchReview.items.map((item, index) => (
              <li key={item}>
                <span aria-hidden="true">0{index + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

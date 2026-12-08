import Image from "next/image";
import Link from "next/link";
import type { HomeContent } from "@/data/home";
import type { Locale } from "@/lib/i18n";

type HomePageProps = {
  locale: Locale;
  content: HomeContent;
};

export function HomePage({ locale, content }: HomePageProps) {
  const servicesHref = `/${locale}/services`;
  const worksHref = `/${locale}/works`;
  const aboutHref = `/${locale}/about`;
  const contactsHref = `/${locale}/contacts`;
  const calculatorHref = `/${locale}/calculator`;

  return (
    <div className="home-page">
      <section
        className={`home-hero${locale === "kk" ? " home-hero--kk" : ""}`}
        aria-labelledby="home-hero-title"
      >
        <div className="home-hero__image">
          <Image
            src="/images/hero-detailing.webp"
            alt={content.hero.imageAlt}
            fill
            preload
            sizes="100vw"
          />
        </div>
        <div className="home-hero__shade" aria-hidden="true" />
        <div className="home-hero__inner page-container">
          <div className="home-hero__content">
            <p className="home-eyebrow home-eyebrow--light">
              <span className="home-eyebrow__dot" aria-hidden="true" />
              {content.hero.eyebrow}
            </p>
            <h1 id="home-hero-title">{content.hero.title}</h1>
            <p className="home-hero__description">
              {content.hero.description}
            </p>
            <div className="home-hero__actions">
              <Link className="home-button home-button--lime" href={servicesHref}>
                {content.hero.primaryAction}
                <span aria-hidden="true">↗</span>
              </Link>
              <Link className="home-button home-button--outline" href={worksHref}>
                {content.hero.secondaryAction}
              </Link>
            </div>
          </div>
          <div className="home-hero__bottom">
            <ul className="home-hero__keywords" aria-label={content.hero.eyebrow}>
              {content.hero.serviceWords.map((word, index) => (
                <li key={word}>
                  <span className="home-hero__keyword-index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  {word}
                </li>
              ))}
            </ul>
            <p className="home-hero__caption">{content.hero.imageCaption}</p>
          </div>
        </div>
        <span className="home-hero__index" aria-hidden="true">
          01 / 08
        </span>
      </section>

      <section
        className="home-section home-services"
        aria-labelledby="home-services-title"
      >
        <div className="page-container">
          <div className="home-section__intro home-section__intro--split">
            <div>
              <p className="home-eyebrow">{content.services.eyebrow}</p>
              <h2 className="home-heading" id="home-services-title">
                {content.services.title}
              </h2>
            </div>
            <div className="home-section__intro-side">
              <p>{content.services.description}</p>
              <Link className="home-text-link" href={servicesHref}>
                {content.services.link} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <ol className="home-service-list">
            {content.services.items.map((service, index) => (
                <li key={service.slug}>
                  <Link
                    className="home-service"
                    href={servicesHref + "/" + service.slug}
                  >
                  <span className="home-service__number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="home-service__copy">
                      <span className="home-service__name">{service.title}</span>
                    <span className="home-service__description">
                      {service.description}
                    </span>
                  </span>
                  <span className="home-service__arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-about" aria-labelledby="home-about-title">
        <div className="home-about__image">
          <Image
            src="/images/hero-detailing.webp"
            alt={content.about.imageAlt}
            fill
            sizes="(max-width: 767px) 100vw, 54vw"
          />
          <span className="home-about__image-caption">
            <span aria-hidden="true">↗</span> {content.about.imageCaption}
          </span>
        </div>
        <div className="home-about__copy">
          <p className="home-eyebrow home-eyebrow--light">
            {content.about.eyebrow}
          </p>
          <h2 className="home-heading home-heading--light" id="home-about-title">
            {content.about.title}
          </h2>
          <p className="home-about__description">{content.about.description}</p>
          <p className="home-about__detail">{content.about.detail}</p>
          <ul className="home-about__principles">
            {content.about.principles.map((principle, index) => (
              <li key={principle}>
                <span aria-hidden="true">0{index + 1}</span>
                {principle}
              </li>
            ))}
          </ul>
          <Link className="home-text-link home-text-link--light" href={aboutHref}>
            {content.about.link} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section
        className="home-section home-works"
        aria-labelledby="home-works-title"
      >
        <div className="page-container">
          <div className="home-section__intro home-section__intro--split">
            <div>
              <p className="home-eyebrow">{content.works.eyebrow}</p>
              <h2 className="home-heading" id="home-works-title">
                {content.works.title}
              </h2>
            </div>
            <div className="home-section__intro-side">
              <p>{content.works.description}</p>
              <Link className="home-text-link" href={worksHref}>
                {content.works.link} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <p className="home-demo-notice">
            <span aria-hidden="true">i</span>
            {content.works.demoNotice}
          </p>

          <div className="home-work-grid">
            {content.works.items.map((work, index) => (
              <article className="home-work" key={work.category}>
                <div className={`home-work__image home-work__image--${index + 1}`}>
                  <Image
                    src={work.image}
                    alt={work.imageAlt}
                    fill
                    sizes="(max-width: 699px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  />
                  <span className="home-work__demo">{content.works.demoBadge}</span>
                  <span className="home-work__number" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>
                <div className="home-work__copy">
                  <p className="home-work__category">{work.category}</p>
                  <h3>{work.title}</h3>
                  <p className="home-work__description">{work.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="home-advantages"
        aria-labelledby="home-advantages-title"
      >
        <div className="page-container">
          <div className="home-advantages__intro">
            <p className="home-eyebrow home-eyebrow--light">
              {content.advantages.eyebrow}
            </p>
            <h2 className="home-heading home-heading--light" id="home-advantages-title">
              {content.advantages.title}
            </h2>
            <p>{content.advantages.description}</p>
          </div>
          <ol className="home-principle-grid">
            {content.advantages.items.map((item, index) => (
              <li key={item.title}>
                <span className="home-principle-grid__number" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="home-section home-calculator"
        aria-labelledby="home-calculator-title"
      >
        <div className="page-container home-calculator__layout">
          <div className="home-calculator__copy">
            <p className="home-eyebrow">{content.calculator.eyebrow}</p>
            <h2 className="home-heading" id="home-calculator-title">
              {content.calculator.title}
            </h2>
            <p className="home-calculator__description">
              {content.calculator.description}
            </p>
            <Link className="home-button home-button--dark" href={calculatorHref}>
              {content.calculator.link}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="home-calculator__preview">
            <div className="home-calculator__preview-head">
              <span className="home-calculator__window-mark" aria-hidden="true">
                A.
              </span>
              <span>{content.calculator.previewLabel}</span>
              <span className="home-calculator__counter" aria-hidden="true">
                01—03
              </span>
            </div>
            <dl className="home-calculator__fields">
              {content.calculator.fields.map((field, index) => (
                <div className="home-calculator__field" key={field.label}>
                  <dt>
                    <span aria-hidden="true">0{index + 1}</span>
                    {field.label}
                  </dt>
                  <dd>
                    {field.value}
                    <span aria-hidden="true">⌄</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="home-calculator__status">
              <span aria-hidden="true" /> {content.calculator.status}
            </p>
            <p className="home-calculator__note">{content.calculator.note}</p>
          </div>
        </div>
      </section>

      <section className="home-cta" aria-labelledby="home-cta-title">
        <div className="page-container home-cta__inner">
          <div>
            <p className="home-eyebrow home-eyebrow--light">
              {content.cta.eyebrow}
            </p>
            <h2 className="home-heading home-heading--light" id="home-cta-title">
              {content.cta.title}
            </h2>
            <p className="home-cta__description">{content.cta.description}</p>
          </div>
          <Link className="home-button home-button--lime" href={contactsHref}>
            {content.cta.link} <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <span className="home-cta__mark" aria-hidden="true">
          A
        </span>
      </section>

      <section className="home-section home-faq" aria-labelledby="home-faq-title">
        <div className="page-container home-faq__layout">
          <div className="home-faq__intro">
            <p className="home-eyebrow">{content.faq.eyebrow}</p>
            <h2 className="home-heading" id="home-faq-title">
              {content.faq.title}
            </h2>
          </div>
          <div className="home-faq__list">
            {content.faq.items.map((item, index) => (
              <details className="home-faq__item" key={item.question}>
                <summary>
                  <span className="home-faq__number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span>{item.question}</span>
                  <span className="home-faq__toggle" aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

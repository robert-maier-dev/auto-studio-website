import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalculatorExperience } from "@/components/calculator/calculator-experience";
import { calculatorCopy } from "@/data/calculator-copy";
import { getServiceSummaries } from "@/data/services";
import { getDictionary, isLocale } from "@/lib/i18n";
import { withLocalizedMetadata } from "@/lib/seo";

type CalculatorPageProps = PageProps<"/[locale]/calculator">;

export default async function CalculatorPage({ params }: CalculatorPageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const copy = getDictionary(rawLocale);
  const calculator = calculatorCopy[rawLocale];

  return (
    <div className="calculator-page">
      <section className="calculator-intro" aria-labelledby="calculator-title">
        <div className="page-container calculator-intro__inner">
          <p className="home-eyebrow">{calculator.eyebrow}</p>
          <h1 className="home-heading" id="calculator-title">
            {calculator.title}
          </h1>
          <p className="calculator-intro__description">
            {calculator.introduction}
          </p>
          <p className="calculator-price-notice" role="note">
            {calculator.priceNotice}
          </p>
        </div>
      </section>

      <section className="calculator-main" aria-label={copy.pages.calculator}>
        <div className="page-container">
          <CalculatorExperience
            services={getServiceSummaries(rawLocale)}
            copy={calculator}
          />
        </div>
      </section>
    </div>
  );
}

export async function generateMetadata({ params }: CalculatorPageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  return withLocalizedMetadata(
    rawLocale,
    `/${rawLocale}/calculator`,
    calculatorCopy[rawLocale].metadata,
  );
}

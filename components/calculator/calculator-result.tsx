import { calculatorPricing } from "@/data/calculator-pricing";
import type { CalculatorCopy } from "@/data/calculator-copy";
import type { ServiceSummary } from "@/data/services";
import type { CalculatorEstimate, CalculatorSelection } from "@/lib/calculator";

type CalculatorResultProps = {
  selection: CalculatorSelection;
  estimate: CalculatorEstimate;
  service: ServiceSummary;
  vehicleLabel: string;
  copy: CalculatorCopy;
};

export function CalculatorResult({
  selection,
  estimate,
  service,
  vehicleLabel,
  copy,
}: CalculatorResultProps) {
  const formatAmount = (amount: number) => {
    const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
    const groupedAmount = String(safeAmount).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
    return `${groupedAmount}\u00a0${calculatorPricing.currencySymbol}`;
  };
  const minimumAmount = formatAmount(estimate.minimumKzt);
  const maximumAmount = formatAmount(estimate.maximumKzt);
  const selectedExtras = selection.extras.map((extra) => copy.extras[extra].label);

  return (
    <aside className="calculator-result" aria-labelledby="calculator-result-title">
      <div className="calculator-result__heading">
        <p className="home-eyebrow home-eyebrow--light">{copy.estimateLabel}</p>
        <h2 className="home-heading home-heading--light" id="calculator-result-title">
          {copy.resultHeading}
        </h2>
      </div>

      <div className="calculator-result__summary">
        <p className="calculator-result__summary-title">{copy.selectedParameters}</p>
        <dl>
          <div>
            <dt>{copy.fields.service}</dt>
            <dd>{service.title}</dd>
          </div>
          <div>
            <dt>{copy.vehicleLabel}</dt>
            <dd>{vehicleLabel}</dd>
          </div>
          <div>
            <dt>{copy.conditionLabel}</dt>
            <dd>{copy.conditions[selection.condition].label}</dd>
          </div>
          <div>
            <dt>{copy.extrasLabel}</dt>
            <dd>{selectedExtras.length > 0 ? selectedExtras.join(", ") : copy.noSelectedExtras}</dd>
          </div>
        </dl>
      </div>

      <div className="calculator-result__amount">
        <p className="calculator-result__amount-label">{copy.estimateLabel}</p>
        <output
          aria-label={`${minimumAmount} – ${maximumAmount}`}
          aria-live="polite"
          aria-atomic="true"
        >
          <span>{minimumAmount}</span>
          <span aria-hidden="true"> — </span>
          <span>{maximumAmount}</span>
        </output>
      </div>

      <p className="calculator-result__notice">{copy.estimateNotice}</p>
    </aside>
  );
}

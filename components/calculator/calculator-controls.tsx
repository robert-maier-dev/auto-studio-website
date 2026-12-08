import {
  calculatorPricing,
  vehicleConditions,
  vehicleTypes,
} from "@/data/calculator-pricing";
import type { CalculatorCopy } from "@/data/calculator-copy";
import type { ServiceSummary } from "@/data/services";
import type { CalculatorSelection } from "@/lib/calculator";

type CalculatorControlsProps = {
  services: ServiceSummary[];
  selection: CalculatorSelection;
  copy: CalculatorCopy;
  onChange: (selection: CalculatorSelection) => void;
};

export function CalculatorControls({
  services,
  selection,
  copy,
  onChange,
}: CalculatorControlsProps) {
  const selectedService = services.find(
    (service) => service.slug === selection.service,
  );
  const availableExtras =
    calculatorPricing.servicePrices[selection.service].availableExtras;

  function selectService(value: string) {
    const service = services.find((candidate) => candidate.slug === value);
    if (!service) return;
    onChange({ ...selection, service: service.slug, extras: [] });
  }

  return (
    <section className="calculator-controls" aria-labelledby="calculator-controls-title">
      <div className="calculator-controls__heading">
        <p className="home-eyebrow">{copy.eyebrow}</p>
        <h2 className="home-heading" id="calculator-controls-title">
          {copy.calculatorHeading}
        </h2>
      </div>

      <div className="calculator-controls__service">
        <label htmlFor="calculator-service">{copy.serviceLabel}</label>
        <select
          id="calculator-service"
          aria-describedby="calculator-service-help calculator-service-description"
          value={selection.service}
          onChange={(event) => selectService(event.currentTarget.value)}
        >
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.title}
            </option>
          ))}
        </select>
        <p className="calculator-controls__help" id="calculator-service-help">
          {copy.serviceHelp}
        </p>
        {selectedService && (
          <div className="calculator-selected-service" id="calculator-service-description">
            <p>{selectedService.category}</p>
            <h3>{selectedService.title}</h3>
            <span>{selectedService.description}</span>
          </div>
        )}
      </div>

      <fieldset className="calculator-control-group">
        <legend>{copy.vehicleLegend}</legend>
        <div className="calculator-control-group__options calculator-control-group__options--vehicles">
          {vehicleTypes.map((vehicleType) => {
            const option = copy.vehicles[vehicleType];
            return (
              <label className="calculator-choice" key={vehicleType}>
                <input
                  checked={selection.vehicleType === vehicleType}
                  name="calculator-vehicle-type"
                  required
                  type="radio"
                  value={vehicleType}
                  onChange={() => onChange({ ...selection, vehicleType })}
                />
                <span className="calculator-choice__copy">
                  <strong>{option.label}</strong>
                  <small>{option.description}</small>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="calculator-control-group">
        <legend>{copy.conditionLegend}</legend>
        <div className="calculator-control-group__options calculator-control-group__options--conditions">
          {vehicleConditions.map((condition) => {
            const option = copy.conditions[condition];
            return (
              <label className="calculator-choice calculator-choice--condition" key={condition}>
                <input
                  checked={selection.condition === condition}
                  name="calculator-vehicle-condition"
                  required
                  type="radio"
                  value={condition}
                  onChange={() => onChange({ ...selection, condition })}
                />
                <span className="calculator-choice__copy">
                  <strong>{option.label}</strong>
                  <small>{option.description}</small>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="calculator-control-group calculator-control-group--extras">
        <legend>{copy.extrasLegend}</legend>
        {availableExtras.length > 0 ? (
          <div className="calculator-extra-list">
            {availableExtras.map((extraId) => {
              const option = copy.extras[extraId];
              const checked = selection.extras.includes(extraId);
              return (
                <label className="calculator-extra" key={extraId}>
                  <input
                    checked={checked}
                    type="checkbox"
                    value={extraId}
                    onChange={() =>
                      onChange({
                        ...selection,
                        extras: checked
                          ? selection.extras.filter((selected) => selected !== extraId)
                          : [...selection.extras, extraId],
                      })
                    }
                  />
                  <span className="calculator-extra__copy">
                    <strong>{option.label}</strong>
                    <small>{option.description}</small>
                  </span>
                </label>
              );
            })}
          </div>
        ) : (
          <p className="calculator-controls__help">{copy.noExtras}</p>
        )}
      </fieldset>
    </section>
  );
}

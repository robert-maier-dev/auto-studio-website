"use client";

import { useState } from "react";
import type { CalculatorCopy } from "@/data/calculator-copy";
import type { ServiceSummary } from "@/data/services";
import {
  calculateDemoEstimate,
  defaultCalculatorSelection,
  type CalculatorSelection,
} from "@/lib/calculator";
import { CalculatorControls } from "@/components/calculator/calculator-controls";
import { CalculatorResult } from "@/components/calculator/calculator-result";
import { DemoRequestForm } from "@/components/calculator/demo-request-form";

type CalculatorExperienceProps = {
  services: ServiceSummary[];
  copy: CalculatorCopy;
};

export function CalculatorExperience({
  services,
  copy,
}: CalculatorExperienceProps) {
  const [selection, setSelection] = useState<CalculatorSelection>({
    ...defaultCalculatorSelection,
    extras: [],
  });
  const [resetAnnouncement, setResetAnnouncement] = useState("");
  const estimate = calculateDemoEstimate(selection);
  const selectedService = services.find(
    (service) => service.slug === selection.service,
  );

  if (!selectedService) return null;

  const vehicleLabel = copy.vehicles[selection.vehicleType].label;

  function updateSelection(nextSelection: CalculatorSelection) {
    setSelection(nextSelection);
    setResetAnnouncement("");
  }

  function resetSelection() {
    setSelection({ ...defaultCalculatorSelection, extras: [] });
    setResetAnnouncement(copy.resetAnnouncement);
  }

  return (
    <div className="calculator-experience">
      <div className="calculator-workspace">
        <CalculatorControls
          services={services}
          selection={selection}
          copy={copy}
          onChange={updateSelection}
        />
        <CalculatorResult
          selection={selection}
          estimate={estimate}
          service={selectedService}
          vehicleLabel={vehicleLabel}
          copy={copy}
        />
      </div>

      <div className="calculator-reset-row">
        <button className="home-text-link" type="button" onClick={resetSelection}>
          {copy.reset}
          <span aria-hidden="true">↺</span>
        </button>
        <span role="status" aria-live="polite" aria-atomic="true">
          {resetAnnouncement}
        </span>
      </div>

      <DemoRequestForm
        services={services}
        selection={selection}
        vehicleLabel={vehicleLabel}
        copy={copy}
        onServiceChange={(service) =>
          updateSelection({ ...selection, service, extras: [] })
        }
      />
    </div>
  );
}

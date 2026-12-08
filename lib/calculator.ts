import {
  calculatorExtraIds,
  calculatorPricing,
  vehicleConditions,
  vehicleTypes,
  type CalculatorExtraId,
  type VehicleCondition,
  type VehicleType,
} from "@/data/calculator-pricing";
import { serviceSlugs, type ServiceSlug } from "@/data/service-slugs";

export type CalculatorSelection = {
  service: ServiceSlug;
  vehicleType: VehicleType;
  condition: VehicleCondition;
  extras: CalculatorExtraId[];
};

export type CalculatorEstimate = {
  minimumKzt: number;
  maximumKzt: number;
  parameters: CalculatorSelection;
  breakdown: {
    basePriceKzt: number;
    vehicleCoefficient: number;
    conditionCoefficient: number;
    extraCoefficients: Array<{ id: CalculatorExtraId; coefficient: number }>;
    combinedCoefficient: number;
    unroundedEstimateKzt: number;
  };
};

export const defaultCalculatorSelection: CalculatorSelection = {
  service: "exterior-detailing",
  vehicleType: "sedan",
  condition: "good",
  extras: [],
};

function isMember<const T extends readonly string[]>(values: T, value: unknown): value is T[number] {
  return typeof value === "string" && values.some((candidate) => candidate === value);
}

export function normalizeCalculatorSelection(
  input?: Partial<CalculatorSelection> | null,
): CalculatorSelection {
  const service = isMember(serviceSlugs, input?.service)
    ? input.service
    : defaultCalculatorSelection.service;
  const vehicleType = isMember(vehicleTypes, input?.vehicleType)
    ? input.vehicleType
    : defaultCalculatorSelection.vehicleType;
  const condition = isMember(vehicleConditions, input?.condition)
    ? input.condition
    : defaultCalculatorSelection.condition;
  const allowedExtras = new Set<CalculatorExtraId>(
    calculatorPricing.servicePrices[service].availableExtras,
  );
  const requestedExtras: readonly unknown[] = Array.isArray(input?.extras)
    ? input.extras
    : [];
  const extras = calculatorExtraIds.filter(
    (extra) => allowedExtras.has(extra) && requestedExtras.includes(extra),
  );

  return { service, vehicleType, condition, extras };
}

function roundDownToStep(value: number, step: number): number {
  return Math.floor((value + Number.EPSILON) / step) * step;
}

function roundUpToStep(value: number, step: number): number {
  return Math.ceil((value - Number.EPSILON) / step) * step;
}

export function calculateDemoEstimate(
  input?: Partial<CalculatorSelection> | null,
): CalculatorEstimate {
  const parameters = normalizeCalculatorSelection(input);
  const serviceRule = calculatorPricing.servicePrices[parameters.service];
  const vehicleCoefficient = calculatorPricing.vehicleCoefficients[parameters.vehicleType];
  const conditionCoefficient = calculatorPricing.conditionCoefficients[parameters.condition];
  const extraCoefficients = parameters.extras.map((id) => ({
    id,
    coefficient: calculatorPricing.extraCoefficients[id],
  }));
  const combinedCoefficient = extraCoefficients.reduce(
    (coefficient, extra) => coefficient * extra.coefficient,
    vehicleCoefficient * conditionCoefficient,
  );
  const calculatedValue = serviceRule.basePriceKzt * combinedCoefficient;
  const unroundedEstimateKzt = Number.isFinite(calculatedValue)
    ? Math.max(0, calculatedValue)
    : 0;
  const { minimumFactor, maximumFactor, roundingStepKzt } =
    calculatorPricing.estimateRange;
  const minimumKzt = roundDownToStep(
    Math.max(0, unroundedEstimateKzt * minimumFactor),
    roundingStepKzt,
  );
  const maximumKzt = Math.max(
    minimumKzt,
    roundUpToStep(unroundedEstimateKzt * maximumFactor, roundingStepKzt),
  );

  return {
    minimumKzt,
    maximumKzt,
    parameters,
    breakdown: {
      basePriceKzt: serviceRule.basePriceKzt,
      vehicleCoefficient,
      conditionCoefficient,
      extraCoefficients,
      combinedCoefficient,
      unroundedEstimateKzt,
    },
  };
}

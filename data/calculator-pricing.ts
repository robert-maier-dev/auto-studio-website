import type { ServiceSlug } from "@/data/service-slugs";

export const vehicleTypes = ["compact", "sedan", "crossover", "suv"] as const;
export type VehicleType = (typeof vehicleTypes)[number];

export const vehicleConditions = ["good", "moderate", "extra-attention"] as const;
export type VehicleCondition = (typeof vehicleConditions)[number];

export const calculatorExtraIds = [
  "additional-exterior-zones",
  "deeper-cabin-care",
  "wheel-care",
  "surface-preparation",
] as const;
export type CalculatorExtraId = (typeof calculatorExtraIds)[number];

type ServicePriceRule = {
  basePriceKzt: number;
  availableExtras: readonly CalculatorExtraId[];
};

type CalculatorPricingConfig = {
  mode: "demo";
  currency: "KZT";
  currencySymbol: "₸";
  servicePrices: Record<ServiceSlug, ServicePriceRule>;
  vehicleCoefficients: Record<VehicleType, number>;
  conditionCoefficients: Record<VehicleCondition, number>;
  extraCoefficients: Record<CalculatorExtraId, number>;
  estimateRange: {
    minimumFactor: number;
    maximumFactor: number;
    roundingStepKzt: number;
  };
  demoCheckDurationMs: number;
};

export const calculatorPricing = {
  mode: "demo",
  currency: "KZT",
  currencySymbol: "₸",
  servicePrices: {
    "exterior-detailing": {
      basePriceKzt: 45_000,
      availableExtras: ["additional-exterior-zones", "wheel-care"],
    },
    "interior-detailing": {
      basePriceKzt: 55_000,
      availableExtras: ["deeper-cabin-care"],
    },
    "paint-correction": {
      basePriceKzt: 85_000,
      availableExtras: ["additional-exterior-zones", "surface-preparation"],
    },
    "ceramic-coating": {
      basePriceKzt: 115_000,
      availableExtras: ["additional-exterior-zones", "surface-preparation"],
    },
    "paint-protection-film": {
      basePriceKzt: 240_000,
      availableExtras: ["additional-exterior-zones", "surface-preparation"],
    },
    "professional-car-care": {
      basePriceKzt: 65_000,
      availableExtras: ["additional-exterior-zones", "deeper-cabin-care", "wheel-care"],
    },
  },
  vehicleCoefficients: {
    compact: 0.85,
    sedan: 1,
    crossover: 1.18,
    suv: 1.35,
  },
  conditionCoefficients: {
    good: 0.95,
    moderate: 1.15,
    "extra-attention": 1.35,
  },
  extraCoefficients: {
    "additional-exterior-zones": 1.12,
    "deeper-cabin-care": 1.15,
    "wheel-care": 1.08,
    "surface-preparation": 1.1,
  },
  estimateRange: {
    minimumFactor: 0.85,
    maximumFactor: 1.15,
    roundingStepKzt: 5_000,
  },
  demoCheckDurationMs: 450,
} as const satisfies CalculatorPricingConfig;

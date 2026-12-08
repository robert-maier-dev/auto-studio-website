import { serviceSlugs } from "@/data/service-slugs";

export const contactMethods = ["phone", "whatsapp", "telegram"] as const;
export type ContactMethod = (typeof contactMethods)[number];

export type DemoRequestField =
  | "name"
  | "phone"
  | "service"
  | "vehicle"
  | "comment"
  | "contactMethod";

export type DemoRequestErrorCode =
  | "required"
  | "invalidName"
  | "invalidPhone"
  | "invalidService"
  | "invalidVehicle"
  | "commentTooLong";

export type DemoRequestValues = {
  name: string;
  phone: string;
  service: string;
  vehicle: string;
  comment: string;
  contactMethod: string;
};

export type DemoRequestErrors = Partial<
  Record<DemoRequestField, DemoRequestErrorCode>
>;

export const demoRequestRules = {
  nameMinimumLength: 2,
  nameMaximumLength: 80,
  phoneMinimumDigits: 7,
  phoneMaximumDigits: 15,
  vehicleMaximumLength: 100,
  commentMaximumLength: 500,
};

const namePattern = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*[\p{L}\p{M}]$/u;
const phonePattern = /^\+?[0-9\s().-]+$/u;

function characterCount(value: string): number {
  return Array.from(value).length;
}

export function validateDemoRequest(values: DemoRequestValues): DemoRequestErrors {
  const errors: DemoRequestErrors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const vehicle = values.vehicle.trim();
  const comment = values.comment.trim();
  const phoneDigits = phone.replace(/\D/gu, "").length;

  if (!name) errors.name = "required";
  else if (
    characterCount(name) < demoRequestRules.nameMinimumLength ||
    characterCount(name) > demoRequestRules.nameMaximumLength ||
    !namePattern.test(name)
  ) {
    errors.name = "invalidName";
  }

  if (!phone) errors.phone = "required";
  else if (
    !phonePattern.test(phone) ||
    phoneDigits < demoRequestRules.phoneMinimumDigits ||
    phoneDigits > demoRequestRules.phoneMaximumDigits
  ) {
    errors.phone = "invalidPhone";
  }

  if (!serviceSlugs.some((slug) => slug === values.service)) {
    errors.service = values.service ? "invalidService" : "required";
  }

  if (!vehicle) errors.vehicle = "required";
  else if (characterCount(vehicle) > demoRequestRules.vehicleMaximumLength) {
    errors.vehicle = "invalidVehicle";
  }

  if (characterCount(comment) > demoRequestRules.commentMaximumLength) {
    errors.comment = "commentTooLong";
  }

  if (!contactMethods.some((method) => method === values.contactMethod)) {
    errors.contactMethod = "required";
  }

  return errors;
}

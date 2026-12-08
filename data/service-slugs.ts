export const serviceSlugs = [
  "exterior-detailing",
  "interior-detailing",
  "paint-correction",
  "ceramic-coating",
  "paint-protection-film",
  "professional-car-care",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

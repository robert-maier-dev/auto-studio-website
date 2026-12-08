export const workSlugs = [
  "urban-surface",
  "quiet-cabin",
  "clear-reflection",
  "ceramic-contour",
  "film-edge",
  "complete-routine",
] as const;

export type WorkSlug = (typeof workSlugs)[number];

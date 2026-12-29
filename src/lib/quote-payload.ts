export const SHOOTING_OPTIONS = [
  { label: "Real estate", service: "Real Estate Listing Media" },
  { label: "Aircraft", service: "Aircraft for Sale Photography" },
  { label: "Facility", service: "FBO, Hangar & Flight School Media" },
  { label: "Drone only", service: "Drone Aerial Photography & Videography" },
] as const;

export const SCOPE_OPTIONS = ["Exterior", "Interiors", "Drone pass"] as const;

export type ShootingLabel = (typeof SHOOTING_OPTIONS)[number]["label"];
export type ScopeLabel = (typeof SCOPE_OPTIONS)[number];

export function serviceForShooting(label: string): string {
  const match = SHOOTING_OPTIONS.find((option) => option.label === label);
  if (!match) {
    throw new Error(`Unknown shooting type: ${label}`);
  }
  return match.service;
}

export function buildQuoteMessage(input: {
  shooting: string;
  address: string;
  date: string;
  scope: string;
}): string {
  return [
    `What we are shooting: ${input.shooting}`,
    `Airport or property address: ${input.address}`,
    `Preferred date: ${input.date}`,
    `Scope: ${input.scope}`,
  ].join("\n");
}

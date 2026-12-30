export type PublicServiceArea = {
  /** Exact public label, including ", CA". */
  name: string;
  /** Cities use City. Counties use AdministrativeArea. */
  schemaType: "City" | "AdministrativeArea";
};

/** Canonical public service areas, in listing order. Cities, then counties. */
export const PUBLIC_SERVICE_AREAS: readonly PublicServiceArea[] = [
  { name: "Corona, CA", schemaType: "City" },
  { name: "Riverside, CA", schemaType: "City" },
  { name: "Temecula, CA", schemaType: "City" },
  { name: "Los Angeles, CA", schemaType: "City" },
  { name: "Palm Springs, CA", schemaType: "City" },
  { name: "Joshua Tree, CA", schemaType: "City" },
  { name: "Eastvale, CA", schemaType: "City" },
  { name: "Chino, CA", schemaType: "City" },
  { name: "Ontario, CA", schemaType: "City" },
  { name: "Rancho Cucamonga, CA", schemaType: "City" },
  { name: "San Bernardino, CA", schemaType: "City" },
  { name: "Moreno Valley, CA", schemaType: "City" },
  { name: "Murrieta, CA", schemaType: "City" },
  { name: "Palm Desert, CA", schemaType: "City" },
  { name: "Rancho Mirage, CA", schemaType: "City" },
  { name: "La Quinta, CA", schemaType: "City" },
  { name: "Riverside County, CA", schemaType: "AdministrativeArea" },
  { name: "San Bernardino County, CA", schemaType: "AdministrativeArea" },
  { name: "Los Angeles County, CA", schemaType: "AdministrativeArea" },
];

export const SERVICE_AREA_INTRO =
  "Airmets provides aircraft listing photography, real estate listing media, FBO and hangar photography, and FAA Part 107 drone work across Southern California. A flight depends on FAA airspace rules, local rules, weather, property access, and permits for that location.";

/** Schema.org areaServed entries. Same 19 labels, in the same order, for every JSON-LD object. */
export function serviceAreaJsonLd() {
  return PUBLIC_SERVICE_AREAS.map((area) => ({
    "@type": area.schemaType,
    name: area.name,
  }));
}

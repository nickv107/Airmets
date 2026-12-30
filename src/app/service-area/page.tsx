import type { Metadata } from "next";
import Link from "next/link";
import { ContentPageLayout } from "@/components/ContentPageLayout";
import { JsonLd } from "@/components/JsonLd";
import { BUSINESS } from "@/lib/legal";
import { AIRPORT_PAGES, CITY_PAGE_BY_NAME, CITY_PAGES } from "@/lib/places";
import { PUBLIC_SERVICE_AREAS, SERVICE_AREA_INTRO, serviceAreaJsonLd } from "@/lib/service-areas";
import { breadcrumbList, pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "SoCal Aircraft and Aerial Coverage | Airmets",
  description:
    "Airmets offers aircraft, real estate, facility, and FAA Part 107 aerial media across Southern California, including Los Angeles, the Inland Empire, and Palm Springs.",
  path: "/service-area",
  keywords: [
    "drone photography Southern California",
    "aerial videography Los Angeles",
    "Inland Empire drone services",
    "Palm Springs aerial photography",
    "Corona real estate drone",
  ],
});

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: BUSINESS.name,
  url: SITE_URL,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  areaServed: serviceAreaJsonLd(),
  serviceType: [
    "Drone Aerial Photography",
    "Aircraft for Sale Photography",
    "Real Estate Photography",
    "FBO and Hangar Photography",
    "Aerial Videography",
    "Commercial UAS Production",
    "Website Development",
  ],
};

export default function ServiceAreaPage() {
  return (
    <ContentPageLayout
      eyebrow="Service Area"
      title="Southern California aircraft, listing, and aerial coverage"
      subtitle={SERVICE_AREA_INTRO}
    >
      <JsonLd data={localBusinessJsonLd} />
      <JsonLd
        data={breadcrumbList([
          { name: "Home", path: "/" },
          { name: "Service Area", path: "/service-area" },
        ])}
      />

      <section>
        <h2 className="font-display mb-4 text-2xl font-bold text-white">City guides</h2>
        <p>
          These pages describe services offered in or near each city. A flight still depends on the address, weather,
          and access.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {CITY_PAGES.map((city) => (
            <li key={city.slug}>
              <Link href={`/areas/${city.slug}`} className="text-air-red hover:underline">
                {city.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display mb-4 text-2xl font-bold text-white">Airport guides</h2>
        <p>
          Aircraft and facility photography at these airports is planned from the ground. A drone pass is included
          only when the FAA and the airport both allow it.
        </p>
        <ul className="mt-4 space-y-2">
          {AIRPORT_PAGES.map((airport) => (
            <li key={airport.slug}>
              <Link href={`/airports/${airport.slug}`} className="text-air-red hover:underline">
                {airport.name} ({airport.code})
              </Link>
              <span className="text-air-muted">, {airport.place}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display mb-4 text-2xl font-bold text-white">Cities and counties</h2>
        <p>
          Airmets serves the cities and counties below. If your city is not listed,{" "}
          <Link href="/contact" className="text-air-red hover:underline">
            contact us
          </Link>
          . Many nearby locations are available after an airspace and access check.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 md:grid-cols-3">
          {PUBLIC_SERVICE_AREAS.map((area) => {
            const href = CITY_PAGE_BY_NAME[area.name.replace(/, CA$/, "")];
            return (
              <li key={area.name} className="text-sm text-air-silver">
                {href ? (
                  <Link href={href} className="text-air-red hover:underline">
                    {area.name}
                  </Link>
                ) : (
                  area.name
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="rounded-2xl border border-air-border bg-air-card/50 p-6">
        <h2 className="font-display mb-3 text-2xl font-bold text-white">Photography across this area</h2>
        <p className="text-air-silver">
          Ground and aerial work is available throughout this service area. Aircraft and facility sessions are planned
          around airport access. Listing photography can combine interiors with a drone flight when the address
          allows it.{" "}
          <Link href="/services/aircraft-for-sale" className="text-air-red hover:underline">
            Aircraft for sale
          </Link>
          {", "}
          <Link href="/services/real-estate" className="text-air-red hover:underline">
            real estate listing media
          </Link>
          {", and "}
          <Link href="/services/aviation-facilities" className="text-air-red hover:underline">
            FBO and hangar media
          </Link>
          .
        </p>
      </section>

      <section className="rounded-2xl border border-air-border bg-air-card/50 p-6">
        <h2 className="font-display mb-3 text-2xl font-bold text-white">Also available</h2>
        <p className="text-air-silver">
          A marketing website for the photos can be added to a quote. It is not one of the four main services.{" "}
          <Link href="/services/website-development" className="text-air-red hover:underline">
            Website development
          </Link>
          .
        </p>
      </section>

      <section className="rounded-2xl border border-air-red/30 bg-air-card p-8">
        <h2 className="font-display mb-3 text-2xl font-bold text-white">Book an Aerial Mission</h2>
        <p className="mb-6 text-air-silver">
          Share the airport or property address, the date, and the files you need. We reply with a written quote,
          usually within one business day.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="touch-target inline-flex items-center justify-center rounded-full bg-air-red px-8 py-3 text-sm font-bold uppercase tracking-wider text-white"
          >
            Request a quote
          </Link>
          <Link
            href="/services/drone-aerial"
            className="touch-target inline-flex items-center justify-center rounded-full border border-air-border px-8 py-3 text-sm font-semibold text-air-silver transition hover:border-air-red/50 hover:text-white"
          >
            Drone services
          </Link>
        </div>
      </section>
    </ContentPageLayout>
  );
}
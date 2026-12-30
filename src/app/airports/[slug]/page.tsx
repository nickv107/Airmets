import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { LocalGuide } from "@/components/LocalGuide";
import { AIRPORT_PAGES, getAirportPage } from "@/lib/places";
import { breadcrumbList, faqPageSchema, pageMetadata } from "@/lib/seo";

type AirportPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return AIRPORT_PAGES.map((airport) => ({ slug: airport.slug }));
}

export async function generateMetadata({ params }: AirportPageProps): Promise<Metadata> {
  const { slug } = await params;
  const airport = getAirportPage(slug);

  if (!airport) {
    return { title: { absolute: "Airport Not Found | Airmets" } };
  }

  return pageMetadata({
    title: airport.title,
    description: airport.description,
    path: `/airports/${airport.slug}`,
  });
}

export default async function AirportRoute({ params }: AirportPageProps) {
  const { slug } = await params;
  const airport = getAirportPage(slug);

  if (!airport) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: "Home", path: "/" },
          { name: "Service Area", path: "/service-area" },
          { name: `${airport.name} (${airport.code})`, path: `/airports/${airport.slug}` },
        ])}
      />
      <JsonLd data={faqPageSchema(airport.faqs)} />
      <LocalGuide
        eyebrow="Airport"
        title={airport.h1}
        subtitle={airport.intro}
        sections={airport.sections}
        faqs={airport.faqs}
        links={airport.links}
      />
    </>
  );
}

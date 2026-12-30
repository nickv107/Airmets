import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { LocalGuide } from "@/components/LocalGuide";
import { CITY_PAGES, getCityPage } from "@/lib/places";
import { breadcrumbList, faqPageSchema, pageMetadata } from "@/lib/seo";

type AreaPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CITY_PAGES.map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityPage(slug);

  if (!city) {
    return { title: { absolute: "Area Not Found | Airmets" } };
  }

  return pageMetadata({
    title: city.title,
    description: city.description,
    path: `/areas/${city.slug}`,
  });
}

export default async function AreaPage({ params }: AreaPageProps) {
  const { slug } = await params;
  const city = getCityPage(slug);

  if (!city) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: "Home", path: "/" },
          { name: "Service Area", path: "/service-area" },
          { name: city.name, path: `/areas/${city.slug}` },
        ])}
      />
      <JsonLd data={faqPageSchema(city.faqs)} />
      <LocalGuide
        eyebrow="City"
        title={city.h1}
        subtitle={city.intro}
        sections={city.sections}
        faqs={city.faqs}
        links={city.links}
      />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { BUSINESS } from "@/lib/legal";
import { breadcrumbList, faqPageSchema, pageMetadata, SITE_URL } from "@/lib/seo";
import { getServiceById, SERVICE_DETAILS, type ServiceDetail } from "@/lib/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SERVICE_DETAILS.map((service) => ({ slug: service.id }));
}

function serviceUrl(service: ServiceDetail) {
  return `${SITE_URL}/services/${service.id}`;
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceById(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  const title = service.seoTitle ?? `${service.title} | Airmets`;
  const description = service.seoDescription ?? service.tagline;

  return pageMetadata({
    title,
    description,
    path: `/services/${service.id}`,
    keywords: service.keywords,
    image: service.image,
    imageAlt: service.imageAlt ?? service.title,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceById(slug);

  if (!service) {
    notFound();
  }

  const url = serviceUrl(service);
  const description = service.seoDescription ?? service.overview;
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1 ?? service.title,
    serviceType: service.title,
    description,
    url,
    image: `${SITE_URL}${service.image}`,
    provider: {
      "@type": "ProfessionalService",
      name: BUSINESS.name,
      url: SITE_URL,
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      areaServed: { "@type": "AdministrativeArea", name: "Southern California" },
    },
    areaServed: { "@type": "AdministrativeArea", name: "Southern California" },
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      {service.faqs.length > 0 ? <JsonLd data={faqPageSchema(service.faqs)} /> : null}
      <JsonLd
        data={breadcrumbList([
          { name: "Home", path: "/" },
          { name: service.title, path: `/services/${service.id}` },
        ])}
      />
      <ServicePageLayout service={service} />
    </>
  );
}
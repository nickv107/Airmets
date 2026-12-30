import type { Metadata } from "next";
import { BUSINESS } from "@/lib/legal";

export const SITE_URL = "https://www.airmets.com";

/** Stable lastmod for pages that have no date in the content. */
export const SEO_BUILD_DATE = "2026-12-30";

export const PRIMARY_AREA_CITIES = [
  "Corona",
  "Riverside",
  "Temecula",
  "Palm Springs",
  "Los Angeles",
] as const;

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
};

export function absoluteUrl(path: string) {
  if (path === "/" || path === "") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  keywords,
  image = "/og.jpg",
  imageAlt = "Airmets aircraft, listing, and aerial photography in Southern California",
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type,
      siteName: "Airmets",
      locale: "en_US",
      publishedTime,
      images: [
        image === "/og.jpg"
          ? { url: image, width: 1200, height: 630, alt: imageAlt }
          : { url: image, alt: imageAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function homeProfessionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: BUSINESS.name,
    url: SITE_URL,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    image: `${SITE_URL}/og.jpg`,
    areaServed: [
      { "@type": "AdministrativeArea", name: "Southern California" },
      ...PRIMARY_AREA_CITIES.map((city) => ({
        "@type": "City",
        name: city,
        containedInPlace: { "@type": "State", name: "California" },
      })),
    ],
  };
}

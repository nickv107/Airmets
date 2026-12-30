import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog";
import { AIRPORT_PAGES, CITY_PAGES } from "@/lib/places";
import { SEO_BUILD_DATE, SITE_URL } from "@/lib/seo";
import { SERVICE_DETAILS } from "@/lib/services";

const BUILD_LASTMOD = new Date(`${SEO_BUILD_DATE}T00:00:00.000Z`);
const LEGAL_LASTMOD = new Date("2026-07-04T00:00:00.000Z");

function latestBlogDate() {
  const latest = BLOG_POSTS.reduce((current, post) =>
    post.publishedAt > current ? post.publishedAt : current,
  BLOG_POSTS[0]?.publishedAt ?? SEO_BUILD_DATE);
  return new Date(`${latest}T00:00:00.000Z`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const blogLastMod = latestBlogDate();

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: BUILD_LASTMOD, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: BUILD_LASTMOD, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/portfolio`, lastModified: BUILD_LASTMOD, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: BUILD_LASTMOD, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${SITE_URL}/service-area`,
      lastModified: BUILD_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    { url: `${SITE_URL}/blog`, lastModified: blogLastMod, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/privacy`, lastModified: LEGAL_LASTMOD, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: LEGAL_LASTMOD, changeFrequency: "yearly", priority: 0.3 },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICE_DETAILS.map((service) => ({
    url: `${SITE_URL}/services/${service.id}`,
    lastModified: BUILD_LASTMOD,
    changeFrequency: "monthly",
    priority: service.primary ? 0.85 : 0.4,
  }));

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.publishedAt}T00:00:00.000Z`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const cityPages: MetadataRoute.Sitemap = CITY_PAGES.map((city) => ({
    url: `${SITE_URL}/areas/${city.slug}`,
    lastModified: BUILD_LASTMOD,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const airportPages: MetadataRoute.Sitemap = AIRPORT_PAGES.map((airport) => ({
    url: `${SITE_URL}/airports/${airport.slug}`,
    lastModified: BUILD_LASTMOD,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticPages, ...servicePages, ...blogPages, ...cityPages, ...airportPages];
}

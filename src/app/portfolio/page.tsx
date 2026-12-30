import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Portfolio } from "@/components/Portfolio";
import { SiteFrame } from "@/components/SiteFrame";
import { breadcrumbList, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "SoCal Listing and Aerial Portfolio | Airmets",
  description:
    "Southern California aerial and listing photographs by Airmets. Aircraft and facility sets are published only with client permission.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <SiteFrame>
      <JsonLd
        data={breadcrumbList([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ])}
      />
      <Portfolio />
    </SiteFrame>
  );
}

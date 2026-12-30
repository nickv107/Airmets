import { JsonLd } from "@/components/JsonLd";
import { HomePage } from "@/components/redesign/HomePage";
import { homeProfessionalServiceSchema } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/redesign/img/hero-aerial-poster.webp"
        type="image/webp"
        fetchPriority="high"
      />
      <JsonLd data={homeProfessionalServiceSchema()} />
      <HomePage />
    </>
  );
}

import { HomePage } from "@/components/redesign/HomePage";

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
      <HomePage />
    </>
  );
}

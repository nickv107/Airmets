import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

type ContentPageLayoutProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  children: ReactNode;
  backHref?: string;
  backLabel?: string;
};

export function ContentPageLayout({
  title,
  subtitle,
  eyebrow,
  children,
  backHref = "/",
  backLabel,
}: ContentPageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-air-black text-white">
      <Navbar />
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {backLabel ? (
          <p className="mb-8">
            <Link href={backHref} className="text-sm text-air-silver transition hover:text-white">
              ← {backLabel}
            </Link>
          </p>
        ) : null}
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-air-red">{eyebrow}</p>
        )}
        <h1 className="text-3xl sm:text-4xl md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-3xl text-lg text-air-silver">{subtitle}</p>}
        <div className="legal-prose mt-10 space-y-8 text-air-silver leading-relaxed">{children}</div>
      </main>
      <Footer />
    </div>
  );
}

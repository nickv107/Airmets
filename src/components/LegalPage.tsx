import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

type LegalPageProps = {
  title: string;
  effectiveDate: string;
  children: ReactNode;
};

export function LegalPage({ title, effectiveDate, children }: LegalPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-air-black text-white">
      <Navbar />
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-3xl flex-1 px-6 py-16 lg:px-8">
        <p className="mb-4 text-xs text-air-muted">Effective {effectiveDate}</p>
        <h1 className="mb-10 text-3xl sm:text-4xl">{title}</h1>
        <div className="legal-prose space-y-6 text-air-silver leading-relaxed">{children}</div>
      </main>
      <Footer />
    </div>
  );
}

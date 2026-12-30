import Link from "next/link";
import { ContentPageLayout } from "@/components/ContentPageLayout";

type LocalGuideProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  sections: { heading: string; paragraphs: string[] }[];
  faqs: { question: string; answer: string }[];
  links: { href: string; label: string }[];
};

export function LocalGuide({ eyebrow, title, subtitle, sections, faqs, links }: LocalGuideProps) {
  return (
    <ContentPageLayout
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
      backHref="/service-area"
      backLabel="Service area"
    >
      {sections.map((section) => (
        <section key={section.heading}>
          <h2 className="font-display mb-4 text-2xl font-bold text-white">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="mb-4">
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      <section>
        <h2 className="font-display mb-4 text-2xl font-bold text-white">Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-2xl border border-air-border p-6">
              <h3 className="font-display mb-2 text-lg font-semibold text-white">{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display mb-4 text-2xl font-bold text-white">Related pages</h2>
        <ul className="space-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-air-red hover:underline">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-air-red/30 bg-air-card p-8">
        <h2 className="font-display mb-3 text-2xl font-bold text-white">Request a quote</h2>
        <p className="mb-6 text-air-silver">
          Send the airport or property address, the date, and the files you need. Airmets replies with a written
          quote, usually within one business day.
        </p>
        <Link
          href="/contact"
          className="touch-target inline-flex items-center justify-center rounded-full bg-air-red px-8 py-3 text-sm font-bold uppercase tracking-wider text-white"
        >
          Request a quote
        </Link>
      </section>
    </ContentPageLayout>
  );
}

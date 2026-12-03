import type { FaqItem } from "@/data/service-pages";

/**
 * AEO block: an <h2>, then real buyer questions each answered immediately in a
 * standalone paragraph. Visible text (no accordion), matching the FAQPage
 * JSON-LD emitted by the page.
 */
export function Faq({ faqs }: { faqs: readonly FaqItem[] }) {
  return (
    <section aria-labelledby="faq-heading" className="border-b border-hairline">
      <div className="wrap py-20 lg:py-24">
        <h2 id="faq-heading" className="text-4xl font-semibold leading-[1.05] sm:text-5xl">
          Frequently asked questions
        </h2>
        <div className="mt-10 border-t-2 border-ink">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="grid grid-cols-1 gap-3 border-b border-hairline py-7 lg:grid-cols-12 lg:gap-10"
            >
              <h3 className="text-xl font-semibold leading-snug lg:col-span-5">{faq.q}</h3>
              <p className="max-w-[68ch] leading-relaxed lg:col-span-7">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

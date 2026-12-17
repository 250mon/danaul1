import { JsonLd } from "@/app/lib/jsonld";

export interface QA {
  q: string;
  a: string;
}

/** Visible Q&A and its FAQPage markup from one list, so the two cannot differ. */
export default function Faq({ id, items, title = "자주 묻는 질문" }: { id: string; items: QA[]; title?: string }) {
  return (
    <section aria-labelledby={`${id}-faq`} className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 id={`${id}-faq`} className="text-3xl md:text-4xl font-bold text-slate-800 mb-10 text-center">
          {title}
        </h2>
        <div className="space-y-8">
          {items.map(({ q, a }) => (
            <div key={q}>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{q}</h3>
              <p className="text-slate-600 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }}
        />
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import Header from "@/app/ui/Header";
import AnswerBlock from "@/app/ui/AnswerBlock";
import Faq from "@/app/ui/Faq";
import TranslationNote from "@/app/ui/TranslationNote";
import { JsonLd, pageJsonLd } from "@/app/lib/jsonld";
import { localePath } from "@/app/lib/i18n";
import type { EnClinicPage, EnSection } from "@/app/lib/en/clinic-types";

/** English clinic page: the same structure as the Korean spine/joint/pain/surgery/obesity pages. */
export default function ClinicPageEn({ content }: { content: EnClinicPage }) {
  const { page, intro, cta } = content;
  return (
    <main id="main" className="min-h-screen bg-slate-50">
      <JsonLd data={pageJsonLd(page, content.title, "en")} />
      <Header />

      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src={content.heroImage} alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 text-center text-white p-6 max-w-4xl mx-auto">
          <span className="inline-block py-1 px-4 rounded-full bg-white/20 backdrop-blur-sm text-sm font-bold tracking-widest mb-6 border border-white/30 uppercase">
            {content.badge}
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">{content.heading}</h1>
          <p className="text-xl md:text-2xl font-light text-slate-100 max-w-2xl mx-auto leading-relaxed">
            {content.tagline}
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">
            {intro.before}
            <span className="text-primary">{intro.highlight}</span>
            {intro.after}
          </h2>
          <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-loose">{intro.text}</p>
          <TranslationNote modified={page.modified} className="mt-6" />
        </div>
      </section>

      <div className="flex flex-col gap-20 py-20 bg-slate-50">
        {content.sections.map((section) => (
          <SectionEn key={section.id} section={section} />
        ))}
      </div>

      <AnswerBlock {...content.answer} draftNote="" />

      <Faq id={page.path.slice(1)} items={content.faq} title="Frequently asked questions" />

      <section className="py-24 bg-gradient-to-br from-primary to-blue-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">{cta.heading}</h2>
          <p className="text-lg text-blue-100 mb-12 max-w-2xl mx-auto">{cta.text}</p>
          <Link
            href={localePath("en", "/contact")}
            className="inline-block bg-white text-primary font-bold text-lg px-10 py-4 rounded-full hover:bg-blue-50 transition-colors shadow-xl"
          >
            {cta.button}
          </Link>
          {cta.extra && (
            <p className="mt-8 text-blue-100">
              {cta.extra.lead}{" "}
              {cta.extra.links.map((link, i) => (
                <span key={link.href}>
                  {i > 0 && ", "}
                  <Link href={localePath("en", link.href)} className="underline hover:text-white">
                    {link.label}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

function SectionEn({ section }: { section: EnSection }) {
  const { id, title, subtitle, description, points, pointsTitle, image, imageAlt, align } = section;
  return (
    <section id={id} className="container mx-auto px-4">
      <div className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${align === "right" ? "lg:flex-row-reverse" : ""}`}>
        <div className="w-full lg:w-1/2">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-slate-200">
            {image ? (
              <Image
                src={image}
                alt={imageAlt ?? title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-slate-300 to-slate-400" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8" aria-hidden="true" data-nosnippet>
              <span className="text-white/80 font-bold text-xl tracking-wider">{subtitle}</span>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2">
          <span className="text-primary font-bold tracking-widest text-sm uppercase mb-2 block">{subtitle}</span>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">{title}</h3>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">{description}</p>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-400" />
              {pointsTitle ?? "Common symptoms"}
            </h4>
            <ul className="space-y-3">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-slate-600">
                  <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

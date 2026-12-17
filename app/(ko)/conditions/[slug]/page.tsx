import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/app/ui/Header";
import ReviewByline from "@/app/ui/ReviewByline";
import { DraftNotice } from "@/app/ui/DraftBadge";
import { JsonLd } from "@/app/lib/jsonld";
import { SITE_URL } from "@/app/lib/site";
import { CLINIC_INFO } from "@/app/lib/clinic-info";
import { CONTENT_REVIEW, DOCTOR_ID_PATH } from "@/app/lib/doctor";
import {
  CONDITIONS,
  conditionPath,
  getCondition,
  isPublished,
  type Cited,
  type Condition,
} from "@/app/lib/conditions";

type Params = { slug: string };

// An unknown slug is unmatched, so it gets the site-wide 404 in app/global-not-found.tsx.
// (notFound() thrown from a page cannot reach it with two root layouts.)
export const dynamicParams = false;

// Unpublished conditions still render (so the physician can review them) but are noindex.
export function generateStaticParams() {
  return CONDITIONS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const c = getCondition((await params).slug);
  if (!c) return {};
  const title = `${c.name} 원인·진단·치료`;
  return {
    title,
    description: c.description,
    alternates: { canonical: conditionPath(c.slug) },
    openGraph: { title: `${title} | ${CLINIC_INFO.name}`, description: c.description, url: conditionPath(c.slug) },
    ...(isPublished(c) ? {} : { robots: { index: false, follow: false } }),
  };
}

function Pending() {
  return <p className="text-slate-400">확인 후 기재</p>;
}

/** Superscript reference numbers, numbered by position in the condition's reference list. */
function Cites({ refs, c }: { refs: string[]; c: Condition }) {
  return (
    <sup className="ml-0.5 text-xs">
      {refs.map((key, i) => {
        const n = c.references.findIndex((r) => r.key === key) + 1;
        return n > 0 ? (
          <span key={key}>
            {i > 0 && ","}
            <a href={`#ref-${n}`} className="text-primary hover:underline" aria-label={`참고문헌 ${n}`}>{n}</a>
          </span>
        ) : null;
      })}
    </sup>
  );
}

function CitedList({ items, c, ordered }: { items: Cited[]; c: Condition; ordered?: boolean }) {
  if (!items.length) return <Pending />;
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`${ordered ? "list-decimal" : "list-disc"} pl-5 space-y-2 text-slate-700 leading-relaxed`}>
      {items.map((it) => (
        <li key={it.text}>{it.text}<Cites refs={it.refs} c={c} /></li>
      ))}
    </Tag>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
      <h2 id={`${id}-h`} className="text-2xl font-bold text-slate-800 mb-4">{title}</h2>
      {children}
    </section>
  );
}

export default async function ConditionPage({ params }: { params: Promise<Params> }) {
  const c = getCondition((await params).slug);
  if (!c) notFound();

  const url = `${SITE_URL}${conditionPath(c.slug)}`;
  const published = isPublished(c);
  // Structured data claims only what is sourced, and only once the page is public.
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${c.name} 원인·진단·치료`,
        inLanguage: "ko-KR",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${url}#condition` },
        dateModified: c.modified,
        reviewedBy: { "@id": `${SITE_URL}${DOCTOR_ID_PATH}` },
        lastReviewed: CONTENT_REVIEW.reviewedAt,
        citation: c.references.map((r) => r.url),
      },
      {
        "@type": "MedicalCondition",
        "@id": `${url}#condition`,
        name: c.name,
        alternateName: c.nameEn,
        signOrSymptom: (c.symptoms.length ? c.symptoms : (c.symptomsCited ?? []).map((i) => i.text)).map(
          (name) => ({ "@type": "MedicalSymptom", name }),
        ),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: c.clinic.name, item: `${SITE_URL}${c.clinic.path}` },
          { "@type": "ListItem", position: 3, name: c.name, item: url },
        ],
      },
    ],
  };

  return (
    <main id="main" className="min-h-screen bg-slate-50 pt-28 md:pt-36 pb-20">
      {published && <JsonLd data={ld} />}
      <Header />
      <div className="container mx-auto px-4 max-w-3xl space-y-6">
        <DraftNotice>
          이 페이지의 일반 의학 정보는 아래 참고문헌을 바탕으로 정리한 샘플 초안입니다. 원장님 검토 전에는 검색에 노출하지 않습니다(noindex).
        </DraftNotice>
        <nav aria-label="breadcrumb" className="text-sm text-slate-500">
          <Link href="/" className="hover:underline">홈</Link> ›{" "}
          <Link href={c.clinic.path} className="hover:underline">{c.clinic.name}</Link> › {c.name}
        </nav>
        <h1 className="text-3xl md:text-5xl font-bold text-slate-800">{c.name}</h1>
        <p className="text-slate-500">{c.nameEn}</p>
        <ReviewByline />

        <section aria-label="요약" className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          {c.answer ? (
            <p className="text-lg text-slate-700 leading-relaxed">{c.answer}</p>
          ) : (
            <CitedList items={c.overview ?? []} c={c} />
          )}
        </section>
        {!c.clinicTreatments.length && (
          <DraftNotice>
            이 질환에서 다나을신경외과가 제공하는 치료는 원장님이 확인해 추가해야 하며, 확인 전에는 표시하지 않습니다.
          </DraftNotice>
        )}

        <Section id="symptoms" title="주요 증상">
          {c.symptoms.length ? (
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              {c.symptoms.map((s) => <li key={s}>{s}</li>)}
            </ul>
          ) : (
            <CitedList items={c.symptomsCited ?? []} c={c} />
          )}
        </Section>
        <Section id="causes" title="원인과 위험 요인"><CitedList items={c.causes} c={c} /></Section>
        <Section id="diagnosis" title="진단은 어떻게 하나요"><CitedList items={c.diagnosis} c={c} /></Section>
        <Section id="course" title="경과와 회복 기간"><CitedList items={c.naturalCourse} c={c} /></Section>
        <Section id="red-flags" title="즉시 진료가 필요한 증상"><CitedList items={c.redFlags} c={c} ordered /></Section>

        <Section id="treatments" title={c.headings?.treatments ?? "비수술 치료의 종류와 근거"}>
          {c.treatments.length ? (
            <table className="w-full break-keep text-left text-slate-600 md:table-fixed">
              <caption className="sr-only">{c.name} 치료의 목적과 근거</caption>
              <thead className="sr-only bg-slate-100 text-slate-800 md:not-sr-only md:table-header-group">
                <tr>
                  <th className="p-3 md:w-[18%]">치료</th>
                  <th className="p-3 md:w-[27%]">목적</th>
                  <th className="p-3">근거</th>
                </tr>
              </thead>
              <tbody className="block align-top md:table-row-group md:divide-y md:divide-slate-100">
                {c.treatments.map((t) => (
                  <tr key={t.name} className="mb-3 block rounded-lg border border-slate-200 p-4 md:mb-0 md:table-row md:rounded-none md:border-0 md:p-0">
                    <td className="block pb-2 font-semibold text-slate-800 md:table-cell md:p-3 md:pb-3 md:text-slate-600">{t.name}</td>
                    <td className="block py-1 before:mb-0.5 before:block before:text-xs before:font-semibold before:text-slate-500 before:content-['목적'] md:table-cell md:p-3 md:before:hidden">{t.purpose}</td>
                    <td className="block py-1 before:mb-0.5 before:block before:text-xs before:font-semibold before:text-slate-500 before:content-['근거'] md:table-cell md:p-3 md:before:hidden">{t.evidence}<Cites refs={t.refs} c={c} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <Pending />}
        </Section>

        {c.clinicTreatments.length > 0 && (
        <Section id="clinic" title={c.headings?.clinic ?? "다나을신경외과의 비수술 치료"}>
          <ul className="space-y-3 text-slate-700">
            {c.clinicTreatments.map((t) => (
              <li key={t.name}>
                <span className="font-semibold">{t.name}</span>
                {t.method && `: ${t.method}.`}
                {t.suitable && ` ${t.suitable} 고려합니다.`}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-slate-600">
            어떤 치료가 적합한지는 진찰 후 정해집니다.{" "}
            <Link href="/contact" className="text-primary font-semibold hover:underline">진료시간·오시는 길</Link>
          </p>
        </Section>
        )}

        <Section id="surgery" title={c.headings?.surgery ?? "수술을 고려하는 경우"}><CitedList items={c.surgery} c={c} /></Section>
        <Section id="self-care" title="일상 생활 관리"><CitedList items={c.selfCare} c={c} /></Section>

        <Section id="references" title="참고문헌">
          {c.references.length ? (
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600">
              {c.references.map((r, i) => (
                <li key={r.key} id={`ref-${i + 1}`}>
                  {r.publisher}. {r.title}
                  {r.year ? ` (${r.year})` : ""}.{" "}
                  <a href={r.url} rel="noopener noreferrer" target="_blank" className="text-primary underline break-all">{r.url}</a>
                </li>
              ))}
            </ol>
          ) : <Pending />}
        </Section>

        <p className="text-sm text-slate-500 leading-relaxed">
          이 페이지는 일반적인 의학 정보이며 개인의 진단이나 치료를 대신하지 않습니다. 증상이 있으면 진료를 받으세요.
          전화 {CLINIC_INFO.phone}
        </p>
      </div>
    </main>
  );
}

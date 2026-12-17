import Link from "next/link";
import Header from "@/app/ui/Header";
import TranslationNote from "@/app/ui/TranslationNote";
import { JsonLd, pageJsonLd } from "@/app/lib/jsonld";
import { PAGES } from "@/app/lib/pages";
import { DOCTOR, DOCTOR_EN } from "@/app/lib/doctor";
import { CLINIC_INFO_EN } from "@/app/lib/clinic-info";
import { SITE_URL } from "@/app/lib/site";
import { enPath, localePath } from "@/app/lib/i18n";
import { metadataEn } from "@/app/lib/metadata-en";

const TITLE = "Our Doctor";

export const metadata = metadataEn(
  "/doctor",
  TITLE,
  `${CLINIC_INFO_EN.name}: profile and areas of practice of ${DOCTOR_EN.role} ${DOCTOR_EN.name} (${DOCTOR_EN.credential}).`,
);

const CLINICS = [PAGES.spine, PAGES.joint, PAGES.pain, PAGES.surgery, PAGES.obesity];

const physicianLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  "@id": `${SITE_URL}${enPath("/doctor")}#physician`,
  name: DOCTOR_EN.name,
  alternateName: DOCTOR_EN.nameKo,
  jobTitle: DOCTOR_EN.role,
  medicalSpecialty: "https://schema.org/Neurologic",
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: DOCTOR_EN.credential,
  },
  worksFor: { "@id": `${SITE_URL}/#clinic` },
  url: `${SITE_URL}${enPath("/doctor")}`,
};

function Block({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
      <h2 className="text-xl font-bold text-slate-800 mb-4">{title}</h2>
      <ul className="list-disc pl-5 space-y-2 text-slate-600">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default function DoctorPageEn() {
  return (
    <main id="main" className="min-h-screen bg-slate-50 pt-28 md:pt-36 pb-20">
      <JsonLd data={pageJsonLd(PAGES.doctor, TITLE, "en")} />
      <JsonLd data={physicianLd} />
      <Header />
      <div className="container mx-auto px-4 max-w-3xl space-y-6">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-800">
          Dr. {DOCTOR_EN.name} <span lang="ko" className="text-slate-400 text-2xl md:text-3xl">{DOCTOR_EN.nameKo}</span>
        </h1>
        <p className="text-lg text-slate-600">
          {DOCTOR_EN.role}, {CLINIC_INFO_EN.name} · {DOCTOR_EN.credential}
        </p>
        <TranslationNote modified={PAGES.doctor.modified} />
        <Block title="Education" items={DOCTOR_EN.education} />
        <Block title="Career" items={DOCTOR_EN.career} />
        <Block title="Professional societies" items={DOCTOR_EN.societies} />
        {DOCTOR.publications && <Block title="Publications" items={DOCTOR.publications} />}
        <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Areas of practice</h2>
          <ul className="grid sm:grid-cols-2 gap-2">
            {CLINICS.map(({ nameEn, path }) => (
              <li key={path}>
                <Link href={localePath("en", path)} className="text-primary font-semibold hover:underline">
                  {nameEn}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}

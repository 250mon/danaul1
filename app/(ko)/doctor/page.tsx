import type { Metadata } from "next";
import { alternatesFor } from "@/app/lib/i18n";
import Link from "next/link";
import Header from "@/app/ui/Header";
import { DraftNotice } from "@/app/ui/DraftBadge";
import { JsonLd, pageJsonLd } from "@/app/lib/jsonld";
import { PAGES } from "@/app/lib/pages";
import { DOCTOR, DOCTOR_ID_PATH } from "@/app/lib/doctor";
import { CLINIC_INFO } from "@/app/lib/clinic-info";
import { SITE_URL } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "의료진 소개",
  description: `${CLINIC_INFO.name} ${DOCTOR.name} ${DOCTOR.role}(${DOCTOR.credential})의 진료 분야와 소개입니다.`,
  alternates: alternatesFor("/doctor", "ko"),
  openGraph: { title: `의료진 소개 | ${CLINIC_INFO.name}`, url: "/doctor" },
};

const CLINICS = [PAGES.spine, PAGES.joint, PAGES.pain, PAGES.surgery, PAGES.obesity];

const physicianLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  "@id": `${SITE_URL}${DOCTOR_ID_PATH}`,
  name: DOCTOR.name,
  jobTitle: DOCTOR.role,
  medicalSpecialty: "https://schema.org/Neurologic",
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: DOCTOR.credential,
  },
  worksFor: { "@id": `${SITE_URL}/#clinic` },
  url: `${SITE_URL}/doctor`,
};

function Pending({ title, items }: { title: string; items: readonly string[] | null }) {
  return (
    <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
      <h2 className="text-xl font-bold text-slate-800 mb-4">{title}</h2>
      {items ? (
        <ul className="list-disc pl-5 space-y-2 text-slate-600">
          {items.map((i) => <li key={i}>{i}</li>)}
        </ul>
      ) : (
        <p className="text-slate-400">확인 후 기재</p>
      )}
    </section>
  );
}

export default function DoctorPage() {
  return (
    <main id="main" className="min-h-screen bg-slate-50 pt-28 md:pt-36 pb-20">
      <JsonLd data={pageJsonLd(PAGES.doctor, metadata.title as string)} />
      <JsonLd data={physicianLd} />
      <Header />
      <div className="container mx-auto px-4 max-w-3xl space-y-6">
        <DraftNotice>
          학력·경력·학회는 원장님 제공 프로필 기준입니다. 직함은 확인 후 기재합니다.
        </DraftNotice>
        <h1 className="text-3xl md:text-5xl font-bold text-slate-800">
          {DOCTOR.name} {DOCTOR.role}
        </h1>
        <p className="text-lg text-slate-600">
          {CLINIC_INFO.name} · {DOCTOR.credential}
        </p>
        <Pending title="학력" items={DOCTOR.education} />
        <Pending title="주요 경력" items={DOCTOR.career} />
        <Pending title="학회 활동" items={DOCTOR.societies} />
        {DOCTOR.publications && <Pending title="논문" items={DOCTOR.publications} />}
        <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-4">진료 분야</h2>
          <ul className="grid sm:grid-cols-2 gap-2">
            {CLINICS.map(({ name, path }) => (
              <li key={path}>
                <Link href={path} className="text-primary font-semibold hover:underline">{name}</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}

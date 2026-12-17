import Link from "next/link";
import { CLINIC_INFO, CLINIC_INFO_EN, INTERNATIONAL_PATIENTS } from "@/app/lib/clinic-info";
import { NAVER_BOOKING_URL } from "@/app/lib/data";
import { localePath } from "@/app/lib/i18n";

/**
 * Practical details for a first visit from abroad. Everything comes from
 * CLINIC_INFO; the optional rows appear only once the clinic has confirmed them
 * in INTERNATIONAL_PATIENTS, so nothing here is a guess.
 */
export default function InternationalPatients() {
  const optional = [
    ["Language support", INTERNATIONAL_PATIENTS.languageSupport],
    ["Payment", INTERNATIONAL_PATIENTS.payment],
    ["Insurance", INTERNATIONAL_PATIENTS.insurance],
  ].filter((row): row is [string, string] => !!row[1]);

  return (
    <section aria-labelledby="international-h" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 id="international-h" className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center">
          Visiting from abroad
        </h2>
        <dl className="space-y-6 text-slate-600 leading-relaxed">
          <div>
            <dt className="font-bold text-slate-800">Booking</dt>
            <dd>
              Book online through{" "}
              <a href={NAVER_BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline">
                Naver Booking
              </a>
              , or call{" "}
              <a href={`tel:${CLINIC_INFO_EN.phoneInternational}`} className="text-primary font-semibold underline">
                {CLINIC_INFO_EN.phoneInternational}
              </a>{" "}
              from abroad ({CLINIC_INFO.phone} within Korea).
            </dd>
          </div>
          <div>
            <dt className="font-bold text-slate-800">Address to show a taxi driver or map app</dt>
            <dd lang="ko">{CLINIC_INFO.address.full}</dd>
          </div>
          <div>
            <dt className="font-bold text-slate-800">Getting here</dt>
            <dd>
              {CLINIC_INFO_EN.transit.subway}.{" "}
              <Link href={localePath("en", "/contact")} className="text-primary font-semibold underline">
                Hours, map and directions
              </Link>
            </dd>
          </div>
          {optional.map(([label, value]) => (
            <div key={label}>
              <dt className="font-bold text-slate-800">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import Header from "@/app/ui/Header";
import ContactEn from "../components/ContactEn";
import { CLINIC_INFO, CLINIC_INFO_EN } from "@/app/lib/clinic-info";
import { SEO_EN } from "@/app/lib/seo";
import { JsonLd, pageJsonLd } from "@/app/lib/jsonld";
import { PAGES } from "@/app/lib/pages";
import { metadataEn } from "@/app/lib/metadata-en";

const TITLE = "Hours & Directions";

export const metadata = metadataEn(
  "/contact",
  TITLE,
  `${SEO_EN.areaSpecialty}. ${CLINIC_INFO_EN.address.full}. ${CLINIC_INFO_EN.transit.subway}. ` +
    `Weekdays ${CLINIC_INFO.hours.weekday}, Tuesday evening until ${CLINIC_INFO.schedule.tuesday.closes}, Saturday ${CLINIC_INFO.hours.saturday}. ` +
    `Phone ${CLINIC_INFO_EN.phoneInternational}.`,
);

export default function ContactPageEn() {
  return (
    <div className="relative w-full">
      <JsonLd data={pageJsonLd(PAGES.contact, TITLE, "en")} />
      <Header />
      <ContactEn />
    </div>
  );
}

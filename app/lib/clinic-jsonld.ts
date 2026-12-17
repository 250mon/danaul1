import { CLINIC_INFO, CLINIC_INFO_EN, getOpeningHoursSpecification } from "./clinic-info";
import { NAVER_BOOKING_URL } from "./data";
import { SITE_URL } from "./site";
import { PAGES } from "./pages";
import { enPath, type Locale } from "./i18n";

const OFFER_PAGES = [PAGES.spine, PAGES.joint, PAGES.pain, PAGES.surgery, PAGES.obesity];

/** Sitewide MedicalClinic + WebSite graph, in the language of the site being rendered. */
export function clinicJsonLd(locale: Locale) {
  const en = locale === "en";
  const homeUrl = en ? `${SITE_URL}${enPath("/")}` : SITE_URL;
  const address = en
    ? {
        streetAddress: CLINIC_INFO_EN.address.street,
        addressLocality: CLINIC_INFO_EN.address.locality,
        addressRegion: CLINIC_INFO_EN.address.region,
      }
    : {
        streetAddress: CLINIC_INFO.address.street,
        addressLocality: CLINIC_INFO.address.locality,
        addressRegion: CLINIC_INFO.address.region,
      };
  const districts = en ? CLINIC_INFO_EN.areas.districts : CLINIC_INFO.areas.districts;
  const regionName = en ? CLINIC_INFO_EN.address.region : CLINIC_INFO.address.region;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${SITE_URL}/#clinic`,
        name: en ? CLINIC_INFO_EN.name : CLINIC_INFO.name,
        alternateName: en
          ? [CLINIC_INFO.name, CLINIC_INFO.alternateName]
          : [CLINIC_INFO.alternateName, CLINIC_INFO.nameEn],
        url: homeUrl,
        telephone: CLINIC_INFO_EN.phoneInternational,
        logo: `${SITE_URL}/danaul/danaul_logo_with_text.png`,
        image: `${SITE_URL}/og/danaul-og.jpg`,
        // schema.org MedicalSpecialty values; "Orthopedic" is not one of them.
        medicalSpecialty: [
          "https://schema.org/Musculoskeletal",
          "https://schema.org/Neurologic",
          "https://schema.org/Surgical",
          "https://schema.org/DietNutrition",
        ],
        currenciesAccepted: "KRW",
        address: {
          "@type": "PostalAddress",
          ...address,
          postalCode: CLINIC_INFO.address.postalCode,
          addressCountry: CLINIC_INFO.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: CLINIC_INFO.coordinates.lat,
          longitude: CLINIC_INFO.coordinates.lng,
        },
        openingHoursSpecification: getOpeningHoursSpecification(),
        // The clinic sits on the 광진구 / 성동구 boundary, so both districts are served.
        areaServed: [
          ...districts.map((d) => `${regionName} ${d}`),
          ...(en ? CLINIC_INFO_EN.areas.gwangjin : CLINIC_INFO.areas.gwangjin),
          ...(en ? CLINIC_INFO_EN.areas.seongdong : CLINIC_INFO.areas.seongdong),
        ].map((name) => ({ "@type": "AdministrativeArea", name })),
        publicAccess: true,
        hasMap: CLINIC_INFO.maps.naver,
        sameAs: [CLINIC_INFO.maps.naver, CLINIC_INFO.maps.kakao],
        potentialAction: {
          "@type": "ReserveAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: NAVER_BOOKING_URL,
            actionPlatform: [
              "https://schema.org/DesktopWebPlatform",
              "https://schema.org/MobileWebPlatform",
            ],
          },
        },
        // The five clinics are departments of one practice, not MedicalProcedures.
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: en ? "Our clinics" : "진료 안내",
          itemListElement: OFFER_PAGES.map(({ name, nameEn, path }) => ({
            "@type": "OfferCatalog",
            name: en ? nameEn : name,
            url: `${SITE_URL}${en ? enPath(path) : path}`,
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": en ? `${homeUrl}#website` : `${SITE_URL}/#website`,
        url: homeUrl,
        name: en ? CLINIC_INFO_EN.name : CLINIC_INFO.name,
        inLanguage: en ? "en" : "ko-KR",
        publisher: { "@id": `${SITE_URL}/#clinic` },
      },
    ],
  };
}

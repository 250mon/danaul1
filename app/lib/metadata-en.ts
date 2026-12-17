import type { Metadata } from "next";
import { CLINIC_INFO_EN } from "./clinic-info";
import { SEO_EN } from "./seo";
import { alternatesFor, enPath } from "./i18n";

/** Open Graph block for an English page; complete, because a page-level block replaces the layout's. */
export function openGraphEn(title: string, description: string, koPath: string): NonNullable<Metadata["openGraph"]> {
  return {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ko_KR"],
    url: enPath(koPath),
    siteName: CLINIC_INFO_EN.name,
    title,
    description,
    images: [{ url: "/og/danaul-og.jpg", width: 1200, height: 630, alt: CLINIC_INFO_EN.name }],
  };
}

/** Metadata for an English page whose Korean counterpart lives at `koPath`. */
export function metadataEn(koPath: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: alternatesFor(koPath, "en"),
    openGraph: openGraphEn(`${title}${SEO_EN.titleSuffix}`, description, koPath),
  };
}

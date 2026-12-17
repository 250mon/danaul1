import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";
import { PAGES } from "./lib/pages";
import { enPath } from "./lib/i18n";
import { conditionPath, publishedConditions } from "./lib/conditions";

// Google ignores changefreq and priority, so only url and a real lastmod are emitted.
// Every page that exists in both languages lists both URLs with hreflang alternates.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.values(PAGES).flatMap(({ path, modified }) => {
    const ko = `${SITE_URL}${path}`;
    const en = `${SITE_URL}${enPath(path)}`;
    const alternates = { languages: { ko, en, "x-default": ko } };
    const lastModified = new Date(modified);
    return [
      { url: ko, lastModified, alternates },
      { url: en, lastModified, alternates },
    ];
  });
  // Condition pages are listed only once published and physician-reviewed.
  // They have no English version, so they carry no alternates.
  const conditions = publishedConditions().map(({ slug, modified }) => ({
    url: `${SITE_URL}${conditionPath(slug)}`,
    lastModified: new Date(modified),
  }));
  return [...pages, ...conditions];
}

import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";
import { PAGES } from "./lib/pages";
import { conditionPath, publishedConditions } from "./lib/conditions";

// Google ignores changefreq and priority, so only url and a real lastmod are emitted.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.values(PAGES).map(({ path, modified }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(modified),
  }));
  // Condition pages are listed only once published and physician-reviewed.
  const conditions = publishedConditions().map(({ slug, modified }) => ({
    url: `${SITE_URL}${conditionPath(slug)}`,
    lastModified: new Date(modified),
  }));
  return [...pages, ...conditions];
}

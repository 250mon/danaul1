import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";

export default function robots(): MetadataRoute.Robots {
  // Staging builds (NEXT_PUBLIC_NOINDEX=1) must never be crawled.
  if (process.env.NEXT_PUBLIC_NOINDEX) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      // Yeti is Naver's crawler and is named explicitly so it gets its own rule.
      { userAgent: "Yeti", allow: "/", disallow: ["/api/"] },
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

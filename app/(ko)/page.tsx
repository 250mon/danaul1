import type { Metadata } from "next";
import { alternatesFor } from "@/app/lib/i18n";
import { SEO } from "@/app/lib/seo";
import DanaulHome from "./danaul/components/DanaulHome";

export const metadata: Metadata = {
  title: SEO.siteTitle,
  description: SEO.shortDescription,
  alternates: alternatesFor("/", "ko"),
};

export default function Home() {
  return <DanaulHome />;
}

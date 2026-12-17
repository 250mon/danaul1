import type { Metadata } from "next";
import Header from "@/app/ui/Header";
import Hero from "@/app/ui/Hero";
import SectionCard from "@/app/ui/SectionCard";
import InternationalPatients from "@/app/ui/InternationalPatients";
import { CLINIC_INFO_EN } from "@/app/lib/clinic-info";
import { HOME_HERO_EN, HOME_SECTIONS_EN } from "@/app/lib/en/home";
import { SEO_EN } from "@/app/lib/seo";
import { alternatesFor, localePath } from "@/app/lib/i18n";
import { openGraphEn } from "@/app/lib/metadata-en";

export const metadata: Metadata = {
  title: { absolute: SEO_EN.siteTitle },
  description: SEO_EN.shortDescription,
  alternates: alternatesFor("/", "en"),
  openGraph: openGraphEn(SEO_EN.siteTitle, SEO_EN.shortDescription, "/"),
};

export default function EnglishHome() {
  return (
    <main id="main" className="relative w-full min-h-screen bg-slate-50">
      <Header />

      <Hero
        backgroundImage={HOME_HERO_EN.bg}
        title={HOME_HERO_EN.title}
        subtitle={HOME_HERO_EN.subtitle}
        description={HOME_HERO_EN.description}
        headline={
          <>
            A pain-free tomorrow,{" "}<br />
            with <span className="text-primary">Danaul</span>
          </>
        }
        bookLabel="Book on Naver"
        callLabel="Call"
        phoneHref={`tel:${CLINIC_INFO_EN.phoneInternational}`}
        phoneDisplay={CLINIC_INFO_EN.phoneInternational}
        scrollLabel="Scroll down"
      />

      <div className="w-full bg-slate-50">
        {HOME_SECTIONS_EN.map((section, index) => (
          <SectionCard
            key={section.id}
            id={section.id}
            title={section.title}
            subtitle={section.subtitle}
            description={section.description}
            backgroundImage={section.bg}
            align={index % 2 === 0 ? "right" : "left"}
            link={localePath("en", section.link)}
            linkLabel={`Learn more about the ${section.title}`}
          />
        ))}
      </div>

      <InternationalPatients />
    </main>
  );
}

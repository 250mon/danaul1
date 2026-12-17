import type { Metadata } from "next";
import "../../globals.css";
import Footer from "../../ui/Footer";
import Analytics from "../../ui/Analytics";
import { CLINIC_INFO_EN } from "../../lib/clinic-info";
import { SITE_URL } from "../../lib/site";
import { SEO_EN } from "../../lib/seo";
import { clinicJsonLd } from "../../lib/clinic-jsonld";
import { openGraphEn } from "../../lib/metadata-en";
import { UI } from "../../lib/i18n";

// Root layout of the English site (everything under /en). The Korean site has
// its own root layout in app/(ko); two roots are what let <html lang> differ.
// AdminProvider is deliberately absent: it only feeds the Korean popups.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_EN.siteTitle,
    template: `%s${SEO_EN.titleSuffix}`,
  },
  description: SEO_EN.shortDescription,
  keywords: SEO_EN.keywords,
  applicationName: CLINIC_INFO_EN.name,
  openGraph: openGraphEn(SEO_EN.siteTitle, SEO_EN.shortDescription, "/"),
  twitter: {
    card: "summary_large_image",
    title: SEO_EN.siteTitle,
    description: SEO_EN.shortDescription,
    images: ["/og/danaul-og.jpg"],
  },
  robots: process.env.NEXT_PUBLIC_NOINDEX
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      },
  icons: {
    icon: "/favicons/favicon-da.png",
  },
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/pretendard/PretendardVariable.site.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">
        <Analytics />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[999] focus:top-2 focus:left-2 focus:bg-white focus:text-primary focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
        >
          {UI.en.skip}
        </a>
        {children}
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd("en")).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}

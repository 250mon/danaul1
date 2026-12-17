import type { Metadata } from "next";
import "../globals.css";
import { AdminProvider } from "../ui/AdminContext";
import Footer from "../ui/Footer";
import Analytics from "../ui/Analytics";
import { CLINIC_INFO } from "../lib/clinic-info";
import { SITE_URL } from "../lib/site";
import { SEO } from "../lib/seo";
import { clinicJsonLd } from "../lib/clinic-jsonld";
import { UI } from "../lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO.siteTitle,
    template: `%s${SEO.titleSuffix}`,
  },
  description: SEO.shortDescription,
  keywords: [
    ...SEO.areaKeywords,
    "광진구 허리디스크",
    "광진구 목디스크",
    "광진구 무릎 통증",
    "광진구 체외충격파",
    "광진구 야간진료",
    CLINIC_INFO.name,
  ],
  applicationName: CLINIC_INFO.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: CLINIC_INFO.name,
    title: SEO.siteTitle,
    description: SEO.socialDescription,
    images: [
      {
        url: "/og/danaul-og.jpg",
        width: 1200,
        height: 630,
        alt: CLINIC_INFO.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.siteTitle,
    description: SEO.socialDescription,
    images: ["/og/danaul-og.jpg"],
  },
  robots: process.env.NEXT_PUBLIC_NOINDEX ? { index: false, follow: false } : {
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
  verification: {
    // Fill in after registering with Naver Search Advisor / Google Search Console.
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    }),
    ...(process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION && {
      other: {
        "naver-site-verification":
          process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION,
      },
    }),
  },
  icons: {
    icon: "/favicons/favicon-da.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        {/* Every page needs this one; without the hint it is not discovered
            until the stylesheet parses. The dynamic-subset slices behind it
            stay unpreloaded — they are only fetched for stray characters. */}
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
          {UI.ko.skip}
        </a>
        <AdminProvider>{children}</AdminProvider>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd("ko")) }}
        />
      </body>
    </html>
  );
}

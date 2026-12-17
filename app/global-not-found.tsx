import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { CLINIC_INFO, CLINIC_INFO_EN } from "./lib/clinic-info";

// The site-wide 404, used for every URL that matches no route.
//
// The Korean and English sites are separate root layouts (app/(ko), app/(en)/en),
// and Next cannot render a root layout's own not-found.tsx for an unmatched URL
// when no app/layout.tsx exists - the response is a 404 with an empty body. This
// file (enabled by experimental.globalNotFound in next.config.ts) supplies a full
// document instead. It cannot know the visitor's language, so it shows both.
export const metadata: Metadata = {
  title: `페이지를 찾을 수 없습니다 | Page not found | ${CLINIC_INFO.name}`,
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="ko">
      <body className="antialiased">
        <main id="main" className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-24">
          <div className="text-center max-w-lg">
            <p className="text-primary font-bold tracking-widest text-sm uppercase mb-4">404</p>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              <span lang="ko">페이지를 찾을 수 없습니다</span>
              <span lang="en" className="block text-xl md:text-2xl font-semibold text-slate-500 mt-2">
                Page not found
              </span>
            </h1>
            <p lang="ko" className="text-slate-600 leading-relaxed mb-3">
              주소가 바뀌었거나 삭제된 페이지입니다. 진료 문의는 {CLINIC_INFO.phone}으로 연락해 주세요.
            </p>
            <p lang="en" className="text-slate-600 leading-relaxed mb-10">
              The address may have changed, or the page may have been removed. For appointments, please call{" "}
              {CLINIC_INFO_EN.phoneInternational}.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/"
                className="px-6 py-3 bg-primary text-white rounded-xl font-bold shadow-md hover:bg-blue-800 transition-colors"
              >
                <span lang="ko">홈으로</span>
              </Link>
              <Link
                href="/en"
                className="px-6 py-3 bg-white text-primary border border-blue-100 rounded-xl font-bold shadow-sm hover:shadow-md transition-shadow"
              >
                <span lang="en">English home</span>
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}

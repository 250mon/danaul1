// Public routes, their display names and last content change.
//
// `modified` feeds the sitemap's <lastmod> and each page's schema.org
// dateModified. Bump it when the page's content actually changes; a build
// timestamp tells crawlers nothing.

export interface PageInfo {
  path: string;
  name: string;
  /** Display name on the English site. */
  nameEn: string;
  /** ISO date (YYYY-MM-DD) of the last content change. */
  modified: string;
}

export const PAGES = {
  home: { path: '/', name: '홈', nameEn: 'Home', modified: '2026-10-27' },
  spine: { path: '/spine', name: '척추 클리닉', nameEn: 'Spine Clinic', modified: '2026-10-27' },
  joint: { path: '/joint', name: '관절 클리닉', nameEn: 'Joint Clinic', modified: '2026-12-15' },
  pain: { path: '/pain', name: '통증 클리닉', nameEn: 'Pain Clinic', modified: '2026-12-15' },
  surgery: { path: '/surgery', name: '외과 클리닉', nameEn: 'Surgery Clinic', modified: '2026-12-15' },
  obesity: { path: '/obesity', name: '비만 클리닉', nameEn: 'Obesity Clinic', modified: '2026-12-15' },
  doctor: { path: '/doctor', name: '의료진 소개', nameEn: 'Our Doctor', modified: '2026-10-28' },
  contact: { path: '/contact', name: '진료시간 · 오시는 길', nameEn: 'Hours & Directions', modified: '2026-10-27' },
  exercise: { path: '/exercise', name: '재활 운동 동영상 가이드', nameEn: 'Rehabilitation Exercise Videos', modified: '2026-12-15' },
} as const satisfies Record<string, PageInfo>;

/** The English site covers exactly these pages; every other route is Korean-only. */
export const TRANSLATED_PATHS: ReadonlySet<string> = new Set(Object.values(PAGES).map((p) => p.path));

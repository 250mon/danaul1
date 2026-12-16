// Public routes, their display names and last content change.
//
// `modified` feeds the sitemap's <lastmod> and each page's schema.org
// dateModified. Bump it when the page's content actually changes; a build
// timestamp tells crawlers nothing.

export interface PageInfo {
  path: string;
  name: string;
  /** ISO date (YYYY-MM-DD) of the last content change. */
  modified: string;
}

export const PAGES = {
  home: { path: '/', name: '홈', modified: '2026-10-27' },
  spine: { path: '/spine', name: '척추 클리닉', modified: '2026-10-27' },
  joint: { path: '/joint', name: '관절 클리닉', modified: '2026-12-15' },
  pain: { path: '/pain', name: '통증 클리닉', modified: '2026-12-15' },
  surgery: { path: '/surgery', name: '외과 클리닉', modified: '2026-12-15' },
  obesity: { path: '/obesity', name: '비만 클리닉', modified: '2026-12-15' },
  doctor: { path: '/doctor', name: '의료진 소개', modified: '2026-10-28' },
  contact: { path: '/contact', name: '진료시간 · 오시는 길', modified: '2026-10-27' },
  exercise: { path: '/exercise', name: '재활 운동 동영상 가이드', modified: '2026-12-15' },
} as const satisfies Record<string, PageInfo>;

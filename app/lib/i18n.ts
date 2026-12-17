// Locale plumbing for the two sites: Korean at "/" and English under "/en".
//
// Korean routes live in app/(ko), English routes in app/(en)/en; each group has
// its own root layout so <html lang> is correct in the served HTML. The English
// site covers only the pages in PAGES (TRANSLATED_PATHS); everything else, such
// as the condition library, is Korean-only and the language switcher says so by
// sending English readers to the English home instead of a missing page.

import { TRANSLATED_PATHS } from "./pages";

export type Locale = "ko" | "en";

export const EN_PREFIX = "/en";

/** "/spine" -> "/en/spine"; "/" -> "/en". */
export const enPath = (koPath: string) => (koPath === "/" ? EN_PREFIX : `${EN_PREFIX}${koPath}`);

/** "/en/spine" -> "/spine"; "/en" -> "/". */
export const koPath = (path: string) => {
  const stripped = path.replace(/^\/en(?=\/|$)/, "");
  return stripped === "" ? "/" : stripped;
};

export const isEnglishPath = (path: string) => path === EN_PREFIX || path.startsWith(`${EN_PREFIX}/`);

/** Locale-aware internal link: pass the Korean path, get the path for `locale`. */
export const localePath = (locale: Locale, path: string) => (locale === "en" ? enPath(path) : path);

/** Where the language switcher should send a reader currently on `pathname`. */
export function switchTarget(pathname: string): { locale: Locale; href: string } {
  if (isEnglishPath(pathname)) return { locale: "ko", href: koPath(pathname) };
  const [clean] = pathname.split(/[?#]/);
  const normalised = clean.length > 1 ? clean.replace(/\/$/, "") : clean;
  return { locale: "en", href: TRANSLATED_PATHS.has(normalised) ? enPath(normalised) : EN_PREFIX };
}

/** Metadata `alternates` for a page that exists in both languages. */
export function alternatesFor(path: string, locale: Locale) {
  return {
    canonical: localePath(locale, path),
    languages: { ko: path, en: enPath(path), "x-default": path },
  };
}

/** Strings shared by the header and footer, in both languages. */
export const UI = {
  ko: {
    skip: "본문 바로가기",
    homeLabel: "다나을신경외과의원 홈",
    logoAlt: "다나을 신경외과 로고",
    mainNav: "주요 메뉴",
    mobileNav: "모바일 메뉴",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    book: "네이버 예약하기",
    nav: [
      { name: "진료안내", href: "/" },
      { name: "의료진", href: "/doctor" },
      { name: "척추클리닉", href: "/spine" },
      { name: "관절클리닉", href: "/joint" },
      { name: "통증클리닉", href: "/pain" },
      { name: "외과클리닉", href: "/surgery" },
      { name: "비만클리닉", href: "/obesity" },
      { name: "운동 영상", href: "/exercise" },
      { name: "진료시간/오시는길", href: "/contact" },
    ],
    switchLabel: "English",
    switchAria: "Switch to English",
  },
  en: {
    skip: "Skip to main content",
    homeLabel: "Danaul Neurosurgery Clinic home",
    logoAlt: "Danaul Neurosurgery Clinic logo",
    mainNav: "Main menu",
    mobileNav: "Mobile menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    book: "Book on Naver",
    nav: [
      { name: "Overview", href: "/" },
      { name: "Doctor", href: "/doctor" },
      { name: "Spine", href: "/spine" },
      { name: "Joint", href: "/joint" },
      { name: "Pain", href: "/pain" },
      { name: "Surgery", href: "/surgery" },
      { name: "Obesity", href: "/obesity" },
      { name: "Exercise Videos", href: "/exercise" },
      { name: "Hours & Directions", href: "/contact" },
    ],
    switchLabel: "한국어",
    switchAria: "한국어로 보기",
  },
} as const;

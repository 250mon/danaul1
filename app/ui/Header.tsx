"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAVER_BOOKING_URL } from "../lib/data";
import { trackEvent } from "../lib/analytics";
import { UI, isEnglishPath, localePath, switchTarget } from "../lib/i18n";

export default function Header() {
  // The language follows the URL, so pages never have to pass it down.
  const pathname = usePathname() ?? "/";
  const locale = isEnglishPath(pathname) ? "en" : "ko";
  const t = UI[locale];
  const switchTo = switchTarget(pathname);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Escape closes the drawer, and the page behind it must not scroll while open.
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  /* Removed getSectionHref function as it is no longer needed */

  const navLinks = t.nav.map((link) => ({
    name: link.name,
    href: localePath(locale, link.href),
  }));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-white shadow-sm h-16 md:h-20"
          : "bg-white/20 backdrop-sm h-20 md:h-24"
      }`}
    >
      <div className="container mx-auto px-4 h-full flex items-center justify-between relative z-50">
        {/* Logo */}
        <Link href={localePath(locale, "/")} className="flex items-center gap-2" aria-label={t.homeLabel}>
          <Image
            src="/danaul/danaul_logo_with_text.png"
            alt={t.logoAlt}
            width={150}
            height={50}
            priority
            className={`transition-all duration-300 w-auto h-6 md:h-8`}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label={t.mainNav}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-accent relative group py-2 ${
                isScrolled ? "text-gray-700" : "text-gray-800"
              }`}
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <a
            href={NAVER_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("booking_click", { location: "header" })}
            className="px-5 py-2 bg-primary text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            {t.book}
          </a>
          <Link
            href={switchTo.href}
            lang={switchTo.locale}
            hrefLang={switchTo.locale}
            aria-label={t.switchAria}
            onClick={() => trackEvent("language_switch", { to: switchTo.locale })}
            className="px-3 py-1.5 border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:border-primary hover:text-primary transition-colors"
          >
            {t.switchLabel}
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label={isMobileMenuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Menu Drawer */}
      <nav
        id="mobile-menu"
        aria-label={t.mobileNav}
        aria-hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen}
        className={`fixed top-0 right-0 bottom-0 w-[280px] bg-white transition-transform duration-300 lg:hidden pt-24 px-6 shadow-2xl ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-6">
          <Link
            href={localePath(locale, "/")}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-lg font-medium text-gray-800 border-b border-gray-100 pb-4 hover:text-primary transition-colors"
          >
            {t.homeLink}
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-gray-800 border-b border-gray-100 pb-4 hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a
            href={NAVER_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("booking_click", { location: "header_drawer" });
              setIsMobileMenuOpen(false);
            }}
            className="w-full py-4 bg-primary text-white rounded-xl text-center font-bold text-lg mt-4 shadow-lg active:scale-95 transition-transform"
          >
            {t.book}
          </a>
          <Link
            href={switchTo.href}
            lang={switchTo.locale}
            hrefLang={switchTo.locale}
            aria-label={t.switchAria}
            onClick={() => {
              trackEvent("language_switch", { to: switchTo.locale });
              setIsMobileMenuOpen(false);
            }}
            className="w-full py-3 border border-gray-300 rounded-xl text-center font-medium text-gray-700"
          >
            {t.switchLabel}
          </Link>
        </div>
      </nav>
    </header>
  );
}

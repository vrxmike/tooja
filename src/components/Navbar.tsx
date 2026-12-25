"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BRAND_LOGO,
  CONSULTATION_CONTENT,
  FOOTER_INFO,
  NAV_LINKS,
} from "@/data/siteContent";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 sm:h-20 bg-deep-obsidian border-b border-hairline-dark">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-page-margin flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
          {/* Left: Tooja Decor gold logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-gold"
            aria-label="Tooja Decor Evolution Interiors Home"
          >
            <Image
              src={BRAND_LOGO.src}
              alt={BRAND_LOGO.alt}
              width={256}
              height={256}
              priority
              className="h-10 sm:h-12 lg:h-14 w-auto object-contain mix-blend-lighten"
            />
          </Link>

          {/* Center: Four minimal uppercase links (768px+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-gutter-2xl"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-label text-label-md uppercase text-on-obsidian-muted transition-colors duration-state-change ease-state-change hover:text-antique-gold whitespace-nowrap"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Right: Consultation CTA (640px+) + Mobile Menu Trigger (<768px) */}
          <div className="flex items-center gap-3">
            <a
              href="#consultation"
              className="hidden sm:inline-flex items-center justify-center px-4 lg:px-5 py-2.5 bg-transparent text-on-obsidian border border-antique-gold rounded-sm transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
            >
              <span className="font-label text-label-md uppercase whitespace-nowrap">
                Private Consultation
              </span>
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-sidebar"
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-on-obsidian border border-hairline-gold-dark rounded-sm transition-colors duration-state-change ease-state-change hover:border-antique-gold hover:text-antique-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="square"
                aria-hidden="true"
              >
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Backdrop */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-50 bg-deep-obsidian/75 backdrop-blur-xs transition-opacity duration-surface-enter ease-surface-enter md:hidden ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Slide-Over Sidebar */}
      <aside
        id="mobile-sidebar"
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
        className={`fixed top-0 right-0 z-50 h-dvh w-[min(86vw,340px)] bg-deep-obsidian border-l border-hairline-gold-dark flex flex-col justify-between transition-transform duration-surface-enter ease-surface-enter md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="h-16 sm:h-20 px-5 border-b border-hairline-dark flex items-center justify-between gap-3">
          <Link
            href="/"
            onClick={closeMenu}
            tabIndex={isMenuOpen ? 0 : -1}
            className="flex items-center shrink-0"
            aria-label="Tooja Decor Evolution Interiors Home"
          >
            <Image
              src={BRAND_LOGO.src}
              alt={BRAND_LOGO.alt}
              width={256}
              height={256}
              className="h-10 w-auto object-contain mix-blend-lighten"
            />
          </Link>

          <button
            type="button"
            onClick={closeMenu}
            tabIndex={isMenuOpen ? 0 : -1}
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center w-11 h-11 text-on-obsidian-muted border border-hairline-dark rounded-sm transition-colors duration-state-change ease-state-change hover:border-antique-gold hover:text-antique-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold cursor-pointer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="square"
              aria-hidden="true"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>

        {/* Sidebar Body: Nav Links + Consultation Actions */}
        <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col justify-between gap-8">
          <nav aria-label="Mobile sections">
            <ul className="divide-y divide-hairline-dark border-b border-hairline-dark">
              {NAV_LINKS.map((link, index) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    tabIndex={isMenuOpen ? 0 : -1}
                    className="py-4 flex items-center justify-between text-on-obsidian transition-colors duration-state-change ease-state-change hover:text-antique-gold"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-eyebrow text-eyebrow text-antique-gold tabular-nums">
                        0{index + 1}
                      </span>
                      <span className="font-headline text-title-md">
                        {link.label}
                      </span>
                    </span>
                    <span
                      className="material-symbols-outlined text-body-sm text-antique-gold"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3">
            <a
              href="#consultation"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="w-full inline-flex items-center justify-center px-5 py-3.5 bg-primary text-on-primary border border-antique-gold rounded-sm transition-colors duration-state-change ease-state-change hover:bg-on-obsidian hover:text-charcoal-ink hover:border-on-obsidian"
            >
              <span className="font-label text-label-md uppercase">
                Book a Private Consultation
              </span>
            </a>

            <a
              href={CONSULTATION_CONTENT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="w-full inline-flex items-center justify-center px-5 py-3 bg-transparent text-on-obsidian border border-antique-gold rounded-sm transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary"
            >
              <span className="font-label text-label-md uppercase">
                {CONSULTATION_CONTENT.whatsappLabel}
              </span>
            </a>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="px-5 py-4 border-t border-hairline-gold-dark flex flex-col gap-1">
          <p className="font-eyebrow text-eyebrow uppercase text-antique-gold">
            {FOOTER_INFO.showroomLabel}
          </p>
          <p className="font-body text-body-sm text-on-obsidian">
            {FOOTER_INFO.address}
          </p>
          <a
            href={CONSULTATION_CONTENT.phoneHref}
            onClick={closeMenu}
            tabIndex={isMenuOpen ? 0 : -1}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-antique-gold transition-colors duration-state-change tabular-nums"
          >
            {CONSULTATION_CONTENT.phoneDisplay}
          </a>
        </div>
      </aside>
    </>
  );
}

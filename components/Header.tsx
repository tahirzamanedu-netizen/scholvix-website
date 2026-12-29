'use client';

import { useState } from 'react';
import { getWhatsAppUrl, siteConfig } from '@/config';
import { navLinks } from '@/data/content';
import { CloseIcon, MenuIcon, WhatsAppIcon } from '@/components/Icons';

export default function Header({ isSubpage = false }: { isSubpage?: boolean }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappUrl = getWhatsAppUrl();
  const resolveHref = (href: string) => (isSubpage && href.startsWith('#') ? `/${href}` : href);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0B1F3A]/12 bg-[var(--color-white)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark with crisp passport monogram */}
        <a
          href={isSubpage ? '/' : '#top'}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[var(--color-navy)] transition-colors duration-150 hover:text-[var(--color-passport-blue)]"
        >
          <svg
            viewBox="0 0 32 32"
            width="30"
            height="30"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="7" fill="#0B1F3A" />
            <rect
              x="4"
              y="4"
              width="24"
              height="24"
              rx="4"
              stroke="#FFFFFF"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <path
              d="M20.6 11.7c0-2.4-2-3.8-5-3.8-3 0-5.1 1.6-5.1 4.1 0 2.2 1.4 3.4 4.4 4.1l2 .4c1.7.3 2.3.9 2.3 1.9 0 1.2-1.2 2-3 2-1.9 0-3.2-.8-3.5-2.3H9.8c.4 3 2.7 4.8 6.4 4.8 3.6 0 6-1.8 6-4.7 0-2.3-1.4-3.7-4.5-4.3l-2-.4c-1.6-.3-2.3-.8-2.3-1.8 0-1 .9-1.8 2.3-1.8 1.5 0 2.5.7 2.7 1.8h2.2Z"
              fill="#FFFFFF"
            />
          </svg>
          <span className="font-heading text-2xl font-bold tracking-tight">
            {siteConfig.brandName}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={resolveHref(link.href)}
              className="shrink-0 whitespace-nowrap text-[15px] font-semibold text-[#0B1F3A]/85 underline-offset-8 transition-colors duration-150 hover:text-[var(--color-passport-blue)] hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary WhatsApp CTA + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[8px] bg-[var(--color-whatsapp-green)] px-4 py-2 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-whatsapp-green-hover)] sm:px-5"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>WhatsApp us</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-[8px] border border-[#0B1F3A]/20 text-[var(--color-navy)] transition-colors duration-150 hover:bg-[var(--color-mist)] md:hidden"
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Lightweight mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#0B1F3A]/12 bg-[var(--color-white)] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={resolveHref(link.href)}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[48px] items-center rounded-[8px] px-3 text-base font-semibold text-[var(--color-navy)] transition-colors duration-150 hover:bg-[var(--color-mist)] hover:text-[var(--color-passport-blue)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

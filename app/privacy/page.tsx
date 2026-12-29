import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { ShieldCheckIcon, WhatsAppIcon } from '@/components/Icons';
import { getWhatsAppUrl, siteConfig } from '@/config';

export const metadata: Metadata = {
  title: 'Privacy Policy | Scholvix Consultancy',
  description:
    'Learn what information Scholvix Consultancy collects, why we collect it, how we protect your privacy, and how to request deletion.',
  alternates: {
    canonical: `${siteConfig.siteUrl}/privacy/`,
  },
  openGraph: {
    type: 'website',
    url: `${siteConfig.siteUrl}/privacy/`,
    siteName: siteConfig.businessName,
    title: 'Privacy Policy | Scholvix Consultancy',
    description:
      'How Scholvix Consultancy handles consultation details, keeps your data safe, and processes deletion requests.',
  },
};

export default function PrivacyPage() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[var(--color-white)] text-[var(--color-navy)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-[var(--color-navy)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header isSubpage />

      <main id="main-content" className="flex-1">
        {/* Page title banner */}
        <section className="dark-surface passport-surface py-12 text-white lg:py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-white/85 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back to home</span>
            </Link>

            <h1 className="mt-4 max-w-[22ch] text-white">Privacy Policy</h1>
            <p className="mt-4 max-w-[64ch] text-[17px] leading-[1.65] text-white/85">
              Plain-English overview of how {siteConfig.businessName} handles the information you
              share when asking for study-abroad or visa guidance.
            </p>
          </div>
        </section>

        {/* Policy body */}
        <section className="bg-[var(--color-white)] py-12 lg:py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-[70ch] space-y-10">
              <div>
                <div
                  aria-hidden="true"
                  className="mb-3 h-0.5 w-10 bg-[var(--color-passport-blue)]"
                />
                <h2 className="text-[24px] font-bold text-[var(--color-navy)] lg:text-[28px]">
                  1. Information we collect
                </h2>
                <p className="mt-3 text-[17px] leading-[1.65] text-[#0B1F3A]/80">
                  When you submit our consultation form or message us on WhatsApp, we collect only
                  the details you choose to provide:
                </p>
                <ul className="mt-4 space-y-2 rounded-[12px] border border-[#0B1F3A]/12 bg-[var(--color-mist)]/60 p-5 text-[16px] text-[var(--color-navy)]">
                  <li className="font-medium">&bull; Your full name</li>
                  <li className="font-medium">&bull; Your phone or WhatsApp number</li>
                  <li className="font-medium">
                    &bull; Your target country, requested service, and preferred consulate location
                  </li>
                  <li className="font-medium">&bull; Any message or details you share with us</li>
                </ul>
              </div>

              <div>
                <h2 className="text-[24px] font-bold text-[var(--color-navy)] lg:text-[28px]">
                  2. Why we collect this information
                </h2>
                <p className="mt-3 text-[17px] leading-[1.65] text-[#0B1F3A]/80">
                  We use your information strictly to reply to your inquiry, understand your
                  destination or visa requirements, provide a written fee quote, and deliver the
                  consultancy service you request. We do not use your contact details for
                  third-party marketing.
                </p>
              </div>

              <div className="rounded-[12px] border border-[#0B1F3A]/15 bg-[var(--color-mist)]/65 p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheckIcon className="mt-1 h-5 w-5 shrink-0 text-[var(--color-passport-blue)]" />
                  <div>
                    <h2 className="text-[22px] font-bold text-[var(--color-navy)] lg:text-[24px]">
                      3. What we never do or ask for
                    </h2>
                    <p className="mt-2.5 text-[16px] leading-[1.65] text-[#0B1F3A]/85">
                      We do <strong>not</strong> sell, rent, or trade client data to any third
                      party. We <strong>never</strong> request bank card numbers, CVV security
                      codes, or your personal embassy or visa-portal passwords.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-[24px] font-bold text-[var(--color-navy)] lg:text-[28px]">
                  4. Requesting deletion of your data
                </h2>
                <p className="mt-3 text-[17px] leading-[1.65] text-[#0B1F3A]/80">
                  You may ask us to review, update, or permanently delete your contact details and
                  messages at any time. To request deletion, email us at{' '}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold text-[var(--color-passport-blue)] underline underline-offset-4 hover:text-[var(--color-navy)]"
                  >
                    {siteConfig.email}
                  </a>{' '}
                  with your name and the phone number you used to contact us.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#0B1F3A]/12 pt-8">
                <Link
                  href="/"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border-2 border-[var(--color-passport-blue)] px-6 py-2.5 text-[15px] font-semibold text-[var(--color-passport-blue)] transition-colors duration-150 hover:bg-[var(--color-passport-blue)] hover:text-white"
                >
                  &larr; Back to home
                </Link>
                <Link
                  href="/terms/"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] px-4 py-2.5 text-[15px] font-semibold text-[var(--color-navy)] underline-offset-4 hover:text-[var(--color-passport-blue)] hover:underline"
                >
                  Read Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer isSubpage />

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${siteConfig.businessName} on WhatsApp`}
        className="fixed bottom-4 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-whatsapp-green)] text-white shadow-[0_12px_28px_-6px_rgba(11,31,58,0.50)] ring-2 ring-white transition-colors duration-150 hover:bg-[var(--color-whatsapp-green-hover)]"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
      </a>
    </div>
  );
}

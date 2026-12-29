import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { ShieldCheckIcon, WhatsAppIcon } from '@/components/Icons';
import { getWhatsAppUrl, siteConfig } from '@/config';

export const metadata: Metadata = {
  title: 'Terms of Service | Scholvix Consultancy',
  description:
    'Terms of Service for Scholvix Consultancy: independent consultancy notice, written fee quotes, and no-guarantee policy for visas and admissions.',
  alternates: {
    canonical: `${siteConfig.siteUrl}/terms/`,
  },
  openGraph: {
    type: 'website',
    url: `${siteConfig.siteUrl}/terms/`,
    siteName: siteConfig.businessName,
    title: 'Terms of Service | Scholvix Consultancy',
    description:
      'Independent consultancy terms, written fee quotes, and clear scope of service for Scholvix Consultancy.',
  },
};

export default function TermsPage() {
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

            <h1 className="mt-4 max-w-[22ch] text-white">Terms of Service</h1>
            <p className="mt-4 max-w-[64ch] text-[17px] leading-[1.65] text-white/85">
              Clear terms governing how {siteConfig.businessName} provides study-abroad guidance,
              visa file preparation, and visa appointment booking assistance.
            </p>
          </div>
        </section>

        {/* Terms body */}
        <section className="bg-[var(--color-white)] py-12 lg:py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-[70ch] space-y-10">
              <div className="rounded-[12px] border border-[#0B1F3A]/15 bg-[var(--color-mist)]/65 p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheckIcon className="mt-1 h-5 w-5 shrink-0 text-[var(--color-passport-blue)]" />
                  <div>
                    <h2 className="text-[22px] font-bold text-[var(--color-navy)] lg:text-[24px]">
                      1. Independent consultancy
                    </h2>
                    <p className="mt-2.5 text-[16px] leading-[1.65] text-[#0B1F3A]/85">
                      {siteConfig.businessName} is an independent private consultancy. We are{' '}
                      <strong>not affiliated with any embassy, consulate, visa centre, or government</strong>,
                      and we do not represent any university admissions office or government agency.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div
                  aria-hidden="true"
                  className="mb-3 h-0.5 w-10 bg-[var(--color-passport-blue)]"
                />
                <h2 className="text-[24px] font-bold text-[var(--color-navy)] lg:text-[28px]">
                  2. No guarantee of outcomes
                </h2>
                <p className="mt-3 text-[17px] leading-[1.65] text-[#0B1F3A]/80">
                  We prepare files carefully and guide you through every requirement, but{' '}
                  <strong>
                    we do not guarantee university admission, scholarships, visa approvals, or
                    specific appointment dates
                  </strong>
                  . All final decisions and slot releases are made solely by the relevant
                  universities, scholarship bodies, embassies, and visa application centres.
                </p>
              </div>

              <div>
                <h2 className="text-[24px] font-bold text-[var(--color-navy)] lg:text-[28px]">
                  3. Fees quoted in writing
                </h2>
                <p className="mt-3 text-[17px] leading-[1.65] text-[#0B1F3A]/80">
                  Every consultancy fee and scope of service is quoted clearly in writing before
                  you make any payment, and a receipt is issued for every payment. Third-party
                  charges — including embassy visa fees, visa-centre service fees, university
                  application fees, and test fees — are separate and remain the applicant&rsquo;s
                  responsibility.
                </p>
              </div>

              <div>
                <h2 className="text-[24px] font-bold text-[var(--color-navy)] lg:text-[28px]">
                  4. Applicant responsibility and contact
                </h2>
                <p className="mt-3 text-[17px] leading-[1.65] text-[#0B1F3A]/80">
                  Applicants are responsible for providing accurate, genuine documents and truthful
                  personal details. Never share embassy portal passwords, bank card numbers, or
                  CVV codes. For questions regarding these terms, email{' '}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold text-[var(--color-passport-blue)] underline underline-offset-4 hover:text-[var(--color-navy)]"
                  >
                    {siteConfig.email}
                  </a>
                  .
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
                  href="/privacy/"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] px-4 py-2.5 text-[15px] font-semibold text-[var(--color-navy)] underline-offset-4 hover:text-[var(--color-passport-blue)] hover:underline"
                >
                  Read Privacy Policy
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

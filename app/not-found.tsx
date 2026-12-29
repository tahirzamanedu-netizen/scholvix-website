import Link from 'next/link';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function NotFound() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-[var(--color-white)] text-[var(--color-navy)]">
      <Header isSubpage />

      <main className="flex flex-1 items-center bg-[var(--color-mist)] py-14 lg:py-20">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-[680px] rounded-[12px] border border-[#0B1F3A]/14 bg-[var(--color-white)] p-7 shadow-[0_14px_36px_-18px_rgba(11,31,58,0.18)] sm:p-10">
            <span className="inline-block rounded-[6px] border-2 border-[var(--color-stamp-orange)] px-3 py-1 text-xs font-extrabold tracking-[0.12em] text-[var(--color-stamp-orange)]">
              404 · PAGE NOT FOUND
            </span>

            <h1 className="mt-5 text-[34px] font-bold leading-tight text-[var(--color-navy)] lg:text-[44px]">
              We could not find that page.
            </h1>

            <p className="mt-4 max-w-[58ch] text-[17px] leading-[1.65] text-[#0B1F3A]/80">
              The link you followed may have moved or been mistyped. Return to the Scholvix home
              page to explore student visa support, visit visa support, and visa appointment
              booking.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-[var(--color-navy)] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-passport-blue)]"
              >
                &larr; Back to home
              </Link>
              <Link
                href="/#contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border-2 border-[var(--color-passport-blue)] px-6 py-3 text-base font-semibold text-[var(--color-passport-blue)] transition-colors duration-150 hover:bg-[var(--color-passport-blue)] hover:text-white"
              >
                Book a free consultation
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer isSubpage />
    </div>
  );
}

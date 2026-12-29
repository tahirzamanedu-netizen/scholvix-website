import ContactForm from '@/components/ContactForm';
import Header from '@/components/Header';
import {
  ArrowRightIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  ServiceIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from '@/components/Icons';
import { getWhatsAppUrl, siteConfig } from '@/config';
import {
  aboutAdvisor,
  alsoIncludedServices,
  faqs,
  mainServices,
  processSteps,
  siteImages,
  testimonials,
} from '@/data/content';

export default function HomePage() {
  const whatsappUrl = getWhatsAppUrl();
  const currentYear = 2026;

  return (
    <div id="top" className="min-h-screen bg-[var(--color-white)] text-[var(--color-navy)]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-[var(--color-navy)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* 1. Sticky Header */}
      <Header />

      <main id="main-content">
        {/* 2. Hero Section — Tactile Navy passport surface with elevated Boarding Pass */}
        <section className="dark-surface passport-surface overflow-x-clip py-14 text-white lg:py-[88px]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: H1 (34px mobile / 52px desktop), supporting line, 2 buttons, 3-fact trust strip */}
              <div className="lg:col-span-7">
                <h1 className="max-w-[19ch] text-white sm:max-w-[20ch]">
                  Get to the right university and visa appointment without confusion.
                </h1>

                <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.65] text-white/85">
                  Clear guidance for visa appointment booking, student visa support, and visit
                  visa support — helping applicants in Pakistan, UAE, UK, Saudi Arabia, and
                  worldwide.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-[8px] bg-[var(--color-whatsapp-green)] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-whatsapp-green-hover)]"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span>WhatsApp us</span>
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[8px] border-2 border-white/90 px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-white hover:text-[var(--color-navy)]"
                  >
                    <span>Book a free consultation</span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0" />
                  </a>
                </div>

                {/* Trust strip: 3 facts separated by thin vertical lines */}
                <ul
                  aria-label="Service coverage summary"
                  className="mt-8 flex flex-col gap-2 border-t border-white/20 pt-5 text-[14px] font-medium text-white/90 sm:flex-row sm:flex-wrap sm:items-center sm:gap-0"
                >
                  <li className="sm:pr-5">14 study destinations</li>
                  <li className="sm:border-l sm:border-white/30 sm:px-5">
                    13 appointment countries
                  </li>
                  <li className="sm:border-l sm:border-white/30 sm:pl-5">
                    Consulates in Pakistan, UAE, UK and Saudi Arabia
                  </li>
                </ul>
              </div>

              {/* Right (below text on mobile): Pure CSS/SVG Boarding Pass with slight 2-degree tilt */}
              <div className="px-2 py-3 lg:col-span-5">
                <div
                  role="img"
                  aria-label="Boarding pass graphic showing route from Islamabad (ISB) to your university with Profile review, Admission, and Visa appointment checked off and an Approved stamp"
                  className="rotate-2 overflow-hidden rounded-[12px] border border-white/20 bg-[var(--color-white)] text-[var(--color-navy)] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.48)]"
                >
                  {/* Boarding pass header bar */}
                  <div className="flex items-center justify-between gap-3 bg-[var(--color-passport-blue)] px-5 py-3.5 text-white">
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-sm font-semibold tracking-wide">
                        Scholvix Boarding Pass
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      <path
                        d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>

                  {/* Route & Checklist */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#0B1F3A]/55">Origin</p>
                        <p className="font-heading mt-0.5 text-lg font-bold leading-tight text-[var(--color-navy)] sm:text-[21px]">
                          Islamabad (ISB)
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center px-1" aria-hidden="true">
                        <svg
                          viewBox="0 0 44 16"
                          width="38"
                          height="14"
                          fill="none"
                          className="text-[var(--color-stamp-orange)]"
                        >
                          <path
                            d="M2 8h36m-6-5 6 5-6 5"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>

                      <div className="min-w-0 text-right">
                        <p className="text-xs font-semibold text-[#0B1F3A]/55">Destination</p>
                        <p className="font-heading mt-0.5 text-lg font-bold leading-tight text-[var(--color-navy)] sm:text-[21px]">
                          Your university
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 divide-y divide-[#0B1F3A]/10 border-t border-[#0B1F3A]/15 text-[15px]">
                      <li className="flex items-center justify-between gap-3 py-2.5">
                        <span className="font-semibold text-[var(--color-navy)]">
                          Profile review
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-mist)] text-xs font-bold text-[var(--color-passport-blue)]"
                        >
                          ✓
                        </span>
                      </li>
                      <li className="flex items-center justify-between gap-3 py-2.5">
                        <span className="font-semibold text-[var(--color-navy)]">
                          Admission
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-mist)] text-xs font-bold text-[var(--color-passport-blue)]"
                        >
                          ✓
                        </span>
                      </li>
                      <li className="flex items-center justify-between gap-3 py-2.5">
                        <span className="font-semibold text-[var(--color-navy)]">
                          Visa appointment
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-mist)] text-xs font-bold text-[var(--color-passport-blue)]"
                        >
                          ✓
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Dotted tear-off perforation with side ticket notches */}
                  <div className="relative border-t-2 border-dashed border-[#0B1F3A]/20">
                    <span
                      aria-hidden="true"
                      className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-[var(--color-navy)]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-[var(--color-navy)]"
                    />
                  </div>

                  {/* Tear-off stub with barcode + tilted orange APPROVED visa stamp */}
                  <div className="flex items-center justify-between gap-4 bg-[var(--color-mist)]/75 px-5 py-4 sm:px-6">
                    <div>
                      <svg
                        viewBox="0 0 112 28"
                        width="112"
                        height="28"
                        fill="currentColor"
                        aria-hidden="true"
                        className="text-[var(--color-navy)]"
                      >
                        <rect x="0" y="0" width="3" height="28" />
                        <rect x="6" y="0" width="1.5" height="28" />
                        <rect x="11" y="0" width="4" height="28" />
                        <rect x="18" y="0" width="2" height="28" />
                        <rect x="24" y="0" width="1.5" height="28" />
                        <rect x="29" y="0" width="5" height="28" />
                        <rect x="37" y="0" width="2" height="28" />
                        <rect x="43" y="0" width="3" height="28" />
                        <rect x="49" y="0" width="1.5" height="28" />
                        <rect x="54" y="0" width="4" height="28" />
                        <rect x="62" y="0" width="2" height="28" />
                        <rect x="67" y="0" width="1.5" height="28" />
                        <rect x="72" y="0" width="5" height="28" />
                        <rect x="81" y="0" width="2" height="28" />
                        <rect x="86" y="0" width="3.5" height="28" />
                        <rect x="93" y="0" width="1.5" height="28" />
                        <rect x="98" y="0" width="4" height="28" />
                        <rect x="106" y="0" width="2.5" height="28" />
                      </svg>
                      <p className="mt-1.5 text-xs font-semibold tabular-nums text-[#0B1F3A]/65">
                        ISB · PK · SCHOLVIX
                      </p>
                    </div>

                    <svg
                      viewBox="0 0 96 96"
                      width="84"
                      height="84"
                      fill="none"
                      aria-hidden="true"
                      className="shrink-0 -rotate-12 text-[var(--color-stamp-orange)]"
                    >
                      <circle cx="48" cy="48" r="43" stroke="currentColor" strokeWidth="3" />
                      <circle
                        cx="48"
                        cy="48"
                        r="36"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                      />
                      <rect
                        x="10"
                        y="37"
                        width="76"
                        height="22"
                        rx="3"
                        fill="#FFFFFF"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <text
                        x="48"
                        y="52"
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="11.5"
                        fontWeight="800"
                        letterSpacing="1.2"
                        fontFamily="ui-sans-serif, system-ui, sans-serif"
                      >
                        APPROVED
                      </text>
                      <text
                        x="48"
                        y="29"
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="7"
                        fontWeight="700"
                        letterSpacing="1.5"
                        fontFamily="ui-sans-serif, system-ui, sans-serif"
                      >
                        STUDENT VISA
                      </text>
                      <text
                        x="48"
                        y="73"
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="7"
                        fontWeight="700"
                        letterSpacing="1.5"
                        fontFamily="ui-sans-serif, system-ui, sans-serif"
                      >
                        ISLAMABAD
                      </text>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Plain destinations strip directly under the hero */}
        <div className="border-b border-[#0B1F3A]/12 bg-[var(--color-mist)]">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-1 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-[15px] font-semibold text-[var(--color-navy)]">
              USA · UK · Germany · Canada · Australia · Europe
            </p>
            <p className="text-sm font-medium text-[#0B1F3A]/70">
              Applicants welcome worldwide
            </p>
          </div>
        </div>

        {/* 3. Services Section — WHITE — 3 Equal Columns + Cohesive 4-Column "Also included" Bar */}
        <section id="services" className="scroll-mt-20 bg-[var(--color-white)] py-14 lg:py-[88px]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-[65ch]">
              <h2>Services built around your visa and study plan</h2>
              <p className="mt-3 text-[17px] text-[#0B1F3A]/75">
                Three core services with clear country coverage. Contact us for a written quote
                before you begin.
              </p>
            </div>

            {/* Three equal columns on desktop (stacked on mobile) */}
            <div className="mt-10 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">
              {mainServices.map((service) => {
                const isFeatured = Boolean(service.featured);
                return (
                  <article
                    key={service.id}
                    className={`flex flex-col justify-between rounded-[12px] p-6 sm:p-7 ${
                      isFeatured
                        ? 'dark-surface border border-white/10 bg-[var(--color-navy)] text-white shadow-[0_20px_42px_-16px_rgba(11,31,58,0.38)]'
                        : 'border border-[#0B1F3A]/15 bg-[var(--color-white)] text-[var(--color-navy)] shadow-[0_4px_20px_-8px_rgba(11,31,58,0.08)]'
                    }`}
                  >
                    <div>
                      {/* 3:2 service image at the top of its matching card */}
                      <div
                        className={`mb-6 overflow-hidden rounded-[12px] ring-1 ${
                          isFeatured ? 'ring-white/15' : 'ring-[#0B1F3A]/10'
                        }`}
                      >
                        <img
                          src={service.image.src}
                          alt={service.image.alt}
                          width={service.image.width}
                          height={service.image.height}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[3/2] w-full rounded-[12px] object-cover"
                        />
                      </div>

                      {/* Top row: 44px icon square + optional orange "Most requested" tag */}
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] ${
                            isFeatured
                              ? 'bg-[var(--color-passport-blue)] text-white'
                              : 'bg-[var(--color-mist)] text-[var(--color-passport-blue)]'
                          }`}
                        >
                          <ServiceIcon name={service.icon} className="h-5 w-5" />
                        </div>

                        {isFeatured && (
                          <span className="shrink-0 rounded-[8px] bg-[var(--color-stamp-orange)] px-3 py-1.5 text-xs font-bold tracking-wide text-white">
                            Most requested
                          </span>
                        )}
                      </div>

                      <h3
                        className={`mt-5 text-[24px] font-bold leading-snug ${
                          isFeatured ? 'text-white' : 'text-[var(--color-navy)]'
                        }`}
                      >
                        {service.title}
                      </h3>

                      <p
                        className={`mt-2.5 text-[16px] leading-relaxed ${
                          isFeatured ? 'text-white/90' : 'text-[#0B1F3A]/80'
                        }`}
                      >
                        {service.description}
                      </p>

                      {service.additionalNote && (
                        <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                          {service.additionalNote}
                        </p>
                      )}

                      {/* Countries: small outlined tags (12px radius, 14px text), every country shown */}
                      <ul
                        aria-label={`${service.title} countries`}
                        className="mt-5 flex flex-wrap gap-2"
                      >
                        {service.countries.map((country) => (
                          <li
                            key={country}
                            className={`rounded-[12px] border px-3 py-1 text-[14px] font-medium leading-snug ${
                              isFeatured
                                ? 'border-white/25 bg-white/[0.06] text-white'
                                : 'border-[#0B1F3A]/18 bg-[var(--color-mist)]/55 text-[var(--color-navy)]'
                            }`}
                          >
                            {country}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`mt-7 border-t pt-5 ${
                        isFeatured ? 'border-white/15' : 'border-[#0B1F3A]/12'
                      }`}
                    >
                      {isFeatured ? (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--color-whatsapp-green)] px-5 py-3 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-whatsapp-green-hover)]"
                        >
                          <WhatsAppIcon className="h-4 w-4 shrink-0" />
                          <span>WhatsApp about slots</span>
                        </a>
                      ) : (
                        <a
                          href="#contact"
                          className="inline-flex min-h-[48px] w-full items-center justify-between rounded-[8px] border border-[var(--color-passport-blue)]/30 bg-[var(--color-mist)]/45 px-4 py-2.5 text-[15px] font-semibold text-[var(--color-passport-blue)] transition-colors duration-150 hover:border-[var(--color-passport-blue)] hover:bg-[var(--color-passport-blue)] hover:text-white"
                        >
                          <span>{service.pricingLabel}</span>
                          <ArrowRightIcon className="h-4 w-4 shrink-0" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* "Also included": cohesive single-row 4-column bar on desktop */}
            <div className="mt-12 rounded-[12px] border border-[#0B1F3A]/12 bg-[var(--color-mist)]/65 p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-[var(--color-navy)]">Also included</h3>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#0B1F3A]/12">
                {alsoIncludedServices.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`flex flex-col gap-3 ${
                      idx === 0
                        ? 'lg:pr-6'
                        : idx === alsoIncludedServices.length - 1
                          ? 'lg:pl-6'
                          : 'lg:px-6'
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#0B1F3A]/10 bg-[var(--color-white)] text-[var(--color-passport-blue)]">
                      <ServiceIcon name={item.icon} className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="font-heading text-lg font-bold leading-snug text-[var(--color-navy)]">
                        {item.title}
                      </p>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[#0B1F3A]/75">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. How It Works — MIST — 4-Column Horizontal Connected Row on Desktop, Vertical Timeline on Mobile */}
        <section
          id="how-it-works"
          className="scroll-mt-20 border-y border-[#0B1F3A]/10 bg-[var(--color-mist)] py-14 lg:py-[88px]"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-[65ch]">
              <h2>How it works</h2>
              <p className="mt-3 text-[17px] text-[#0B1F3A]/75">
                Four clear steps from your first call to departure — you always know what is
                required next.
              </p>
            </div>

            <div className="relative mt-12">
              {/* Mobile vertical connecting line */}
              <div
                aria-hidden="true"
                className="absolute bottom-5 left-[21px] top-5 w-0.5 bg-[var(--color-navy)]/25 lg:hidden"
              />
              {/* Desktop horizontal connecting line */}
              <div
                aria-hidden="true"
                className="hidden lg:absolute lg:left-6 lg:right-6 lg:top-[22px] lg:block lg:h-0.5 lg:bg-[var(--color-navy)]/20"
              />

              <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-8">
                {processSteps.map((step) => (
                  <li
                    key={step.number}
                    className="relative flex items-start gap-5 lg:block"
                  >
                    <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-navy)] text-sm font-bold tabular-nums text-white ring-4 ring-[var(--color-mist)]">
                      {step.number}
                    </div>

                    <div className="min-w-0 pt-1 lg:mt-6 lg:pt-0">
                      <h3 className="text-xl font-bold text-[var(--color-navy)]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[16px] leading-[1.6] text-[#0B1F3A]/75">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Full-width Destinations Banner between How it works and FAQ */}
        <section
          aria-label="Supported destinations"
          className="bg-[var(--color-white)] pb-2 pt-14 lg:pb-4 lg:pt-[88px]"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <figure className="rounded-[12px] border border-[#0B1F3A]/12 bg-[var(--color-mist)]/45 p-2 sm:p-3">
              <img
                src={siteImages.destinations.src}
                alt={siteImages.destinations.alt}
                width={siteImages.destinations.width}
                height={siteImages.destinations.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-[12px] object-cover"
              />
              <figcaption className="flex flex-col gap-1 px-2 pb-1 pt-3 text-[15px] sm:flex-row sm:items-center sm:justify-between">
                <span className="font-semibold text-[var(--color-navy)]">
                  {siteImages.destinations.caption}
                </span>
                <span className="text-sm text-[#0B1F3A]/65">
                  Europe · North America · Oceania
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 5. Results / Verified Testimonials (Hidden until real stories are added in data/content.ts) */}
        {testimonials.length > 0 && (
          <section
            id="results"
            className="scroll-mt-20 border-b border-[#0B1F3A]/10 bg-[var(--color-white)] py-14 lg:py-[88px]"
          >
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
              <div className="max-w-[65ch]">
                <h2>Student feedback</h2>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {testimonials.map((item) => (
                  <figure
                    key={item.id}
                    className="flex flex-col justify-between rounded-[12px] border border-[#0B1F3A]/15 bg-[var(--color-mist)] p-6"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[var(--color-passport-blue)]">
                        {item.serviceUsed}
                      </p>
                      <blockquote className="mt-3 text-[16px] leading-relaxed text-[var(--color-navy)]">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    </div>

                    <figcaption className="mt-5 border-t border-[#0B1F3A]/15 pt-4">
                      <p className="text-sm font-bold text-[var(--color-navy)]">
                        {item.studentName}
                      </p>
                      <p className="mt-0.5 text-xs text-[#0B1F3A]/70">
                        {item.programAndDestination}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 6. FAQ Section — WHITE — 2 Columns on Desktop (Left 1/3 Heading + Navy Card, Right 2/3 Questions) */}
        <section id="faq" className="scroll-mt-20 bg-[var(--color-white)] py-14 lg:py-[88px]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left 1/3 */}
              <div className="lg:col-span-4">
                <h2>Frequently asked questions</h2>
                <p className="mt-3 text-[17px] text-[#0B1F3A]/75">
                  Straight answers about visa appointments, pricing, and how we support applicants.
                </p>

                <div className="dark-surface mt-7 rounded-[12px] bg-[var(--color-navy)] p-6 text-white shadow-[0_16px_32px_-12px_rgba(11,31,58,0.28)] sm:p-7">
                  <h3 className="text-xl font-bold text-white">Still have a question?</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/80">
                    Message our advisor on WhatsApp for a quick answer about your destination or
                    consulate.
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--color-whatsapp-green)] px-5 py-3 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-whatsapp-green-hover)]"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span>WhatsApp us</span>
                  </a>
                </div>
              </div>

              {/* Right 2/3 */}
              <div className="divide-y divide-[#0B1F3A]/15 border-y border-[#0B1F3A]/15 lg:col-span-8">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-[18px] font-bold leading-snug text-[var(--color-navy)] transition-colors duration-150 hover:text-[var(--color-passport-blue)]">
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0B1F3A]/15 bg-[var(--color-mist)]/70 text-xl font-semibold leading-none text-[var(--color-passport-blue)] group-open:border-[var(--color-navy)] group-open:bg-[var(--color-navy)] group-open:text-white"
                      >
                        <span className="group-open:hidden">+</span>
                        <span className="hidden group-open:inline">−</span>
                      </span>
                    </summary>
                    <div className="max-w-[68ch] pb-6 pr-10 text-[16px] leading-[1.65] text-[#0B1F3A]/80">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. About Strip (between FAQ and Contact) — MIST */}
        <section
          id="about"
          className="scroll-mt-20 border-y border-[#0B1F3A]/10 bg-[var(--color-mist)] py-14 lg:py-[88px]"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="rounded-[12px] border border-[#0B1F3A]/12 bg-[var(--color-white)] p-6 shadow-[0_6px_26px_-12px_rgba(11,31,58,0.10)] sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-[200px_1fr] lg:grid-cols-[220px_1fr] lg:gap-12">
                <div className="h-[180px] w-[180px] shrink-0 overflow-hidden rounded-[12px] ring-1 ring-[#0B1F3A]/12 sm:h-[200px] sm:w-[200px] lg:h-[220px] lg:w-[220px]">
                  <img
                    src={aboutAdvisor.photoPath}
                    alt={aboutAdvisor.photoAlt}
                    width={aboutAdvisor.photoWidth}
                    height={aboutAdvisor.photoHeight}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-[12px] object-cover"
                  />
                </div>

                <div className="max-w-[66ch]">
                  <h2>{aboutAdvisor.heading}</h2>
                  <p className="mt-4 text-[17px] leading-[1.65] text-[#0B1F3A]/80">
                    {aboutAdvisor.lineOne}
                  </p>
                  <p className="mt-3 text-[17px] leading-[1.65] text-[#0B1F3A]/80">
                    {aboutAdvisor.lineTwo}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Contact Section — WHITE — Equal-Height Form (Left) + Navy Panel (Right) */}
        <section id="contact" className="scroll-mt-20 bg-[var(--color-white)] py-14 lg:py-[88px]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-[65ch]">
              <h2>Start with a free consultation</h2>
              <p className="mt-3 text-[17px] text-[#0B1F3A]/75">
                Send your details using the form or message us directly on WhatsApp for the
                fastest reply.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* Left column: Form */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>

              {/* Right column: Matching-height Navy contact details panel */}
              <aside className="dark-surface flex h-full flex-col justify-between rounded-[12px] bg-[var(--color-navy)] p-6 text-white shadow-[0_20px_42px_-16px_rgba(11,31,58,0.34)] sm:p-8 lg:col-span-5">
                <div>
                  <div className="mb-6 overflow-hidden rounded-[12px] ring-1 ring-white/15">
                    <img
                      src={siteImages.consultation.src}
                      alt={siteImages.consultation.alt}
                      width={siteImages.consultation.width}
                      height={siteImages.consultation.height}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[3/2] w-full rounded-[12px] object-cover"
                    />
                  </div>

                  <h3 className="text-2xl font-bold text-white">Direct contact</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/80">
                    Prefer a quick message? Reach our advisor directly on WhatsApp during office
                    hours.
                  </p>

                  <div className="mt-5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[8px] bg-[var(--color-whatsapp-green)] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-whatsapp-green-hover)]"
                    >
                      <WhatsAppIcon className="h-5 w-5 shrink-0" />
                      <span>WhatsApp us</span>
                    </a>
                  </div>

                  <dl className="mt-6 divide-y divide-white/15 border-y border-white/15 text-[15px]">
                    <div className="flex items-start gap-3.5 py-3.5">
                      <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-white/90" />
                      <div className="min-w-0">
                        <dt className="text-xs font-medium text-white/65">WhatsApp &amp; Phone</dt>
                        <dd className="mt-0.5 font-semibold text-white">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline-offset-4 hover:underline"
                          >
                            {siteConfig.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 py-3.5">
                      <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-white/90" />
                      <div className="min-w-0">
                        <dt className="text-xs font-medium text-white/65">Email</dt>
                        <dd className="mt-0.5 font-semibold text-white">
                          <a
                            href={`mailto:${siteConfig.email}`}
                            className="break-all underline-offset-4 hover:underline"
                          >
                            {siteConfig.email}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 py-3.5">
                      <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-white/90" />
                      <div className="min-w-0">
                        <dt className="text-xs font-medium text-white/65">City</dt>
                        <dd className="mt-0.5 font-semibold text-white">
                          {siteConfig.city}
                          {siteConfig.addressLine !== siteConfig.city && (
                            <span className="block font-normal text-white/80">
                              {siteConfig.addressLine}
                            </span>
                          )}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 py-3.5">
                      <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-white/90" />
                      <div className="min-w-0">
                        <dt className="text-xs font-medium text-white/65">Consultation hours</dt>
                        <dd className="mt-0.5 text-white/90">{siteConfig.officeHours}</dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 flex items-start gap-3 text-xs leading-relaxed text-white/75">
                  <ShieldCheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-white/90" />
                  <p>
                    We never request embassy portal passwords, bank card numbers, or CVV codes.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      {/* 9. Footer — Navy */}
      <footer className="dark-surface bg-[var(--color-navy)] text-white">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
          <div className="flex flex-col gap-6 border-b border-white/15 pb-8 sm:flex-row sm:items-center sm:justify-between">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-white"
            >
              <svg
                viewBox="0 0 32 32"
                width="28"
                height="28"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="32" height="32" rx="7" fill="#1F4E8C" />
                <path
                  d="M20.6 11.7c0-2.4-2-3.8-5-3.8-3 0-5.1 1.6-5.1 4.1 0 2.2 1.4 3.4 4.4 4.1l2 .4c1.7.3 2.3.9 2.3 1.9 0 1.2-1.2 2-3 2-1.9 0-3.2-.8-3.5-2.3H9.8c.4 3 2.7 4.8 6.4 4.8 3.6 0 6-1.8 6-4.7 0-2.3-1.4-3.7-4.5-4.3l-2-.4c-1.6-.3-2.3-.8-2.3-1.8 0-1 .9-1.8 2.3-1.8 1.5 0 2.5.7 2.7 1.8h2.2Z"
                  fill="#FFFFFF"
                />
              </svg>
              <span className="font-heading text-2xl font-bold tracking-tight">
                {siteConfig.brandName}
              </span>
            </a>

            <nav aria-label="Footer links" className="flex flex-wrap items-center gap-6 text-[15px]">
              <a
                href="#services"
                className="text-white/90 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
              >
                Services
              </a>
              <a
                href="#privacy"
                className="text-white/90 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
              >
                Privacy
              </a>
              <a
                href="#terms"
                className="text-white/90 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
              >
                Terms
              </a>
            </nav>

            <p className="text-sm text-white/75">
              &copy; {currentYear} {siteConfig.businessName}
            </p>
          </div>

          <p className="mt-6 max-w-[68ch] text-sm leading-relaxed text-white/90">
            Scholvix is an independent consultancy and is not affiliated with any embassy or
            government.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 text-xs leading-relaxed text-white/70 md:grid-cols-2">
            <div id="privacy" className="scroll-mt-24">
              <p className="font-semibold text-white">Privacy</p>
              <p className="mt-1 max-w-[62ch]">
                Information you share via the form or WhatsApp is used only to respond to your
                consultation request. We never sell student data or request card numbers, CVV
                codes, or embassy passwords.
              </p>
            </div>

            <div id="terms" className="scroll-mt-24">
              <p className="font-semibold text-white">Terms</p>
              <p className="mt-1 max-w-[62ch]">
                {siteConfig.businessName} provides independent advising and visa scheduling
                guidance. We do not guarantee admissions, scholarships, visas, or appointment
                dates.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* 10. Floating WhatsApp Button — Round 56px icon-only on all screens, 16px offset */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${siteConfig.businessName} on WhatsApp`}
        className="fixed bottom-4 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-whatsapp-green)] text-white shadow-[0_10px_25px_-5px_rgba(11,31,58,0.45)] ring-2 ring-white transition-colors duration-150 hover:bg-[var(--color-whatsapp-green-hover)]"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
      </a>
    </div>
  );
}

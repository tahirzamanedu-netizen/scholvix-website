'use client';

import { useState } from 'react';
import { getWhatsAppUrl, siteConfig } from '@/config';
import {
  consultancyPackages,
  degreeLevelOptions,
  destinationEstimates,
  type ConsultancyPackageId,
  type DegreeLevelId,
  type DestinationId,
} from '@/data/content';
import { ArrowRightIcon, CheckCircleIcon, WhatsAppIcon } from '@/components/Icons';

export default function CostCalculator() {
  const [destinationId, setDestinationId] = useState<DestinationId>('usa');
  const [degreeId, setDegreeId] = useState<DegreeLevelId>('masters');
  const [packageId, setPackageId] = useState<ConsultancyPackageId>('full-package');

  const selectedDestination =
    destinationEstimates.find((item) => item.id === destinationId) ??
    destinationEstimates[0];
  const selectedDegree =
    degreeLevelOptions.find((item) => item.id === degreeId) ??
    degreeLevelOptions[0];
  const selectedPackage =
    consultancyPackages.find((item) => item.id === packageId) ??
    consultancyPackages[0];

  const estimate = selectedDestination.estimatesByDegree[degreeId];
  const isVisitTrack = degreeId === 'visit';

  const handleDegreeChange = (nextDegree: DegreeLevelId) => {
    setDegreeId(nextDegree);
    if (nextDegree === 'visit') {
      setPackageId('visa-only');
    }
  };

  const whatsappQuoteUrl = getWhatsAppUrl(
    [
      `Assalam-o-Alaikum ${siteConfig.businessName},`,
      'I used the cost estimator and would like a clear quote for:',
      `Destination: ${selectedDestination.label}`,
      `Degree / Track: ${selectedDegree.label}`,
      `Package: ${selectedPackage.name}`,
    ].join('\n')
  );

  return (
    <div className="rounded-[12px] border-2 border-[var(--color-navy)] bg-[var(--color-mist)] p-5 sm:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left column: compact interactive controls */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Destination selector */}
          <fieldset>
            <legend className="text-sm font-bold text-[var(--color-navy)]">
              1. Destination
            </legend>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {destinationEstimates.map((dest) => {
                const active = dest.id === destinationId;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => setDestinationId(dest.id)}
                    aria-pressed={active}
                    className={`min-h-[48px] rounded-[8px] border px-3.5 py-2 text-left text-[15px] font-semibold transition-colors duration-150 ${
                      active
                        ? 'border-[var(--color-navy)] bg-[var(--color-navy)] text-white'
                        : 'border-[#0B1F3A]/25 bg-[var(--color-white)] text-[var(--color-navy)] hover:border-[var(--color-passport-blue)] hover:text-[var(--color-passport-blue)]'
                    }`}
                  >
                    <span className="block truncate">{dest.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Degree / track selector */}
          <fieldset className="border-t border-[#0B1F3A]/15 pt-5">
            <legend className="text-sm font-bold text-[var(--color-navy)]">
              2. Degree level or visa track
            </legend>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {degreeLevelOptions.map((level) => {
                const active = level.id === degreeId;
                return (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => handleDegreeChange(level.id)}
                    aria-pressed={active}
                    className={`min-h-[48px] rounded-[8px] border px-4 py-2 text-left text-[15px] font-semibold transition-colors duration-150 ${
                      active
                        ? 'border-[var(--color-navy)] bg-[var(--color-navy)] text-white'
                        : 'border-[#0B1F3A]/25 bg-[var(--color-white)] text-[var(--color-navy)] hover:border-[var(--color-passport-blue)] hover:text-[var(--color-passport-blue)]'
                    }`}
                  >
                    {level.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 3. Consultancy package selector */}
          <fieldset className="border-t border-[#0B1F3A]/15 pt-5">
            <legend className="text-sm font-bold text-[var(--color-navy)]">
              3. Consultancy package
            </legend>
            <div className="mt-2.5 space-y-2">
              {consultancyPackages.map((pkg) => {
                const active = pkg.id === packageId;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setPackageId(pkg.id)}
                    aria-pressed={active}
                    className={`flex min-h-[52px] w-full flex-col items-start justify-center rounded-[8px] border px-4 py-3 text-left transition-colors duration-150 ${
                      active
                        ? 'border-[var(--color-navy)] bg-[var(--color-white)] text-[var(--color-navy)] ring-1 ring-[var(--color-navy)]'
                        : 'border-[#0B1F3A]/20 bg-[var(--color-white)]/75 text-[var(--color-navy)] hover:border-[var(--color-passport-blue)] hover:bg-[var(--color-white)]'
                    }`}
                  >
                    <span className="flex w-full items-center justify-between gap-3 text-[15px] font-bold">
                      <span>{pkg.name}</span>
                      <span className="shrink-0 text-xs font-semibold text-[var(--color-passport-blue)]">
                        {active ? 'Selected' : 'Select'}
                      </span>
                    </span>
                    <span className="mt-0.5 text-sm leading-snug text-[#0B1F3A]/75">
                      {pkg.summary}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Right column: compact estimate readout inside the same panel */}
        <div className="flex flex-col justify-between border-t border-[#0B1F3A]/20 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div>
            <p className="text-sm font-semibold text-[var(--color-passport-blue)]">
              {selectedDestination.label} · {selectedDegree.label}
            </p>
            <h3 className="mt-1 text-2xl font-bold text-[var(--color-navy)]">
              Cost overview (Estimate)
            </h3>

            <dl className="mt-5 divide-y divide-[#0B1F3A]/15 border-y border-[#0B1F3A]/15">
              <div className="py-3.5">
                <dt className="flex items-center justify-between gap-2 text-xs font-semibold text-[#0B1F3A]/70">
                  <span>Annual tuition</span>
                  <span>{isVisitTrack ? 'Not applicable' : 'Estimate'}</span>
                </dt>
                <dd className="mt-1 text-lg font-bold tabular-nums text-[var(--color-navy)]">
                  {estimate.tuitionRange}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="flex items-center justify-between gap-2 text-xs font-semibold text-[#0B1F3A]/70">
                  <span>Living expenses</span>
                  <span>Estimate</span>
                </dt>
                <dd className="mt-1 text-base font-semibold tabular-nums text-[var(--color-navy)]">
                  {estimate.livingRange}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="flex items-center justify-between gap-2 text-xs font-semibold text-[#0B1F3A]/70">
                  <span>Embassy / visa fee</span>
                  <span>Not confirmed</span>
                </dt>
                <dd className="mt-1 text-sm text-[#0B1F3A]/85">
                  Not confirmed — check the embassy or visa centre website before payment.
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="flex items-center justify-between gap-2 text-xs font-semibold text-[#0B1F3A]/70">
                  <span>Consultancy package</span>
                  <span>{selectedPackage.feeEstimate ? 'Estimate' : 'Not confirmed'}</span>
                </dt>
                <dd className="mt-1 text-base font-bold text-[var(--color-navy)]">
                  {selectedPackage.name}
                </dd>
                <dd className="mt-0.5 text-sm text-[#0B1F3A]/80">
                  {selectedPackage.feeEstimate ?? 'Not confirmed — Contact us for pricing'}
                </dd>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#0B1F3A]/85">
                  {selectedPackage.includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircleIcon className="mt-1 h-4 w-4 shrink-0 text-[var(--color-passport-blue)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </dl>

            <p className="mt-4 text-sm leading-relaxed text-[#0B1F3A]/80">
              {estimate.note}
            </p>

            <div className="mt-3 text-xs text-[#0B1F3A]/75">
              <span>Source: </span>
              <a
                href={selectedDestination.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--color-passport-blue)] underline underline-offset-4 hover:text-[var(--color-navy)]"
              >
                {selectedDestination.sourceName}
              </a>
              <span className="block pt-0.5">
                Last verified: {selectedDestination.lastVerified}
              </span>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <a
              href={whatsappQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--color-whatsapp-green)] px-5 py-3 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-whatsapp-green-hover)]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Get exact quote on WhatsApp</span>
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-[8px] border-2 border-[var(--color-passport-blue)] bg-[var(--color-white)] px-4 py-2 text-[15px] font-semibold text-[var(--color-passport-blue)] transition-colors duration-150 hover:bg-[var(--color-passport-blue)] hover:text-white"
            >
              <span>Book a free consultation</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </a>

            <p className="text-xs leading-relaxed text-[#0B1F3A]/70">
              Figures shown are broad planning estimates only, not guaranteed fees, scholarships,
              or visa outcomes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

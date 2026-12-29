import { SocialIcon, type SocialPlatform } from '@/components/Icons';
import { siteConfig } from '@/config';

const socialEntries: { platform: SocialPlatform; label: string }[] = [
  { platform: 'facebook', label: 'Facebook' },
  { platform: 'instagram', label: 'Instagram' },
  { platform: 'tiktok', label: 'TikTok' },
  { platform: 'youtube', label: 'YouTube' },
];

export default function Footer({ isSubpage = false }: { isSubpage?: boolean }) {
  const currentYear = 2026;
  const activeSocialLinks = socialEntries
    .map((entry) => ({
      ...entry,
      url: siteConfig.socialLinks[entry.platform].trim(),
    }))
    .filter((entry) => entry.url.length > 0);

  return (
    <footer className="dark-surface passport-surface border-t border-white/10 text-white">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-6 border-b border-white/15 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <a href={isSubpage ? '/' : '#top'} className="inline-flex items-center gap-2.5 text-white">
            <svg
              viewBox="0 0 32 32"
              width="30"
              height="30"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="32" height="32" rx="7" fill="#1F4E8C" />
              <rect
                x="4"
                y="4"
                width="24"
                height="24"
                rx="4"
                stroke="#FFFFFF"
                strokeOpacity="0.24"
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

          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-6 text-[15px]">
            <a
              href={isSubpage ? '/#services' : '#services'}
              className="text-white/90 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
            >
              Services
            </a>
            <a
              href="/privacy/"
              className="text-white/90 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
            >
              Privacy
            </a>
            <a
              href="/terms/"
              className="text-white/90 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline"
            >
              Terms
            </a>
          </nav>

          <p className="text-sm text-white/75">
            &copy; {currentYear} {siteConfig.businessName}
          </p>
        </div>

        {/* Social links row — automatically hidden when all URLs in config.ts are empty */}
        {activeSocialLinks.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {activeSocialLinks.map((item) => (
              <a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.businessName} on ${item.label}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/15 bg-white/[0.06] text-white/90 transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.14] hover:text-white"
              >
                <SocialIcon platform={item.platform} className="h-5 w-5" />
              </a>
            ))}
          </div>
        )}

        <p className="mt-6 max-w-[70ch] rounded-[8px] border border-white/15 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-white/90">
          Scholvix is an independent consultancy and is not affiliated with any embassy or
          government.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 text-xs leading-relaxed text-white/70 md:grid-cols-2">
          <div>
            <p className="font-semibold text-white">
              <a href="/privacy/" className="underline-offset-4 hover:underline">
                Privacy Policy
              </a>
            </p>
            <p className="mt-1 max-w-[62ch]">
              Information you share via the form or WhatsApp is used only to respond to your
              consultation request. We never sell student data or request card numbers, CVV codes,
              or embassy passwords.
            </p>
          </div>

          <div>
            <p className="font-semibold text-white">
              <a href="/terms/" className="underline-offset-4 hover:underline">
                Terms of Service
              </a>
            </p>
            <p className="mt-1 max-w-[62ch]">
              {siteConfig.businessName} provides independent advising and visa scheduling guidance.
              We do not guarantee admissions, scholarships, visas, or appointment dates.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

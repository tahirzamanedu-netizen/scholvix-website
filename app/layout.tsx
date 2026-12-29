import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { siteConfig } from '@/config';
import { alsoIncludedServices, mainServices, siteImages } from '@/data/content';
import './globals.css';

const fraunces = localFont({
  src: './fonts/fraunces-latin.woff2',
  weight: '600 700',
  style: 'normal',
  display: 'swap',
  variable: '--font-fraunces',
  preload: true,
});

const plusJakartaSans = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  variable: '--font-jakarta',
  preload: true,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B1F3A',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteConfig.seoTitle,
  description: siteConfig.seoDescription,
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.siteUrl,
    siteName: siteConfig.businessName,
    title: siteConfig.seoTitle,
    description: siteConfig.seoDescription,
    images: [
      {
        url: siteImages.ogImage.src,
        width: siteImages.ogImage.width,
        height: siteImages.ogImage.height,
        alt: siteImages.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.seoTitle,
    description: siteConfig.seoDescription,
    images: [siteImages.ogImage.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: siteConfig.businessName,
  url: siteConfig.siteUrl,
  description: siteConfig.seoDescription,
  email: siteConfig.email,
  telephone: `+${siteConfig.whatsappNumber}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: siteConfig.city,
    addressCountry: siteConfig.countryCode,
  },
  areaServed: [
    'Pakistan',
    'United Arab Emirates',
    'United Kingdom',
    'Saudi Arabia',
  ],
  openingHours: 'Mo-Sa 10:00-19:00',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Student Visa Support, Visit Visa Support & Visa Appointment Booking',
    itemListElement: [
      ...mainServices.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
        },
      })),
      ...alsoIncludedServices.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
        },
      })),
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakartaSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

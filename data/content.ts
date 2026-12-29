/**
 * Single editable content file for Scholvix Consultancy.
 * Edit country lists, main services, secondary services, cost estimator data,
 * process steps, verified testimonials, FAQs, and form options here.
 */

export type ServiceIconKey =
  | 'calendar'
  | 'graduation'
  | 'award'
  | 'document'
  | 'clipboard'
  | 'chat';

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface MainServiceItem {
  id: 'visa-appointment-booking' | 'student-visa-support' | 'visit-visa-support';
  title: string;
  description: string;
  additionalNote?: string;
  countries: readonly string[];
  pricingLabel: string;
  icon: ServiceIconKey;
  image: ImageAsset;
  featured?: boolean;
}

export interface SecondaryServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  studentName: string;
  programAndDestination: string;
  serviceUsed: string;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type DestinationId = 'usa' | 'uk' | 'canada' | 'germany' | 'australia';
export type DegreeLevelId = 'bachelors' | 'masters' | 'phd' | 'visit';
export type ConsultancyPackageId = 'visa-only' | 'admissions-writing' | 'full-package';

export interface TuitionEstimateRange {
  /** Broad indicative annual tuition range (always shown as an Estimate) */
  tuitionRange: string;
  /** Indicative annual living cost range */
  livingRange: string;
  /** Notes clarifying scholarship/public/private variance */
  note: string;
}

export interface DestinationEstimateConfig {
  id: DestinationId;
  label: string;
  shortLabel: string;
  sourceName: string;
  sourceUrl: string;
  lastVerified: string;
  estimatesByDegree: Record<DegreeLevelId, TuitionEstimateRange>;
}

export interface ConsultancyPackageConfig {
  id: ConsultancyPackageId;
  name: string;
  summary: string;
  /** Leave as null until published rates are set; displays "Not confirmed — Contact us for pricing" */
  feeEstimate: string | null;
  includedItems: string[];
}

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const;

/* -------------------------------------------------------------------------- */
/* Country Lists (Edit here — automatically updates Services & Contact Form)  */
/* -------------------------------------------------------------------------- */

export const studentVisaCountries = [
  'Austria',
  'USA',
  'Belgium',
  'Denmark',
  'Finland',
  'France',
  'Germany',
  'Hungary',
  'Italy',
  'Lithuania',
  'Spain',
  'Sweden',
  'Switzerland',
  'Norway',
] as const;

export const visitVisaCountries = [
  'Schengen countries',
  'USA',
  'Australia',
  'Canada',
  'New Zealand',
  'and more',
] as const;

export const visaAppointmentCountries = [
  'USA',
  'Italy',
  'France',
  'Greece',
  'Spain',
  'Portugal',
  'Lithuania',
  'Hungary',
  'Denmark',
  'Estonia',
  'Bulgaria',
  'Belgium',
  'Austria',
] as const;

/** Consulate/city options shown when the visitor selects "Visa appointment" in the Contact Form */
export const consulateLocationOptions = [
  'Pakistan',
  'UAE',
  'UK',
  'Saudi Arabia',
  'Other',
] as const;

/** Service options for the Contact Form dropdown */
export const contactServiceOptions = [
  'Student visa',
  'Visit visa',
  'Visa appointment',
  'Other',
] as const;

/**
 * Deduplicated country dropdown options generated automatically from all three country lists above.
 */
export const countryOptions: string[] = Array.from(
  new Set([
    ...studentVisaCountries,
    ...visitVisaCountries.filter((c) => c.toLowerCase() !== 'and more'),
    ...visaAppointmentCountries,
  ])
).sort((a, b) => a.localeCompare(b));

/* -------------------------------------------------------------------------- */
/* Main Services & Secondary "Also included" List                             */
/* -------------------------------------------------------------------------- */

export const siteImages = {
  consultation: {
    src: '/images/consultation.webp',
    alt: 'One-to-one visa and study-abroad consultation at a bright wooden desk with laptop and notebook',
    width: 720,
    height: 480,
  },
  destinations: {
    src: '/images/destinations.webp',
    alt: 'Panoramic view of European historic towns, North American city skyline, and alpine lake destinations',
    width: 1200,
    height: 514,
    caption: 'Study and travel destinations we support',
  },
  ogImage: {
    src: '/images/og-image.webp',
    alt: 'Scholvix Consultancy global study-abroad and visa route map on deep navy background',
    width: 1200,
    height: 630,
  },
} as const;

export const mainServices: MainServiceItem[] = [
  {
    id: 'student-visa-support',
    title: 'Student visa support',
    description:
      'Admission guidance, documents and visa file preparation for your study destination.',
    countries: studentVisaCountries,
    pricingLabel: 'Contact us for pricing',
    icon: 'graduation',
    image: {
      src: '/images/student-visa.webp',
      alt: 'International student walking with a backpack toward a historic university campus',
      width: 720,
      height: 480,
    },
  },
  {
    id: 'visit-visa-support',
    title: 'Visit visa support',
    description: 'Visit and tourist visa file preparation and guidance.',
    countries: visitVisaCountries,
    pricingLabel: 'Contact us for pricing',
    icon: 'clipboard',
    image: {
      src: '/images/visit-visa.webp',
      alt: 'Traveller holding a passport and boarding pass by a suitcase overlooking an airport runway and aircraft',
      width: 720,
      height: 480,
    },
  },
  {
    id: 'visa-appointment-booking',
    title: 'Visa appointment booking',
    description:
      'We help you find and book appointment dates at embassies and visa centres.',
    additionalNote:
      'Applicants from anywhere in the world are welcome. We book at consulates in Pakistan, UAE, UK, Saudi Arabia and other countries.',
    countries: visaAppointmentCountries,
    pricingLabel: 'Contact us for pricing',
    icon: 'calendar',
    image: {
      src: '/images/appointment.webp',
      alt: 'Desk view of a laptop showing an appointment calendar grid beside a passport and navy document folder',
      width: 720,
      height: 480,
    },
    featured: true,
  },
];

export interface TrustPoint {
  id: string;
  text: string;
  icon: 'quote' | 'receipt' | 'shield' | 'languages';
}

export const trustSection = {
  heading: 'Why clients trust Scholvix',
  items: [
    {
      id: 'written-quote',
      text: 'Written quote before you pay',
      icon: 'quote',
    },
    {
      id: 'payment-receipt',
      text: 'Receipt for every payment',
      icon: 'receipt',
    },
    {
      id: 'privacy-safety',
      text: 'We never ask for your embassy portal password or card details',
      icon: 'shield',
    },
    {
      id: 'multilingual-support',
      text: 'English, Urdu and Pashto support',
      icon: 'languages',
    },
  ] as readonly TrustPoint[],
} as const;

export const aboutAdvisor = {
  heading: 'Personal, transparent guidance from start to finish',
  lineOne:
    'At Scholvix Consultancy, you speak directly with an advisor who reviews your documents, explains each requirement in plain English, and keeps every checklist organized.',
  lineTwo:
    'Based in Islamabad, Pakistan, we work online with students and visitors booking appointments or preparing applications worldwide.',
  /** Replace /public/images/advisor.webp or change this path to update the About image */
  photoPath: '/images/advisor.webp',
  photoAlt: 'Consultation workspace with study-abroad documents and folders',
  photoWidth: 220,
  photoHeight: 220,
  photoSource: '/public/images/advisor.webp',
} as const;

export const alsoIncludedServices: SecondaryServiceItem[] = [
  {
    id: 'scholarship-support',
    title: 'Scholarship support',
    description:
      'Identifying eligible merit and need-based scholarships and organizing stronger supporting files.',
    icon: 'award',
  },
  {
    id: 'writing-support',
    title: 'SOP / LOR / essay / resume writing',
    description:
      'Clear, honest editing and structuring of statements of purpose, recommendation letters, essays, and CVs.',
    icon: 'document',
  },
  {
    id: 'profile-evaluation',
    title: 'Profile evaluation',
    description:
      'A candid review of your grades, test scores, budget, and timeline before you pay application fees.',
    icon: 'clipboard',
  },
  {
    id: 'one-to-one-consultation',
    title: 'One-to-one consultation',
    description:
      'Direct guidance with an advisor to answer questions and map out your next practical steps.',
    icon: 'chat',
  },
];

/* -------------------------------------------------------------------------- */
/* Cost Estimation Calculator Data                                            */
/* -------------------------------------------------------------------------- */

export const degreeLevelOptions: { id: DegreeLevelId; label: string }[] = [
  { id: 'bachelors', label: "Bachelor's" },
  { id: 'masters', label: "Master's" },
  { id: 'phd', label: 'PhD / Research' },
  { id: 'visit', label: 'Visit Visa (B1/B2)' },
];

/**
 * Broad indicative cost estimates by destination and degree level.
 * Every displayed figure is strictly labelled "Estimate" and linked to a public study portal.
 */
export const destinationEstimates: DestinationEstimateConfig[] = [
  {
    id: 'usa',
    label: 'United States (USA)',
    shortLabel: 'USA',
    sourceName: 'EducationUSA',
    sourceUrl: 'https://educationusa.state.gov',
    lastVerified: '2026-12-29',
    estimatesByDegree: {
      bachelors: {
        tuitionRange: 'USD 20,000 – 45,000 / year',
        livingRange: 'USD 12,000 – 20,000 / year',
        note: 'Public state universities and merit scholarships can reduce out-of-pocket tuition substantially.',
      },
      masters: {
        tuitionRange: 'USD 22,000 – 50,000 / year',
        livingRange: 'USD 12,000 – 22,000 / year',
        note: 'Graduate assistantships or departmental funding vary widely by university and field.',
      },
      phd: {
        tuitionRange: 'USD 0 – 40,000 / year',
        livingRange: 'USD 14,000 – 22,000 / year',
        note: 'Many U.S. PhD offers include tuition waivers or stipends, though funding is never guaranteed.',
      },
      visit: {
        tuitionRange: 'Not applicable (non-degree visit)',
        livingRange: 'Varies by stay length and city',
        note: 'US B1/B2 visa fees and appointment wait times must be verified directly on the consulate website.',
      },
    },
  },
  {
    id: 'uk',
    label: 'United Kingdom (UK)',
    shortLabel: 'UK',
    sourceName: 'Study UK (British Council)',
    sourceUrl: 'https://study-uk.britishcouncil.org',
    lastVerified: '2026-12-29',
    estimatesByDegree: {
      bachelors: {
        tuitionRange: 'GBP 14,000 – 28,000 / year',
        livingRange: 'GBP 10,000 – 16,000 / year',
        note: 'London living costs are higher than cities outside London; lab and medical courses cost more.',
      },
      masters: {
        tuitionRange: 'GBP 15,000 – 32,000 / year',
        livingRange: 'GBP 10,000 – 16,000 / year',
        note: 'Most taught UK master’s degrees run for 12 months, lowering total multi-year living costs.',
      },
      phd: {
        tuitionRange: 'GBP 16,000 – 28,000 / year',
        livingRange: 'GBP 10,000 – 16,000 / year',
        note: 'Competitive studentships and partial scholarships may offset tuition for eligible applicants.',
      },
      visit: {
        tuitionRange: 'Not applicable (non-degree visit)',
        livingRange: 'Varies by stay length and city',
        note: 'Standard Visitor visa fees and processing timelines must be verified directly on GOV.UK.',
      },
    },
  },
  {
    id: 'canada',
    label: 'Canada',
    shortLabel: 'Canada',
    sourceName: 'EduCanada',
    sourceUrl: 'https://www.educanada.ca',
    lastVerified: '2026-12-29',
    estimatesByDegree: {
      bachelors: {
        tuitionRange: 'CAD 22,000 – 45,000 / year',
        livingRange: 'CAD 15,000 – 22,000 / year',
        note: 'Provincial proof-of-funds requirements and institutional tuition vary across provinces.',
      },
      masters: {
        tuitionRange: 'CAD 18,000 – 38,000 / year',
        livingRange: 'CAD 15,000 – 22,000 / year',
        note: 'Research-based master’s programs often have lower tuition than professional course-based tracks.',
      },
      phd: {
        tuitionRange: 'CAD 7,000 – 22,000 / year',
        livingRange: 'CAD 15,000 – 22,000 / year',
        note: 'Some Canadian universities charge domestic-rate tuition or offer fellowships to PhD candidates.',
      },
      visit: {
        tuitionRange: 'Not applicable (non-degree visit)',
        livingRange: 'Varies by stay length and city',
        note: 'Visitor visa and biometrics fees must be verified on IRCC’s website before applying.',
      },
    },
  },
  {
    id: 'germany',
    label: 'Germany',
    shortLabel: 'Germany',
    sourceName: 'Study in Germany (DAAD)',
    sourceUrl: 'https://www.study-in-germany.de',
    lastVerified: '2026-12-29',
    estimatesByDegree: {
      bachelors: {
        tuitionRange: 'EUR 0 – 3,000 / year',
        livingRange: 'EUR 11,500 – 13,500 / year',
        note: 'Most German public universities charge semester contributions rather than tuition; some states charge non-EU fees.',
      },
      masters: {
        tuitionRange: 'EUR 0 – 3,000 / year',
        livingRange: 'EUR 11,500 – 13,500 / year',
        note: 'Blocked account thresholds for student visas are updated periodically; verify current requirements before applying.',
      },
      phd: {
        tuitionRange: 'EUR 0 – 1,000 / year',
        livingRange: 'EUR 11,500 – 14,000 / year',
        note: 'Many doctoral candidates hold paid research contracts or DAAD scholarships; semester fees still apply.',
      },
      visit: {
        tuitionRange: 'Not applicable (non-degree visit)',
        livingRange: 'Varies by stay length and city',
        note: 'Schengen visit visa fees and appointment rules must be verified on the German Mission website.',
      },
    },
  },
  {
    id: 'australia',
    label: 'Australia',
    shortLabel: 'Australia',
    sourceName: 'Study Australia',
    sourceUrl: 'https://www.studyaustralia.gov.au',
    lastVerified: '2026-12-29',
    estimatesByDegree: {
      bachelors: {
        tuitionRange: 'AUD 26,000 – 45,000 / year',
        livingRange: 'AUD 24,000 – 30,000 / year',
        note: 'Tuition depends on university group and course; confirm current financial capacity thresholds directly.',
      },
      masters: {
        tuitionRange: 'AUD 28,000 – 48,000 / year',
        livingRange: 'AUD 24,000 – 30,000 / year',
        note: 'Partial merit scholarships may be available at select universities based on academic profile.',
      },
      phd: {
        tuitionRange: 'AUD 0 – 42,000 / year',
        livingRange: 'AUD 24,000 – 30,000 / year',
        note: 'Research Training Program (RTP) and university scholarships can cover tuition for competitive profiles.',
      },
      visit: {
        tuitionRange: 'Not applicable (non-degree visit)',
        livingRange: 'Varies by stay length and city',
        note: 'Visitor visa (Subclass 600) fees must be verified on the Australian Home Affairs website.',
      },
    },
  },
];

/**
 * Consultancy packages shown in the cost estimator.
 * Leave `feeEstimate` as `null` to display "Not confirmed — Contact us for pricing".
 */
export const consultancyPackages: ConsultancyPackageConfig[] = [
  {
    id: 'visa-only',
    name: 'Visa appointment booking',
    summary: 'For applicants who need help finding and booking embassy or visa centre appointment dates.',
    feeEstimate: null,
    includedItems: [
      'Appointment availability guidance across supported consulates',
      'Booking workflow & checklist review',
      'Pre-appointment document organization',
    ],
  },
  {
    id: 'admissions-writing',
    name: 'Student visa & admissions support',
    summary: 'Admission guidance, scholarship search, SOP/LOR/CV editing, and student visa file preparation.',
    feeEstimate: null,
    includedItems: [
      'Profile evaluation & university shortlisting',
      'SOP, LOR, essay & resume editing',
      'Student visa document checklist & file review',
    ],
  },
  {
    id: 'full-package',
    name: 'Complete admissions + appointment support',
    summary: 'End-to-end support from profile review and applications through visa file and appointment booking.',
    feeEstimate: null,
    includedItems: [
      'Profile review, shortlisting & scholarship guidance',
      'SOP, LOR, essay & academic resume support',
      'Visa file preparation & appointment booking assistance',
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Process Steps, Testimonials (Hidden While Empty), and FAQs                 */
/* -------------------------------------------------------------------------- */

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Free consultation',
    description:
      'Message us on WhatsApp or submit the form to discuss your destination, visa category, or study goals.',
  },
  {
    number: '02',
    title: 'Profile review',
    description:
      'We evaluate your background, documents, and timeline to map out realistic university or visa steps.',
  },
  {
    number: '03',
    title: 'Application and documents',
    description:
      'We help prepare your admission files, SOP/CV, checklists, and visa forms carefully with zero guesswork.',
  },
  {
    number: '04',
    title: 'Visa and departure',
    description:
      'We assist with finding and booking embassy or visa centre appointments and practical pre-departure readiness.',
  },
];

/**
 * Verified student testimonials.
 * Keep this array empty to hide the Results section until you add real, verified student stories.
 *
 * Example item shape:
 * {
 *   id: 'student-1',
 *   studentName: 'Real Student Name',
 *   programAndDestination: 'MS Computer Science · Germany',
 *   serviceUsed: 'Student visa support',
 *   quote: 'Verified student quote here.',
 * }
 */
export const testimonials: TestimonialItem[] = [];

export const faqs: FaqItem[] = [
  {
    question: 'Do you guarantee university admission, scholarships, visas, or appointment dates?',
    answer:
      'No. Final decisions on admissions, scholarships, visas, and appointment availability rest solely with the respective universities, scholarship bodies, embassies, and visa centres. Our role is to prepare accurate files and guide you clearly at every step.',
  },
  {
    question: 'How does your visa appointment booking service work?',
    answer:
      'We review your visa category and target consulate, help you prepare required booking details and checklists, and assist in finding and securing available appointment slots at embassies and visa centres in Pakistan, UAE, UK, Saudi Arabia, and other countries. We never ask for bank card numbers or CVV codes.',
  },
  {
    question: 'How much do your services cost?',
    answer:
      'Service fees depend on the country, visa type, and scope of support you need. Contact us on WhatsApp or through the consultation form for a clear written quote before you commit to anything.',
  },
  {
    question: 'Which countries do you support?',
    answer:
      'We provide student visa support across 14 destinations (including Austria, USA, Germany, Italy, France, Sweden, Norway, and more), visit visa support for Schengen countries, USA, Australia, Canada, New Zealand and more, and visa appointment booking across 13 destinations.',
  },
  {
    question: 'What should I have ready for the free consultation?',
    answer:
      'Simply know your target destination, whether you need student visa support, visit visa support, or visa appointment booking, and your preferred consulate location. Having your latest degree details or travel timeline ready helps, though nothing formal is required for the first call.',
  },
  {
    question: 'Can I work with Scholvix if I live outside Pakistan?',
    answer:
      'Yes. Applicants from anywhere in the world are welcome. Consultations, document reviews, and appointment booking support at consulates in Pakistan, UAE, UK, Saudi Arabia, and other countries are all handled smoothly online.',
  },
];

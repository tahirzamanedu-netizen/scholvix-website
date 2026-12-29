/**
 * Central site configuration for Scholvix Consultancy.
 * Update your business details, WhatsApp number, email, address,
 * and Web3Forms access key here without touching any components.
 */

export const siteConfig = {
  /** Short wordmark displayed in the header */
  brandName: 'Scholvix',
  /** Full legal / business name used in SEO, schema, and footer */
  businessName: 'Scholvix Consultancy',
  /** Canonical website URL (no trailing slash) */
  siteUrl: 'https://scholvix.com',
  /** SEO Title (30–60 chars recommended) */
  seoTitle: 'Scholvix Consultancy | Study Abroad & Visa Help Pakistan',
  /** SEO Meta Description (120–160 chars recommended) */
  seoDescription:
    'Independent consultancy offering student visa support, visit visa support, and visa appointment booking for applicants worldwide. Contact Scholvix today.',

  /**
   * WhatsApp number in international format WITHOUT "+" or spaces
   */
  whatsappNumber: '923139251052',
  /** Human-readable phone display shown in the contact section */
  phoneDisplay: '0313 9251052',
  /** Default message pre-filled when a visitor clicks a WhatsApp button */
  whatsappDefaultMessage:
    'Assalam-o-Alaikum Scholvix Consultancy, I would like a free consultation regarding study abroad / visa services.',

  /** Contact email address */
  email: 'info@scholvix.com',

  /** Office city & address details */
  city: 'Islamabad, Pakistan',
  addressLine: 'Islamabad, Pakistan',
  countryCode: 'PK',
  officeHours: 'Monday – Saturday, 10:00 AM – 7:00 PM PKT',

  /**
   * Web3Forms endpoint and public client-side form access key.
   */
  web3formsEndpoint: 'https://api.web3forms.com/submit',
  web3formsAccessKey: '714f5ff5-8c14-4665-b5d7-ffb21b124c83',
} as const;

/** Builds a clean WhatsApp click-to-chat URL using siteConfig */
export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

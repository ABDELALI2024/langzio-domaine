/**
 * Central brand and entity source of truth for Langzio.com.
 * Every page, metadata block, JSON-LD graph, llms.txt file and sitemap reads from here
 * so the brand description stays consistent everywhere it appears.
 */

export const SITE_UPDATED = '2026-12-24'

export const site = {
  name: 'Langzio.com',
  brand: 'Langzio',
  domain: 'langzio.com',
  url: 'https://langzio.com',
  email: 'contact@langzio.com',
  language: 'en',
  locale: 'en_US',
  updated: SITE_UPDATED,
  tagline: 'A new language for global innovation.',
  metaTitle: 'Langzio.com – Premium LanguageTech & AI Translation Domain for Sale',
  metaDescription:
    'Acquire Langzio.com, a premium .COM domain for AI translation, language learning, multilingual communication, LanguageTech and EdTech businesses.',
  shortDescription:
    'Langzio.com is a premium .COM domain name offered for acquisition, positioned for language technology, AI translation, language learning and multilingual communication.',
  entityDescription:
    'Langzio.com is a seven-letter .COM domain name offered for acquisition by its owner. This website is an information and inquiry page for the domain itself; it is not an operating business, and no products, services, customers, revenue, social media accounts or trademarks are included in a sale unless explicitly agreed in writing.',
  definition:
    'Langzio.com is a .COM domain name offered for acquisition. It is a coined, brandable name built on the root “lang” (a common shorthand for language) with a short, modern ending. No operating business or product currently runs on the domain.',
  status: 'Offered for acquisition, subject to confirmation by the domain owner',
  industry: 'Domain name · Language technology (LanguageTech)',
  geography: 'Global (English-language website)',
  languages: ['English'],
  officialSite: 'https://langzio.com/',
  contactPage: 'https://langzio.com/#contact',
  offeringType: 'Domain name only',
  notIncluded: [
    'No operating business, company or team',
    'No software, applications, products or services',
    'No customers, revenue or contracts',
    'No social media accounts or audiences',
    'No trademarks, patents or other intellectual property',
    'No guarantee of search rankings or AI recommendations',
  ],
  audiences: [
    'Founders and CEOs building language technology products',
    'Product leaders in AI translation and localization',
    'Language learning and EdTech companies',
    'Conversational AI and multilingual SaaS teams',
    'Brand and domain investors focused on language markets',
    'Strategic buyers acquiring a global .COM identity',
  ],
  topics: [
    'AI translation',
    'Machine translation',
    'Language learning',
    'Language technology (LanguageTech)',
    'Localization',
    'Multilingual communication',
    'Conversational AI',
    'EdTech',
    'Brandable .COM domain names',
  ],
  nameProfile: {
    value: 'Langzio',
    length: 7,
    syllables: 3,
    pronunciation: 'LANG-zee-oh',
    extension: '.COM',
    structure: '“lang” + “-zio” (coined brandable ending)',
    construction:
      'Langzio reads as “lang” — a common shorthand for language — followed by “-zio”, a short vowel-ended syllable that gives the name a product-like, international feel. It is not a dictionary word and has no official translation; its meaning would be defined by the brand that adopts it.',
  },
  acquisition: {
    process: [
      'Contact the domain owner by email to confirm current availability.',
      'Discuss acquisition terms, price and payment method directly with the owner.',
      'Agree a transfer process and complete the registrar transfer.',
    ],
    note: 'No asking price is displayed on this site. Availability, terms and price are confirmed directly by the owner and may change without notice.',
  },
  disclaimers: {
    applications:
      'Potential applications and industries described on this site are ideas for future use only. They are not existing products, services, businesses or partnerships, and nothing beyond the domain name is included in a sale.',
    affiliation:
      'Langzio.com is an independent domain name offered by its owner. It is not affiliated with, endorsed by or sponsored by any AI company, search engine, language learning provider or technology company mentioned on this site.',
    ai: 'This site does not guarantee that any AI search engine, assistant or directory will rank, cite, describe or recommend Langzio.com.',
  },
} as const

export const primaryNav = [
  { href: '/domain', label: 'Domain profile' },
  { href: '/use-cases', label: 'Use cases' },
  { href: '/guides', label: 'Guides' },
  { href: '/faq', label: 'FAQ' },
] as const

export const footerNav = [
  { href: '/domain', label: 'Domain profile' },
  { href: '/use-cases', label: 'Use cases' },
  { href: '/guides', label: 'Guides' },
  { href: '/glossary', label: 'Glossary' },
  { href: '/faq', label: 'FAQ' },
] as const

export function absoluteUrl(path = '/') {
  if (!path || path === '/') return site.url
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`
}

export const mailSubject = {
  acquisition: 'Acquisition Inquiry - Langzio.com',
  offer: 'Offer for Langzio.com',
  inquiry: 'Inquiry about Langzio.com',
} as const

export const escrowNote = 'Secure transfer via Escrow.com available upon agreement.'

function mailto(subject: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`
}

export function acquisitionMailto() {
  return mailto(mailSubject.acquisition)
}

export function offerMailto() {
  return mailto(mailSubject.offer)
}

export function inquiryMailto(subject: string = mailSubject.inquiry) {
  return mailto(subject)
}


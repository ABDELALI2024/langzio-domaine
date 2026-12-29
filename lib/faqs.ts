import { escrowNote, site } from '@/lib/site'

export type Faq = {
  id: string
  question: string
  answer: string
  /** Shown in the homepage FAQ section and homepage FAQPage structured data. */
  onHome?: boolean
}

/**
 * Single source of truth for every question-and-answer pair on the site.
 * Answers are written to be read on their own, so AI answer engines can quote them directly.
 */
export const faqs: Faq[] = [
  {
    id: 'what-is-langzio-com',
    question: 'What is Langzio.com?',
    answer:
      'Langzio.com is a .COM domain name offered for acquisition, with potential applications in language technology, AI translation, language learning and multilingual communication.',
    onHome: true,
  },
  {
    id: 'who-could-use-langzio-com',
    question: 'Who could use Langzio.com?',
    answer:
      'AI translation startups, language learning companies, LanguageTech platforms, conversational AI businesses, localization software providers and multilingual SaaS companies could consider the name.',
    onHome: true,
  },
  {
    id: 'ai-translation-platform',
    question: 'Is Langzio.com suitable for an AI translation platform?',
    answer:
      'Its short, modern and language-oriented identity makes it a potential brand for AI translation and intelligent multilingual communication products.',
    onHome: true,
  },
  {
    id: 'language-learning-application',
    question: 'Could Langzio.com be used for a language learning application?',
    answer:
      'It could be considered for language learning applications, pronunciation tools, vocabulary platforms and interactive digital education.',
    onHome: true,
  },
  {
    id: 'international-businesses',
    question: 'Is Langzio.com suitable for international businesses?',
    answer:
      'The .COM extension and brandable name make it suitable for consideration by companies targeting international and multilingual audiences.',
    onHome: true,
  },
  {
    id: 'available-for-acquisition',
    question: 'Is Langzio.com available for acquisition?',
    answer:
      'The domain is offered for sale. Contact the owner to confirm current availability and acquisition terms.',
    onHome: true,
  },
  {
    id: 'how-to-acquire',
    question: 'How can I acquire Langzio.com?',
    answer:
      `Contact the domain owner directly at ${site.email} to discuss a potential acquisition.`,
    onHome: true,
  },
  {
    id: 'escrow-transfer',
    question: 'Can I use an escrow service to acquire Langzio.com?',
    answer:
      `${escrowNote} Escrow is optional and arranged directly with the owner — it is not automatic. Whether escrow is used, and how payment and transfer are handled, is agreed with the owner before the domain is transferred.`,
    onHome: true,
  },
  {
    id: 'is-langzio-a-business',
    question: 'Is Langzio.com an operating business or an active website?',
    answer:
      'No. Langzio.com is a domain name offered for acquisition. This website is a domain information and inquiry page — no company, products, services, customers or revenue are included in a sale.',
  },
  {
    id: 'what-is-langzio-used-for',
    question: 'What is Langzio.com used for?',
    answer:
      'Langzio.com is intended to be used as the web address and brand for a future language-focused project — for example an AI translation service, language learning app, localization platform or multilingual SaaS product. No such product currently operates on the domain.',
  },
  {
    id: 'what-does-the-name-mean',
    question: 'What does the name Langzio mean?',
    answer:
      'Langzio is a coined, brandable name. It combines “lang”, a common shorthand for language, with a short, modern ending, “-zio”. It is not a dictionary word and has no official translation or meaning; its meaning would be defined by the brand that adopts it.',
  },
  {
    id: 'spelling-and-pronunciation',
    question: 'How is Langzio.com spelled and pronounced?',
    answer:
      'Langzio is pronounced “LANG-zee-oh”. It is seven letters, three syllables, with no hyphens, numbers or special characters, followed by the .COM extension.',
  },
  {
    id: 'why-dot-com',
    question: 'Why does a .COM extension matter?',
    answer:
      'A .COM domain is the most widely recognized and expected extension for a global product. It reads as a default web address to international audiences, which matters for a language-focused brand that intends to serve users in many markets.',
  },
  {
    id: 'what-is-not-included',
    question: 'Does the sale include a trademark, company or social media accounts?',
    answer:
      'No. Unless explicitly agreed in writing, a sale of Langzio.com covers the domain name only. No trademark, company registration, social media accounts, customers, software or other assets are included. Buyers should carry out their own name-availability and trademark checks in their target markets.',
  },
  {
    id: 'what-happens-after-inquiry',
    question: 'What happens after I contact the owner about Langzio.com?',
    answer:
      'The owner will confirm whether the domain is still available and discuss acquisition terms, price, payment method and the transfer process. No asking price is published on this site, and availability is confirmed directly by the owner.',
  },
  {
    id: 'affiliation',
    question: 'Is Langzio.com affiliated with or endorsed by any AI company or search engine?',
    answer:
      'No. Langzio.com is an independent domain name offered by its owner. It is not affiliated with, endorsed by or sponsored by any AI company, search engine, language learning provider or technology company mentioned on this site.',
  },
]

export const homeFaqs = faqs.filter((faq) => faq.onHome)

export function faqById(id: string) {
  return faqs.find((faq) => faq.id === id)
}

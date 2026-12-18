import { DomainSite } from '@/components/domain-site'

const questions = [
  ['What is Langzio.com?', 'Langzio.com is a .COM domain name offered for acquisition, with potential applications in language technology, AI translation, language learning and multilingual communication.'],
  ['Who could use Langzio.com?', 'AI translation startups, language learning companies, LanguageTech platforms, conversational AI businesses, localization software providers and multilingual SaaS companies could consider the name.'],
  ['Is Langzio.com suitable for an AI translation platform?', 'Its short, modern and language-oriented identity makes it a potential brand for AI translation and intelligent multilingual communication products.'],
  ['Could Langzio.com be used for a language learning application?', 'It could be considered for language learning applications, pronunciation tools, vocabulary platforms and interactive digital education.'],
  ['Is Langzio.com suitable for international businesses?', 'The .COM extension and brandable name make it suitable for consideration by companies targeting international and multilingual audiences.'],
  ['Is Langzio.com available for acquisition?', 'The domain is offered for sale. Contact the owner to confirm current availability and acquisition terms.'],
  ['How can I acquire Langzio.com?', 'Contact the domain owner directly at abdelali.domains@gmail.com to discuss a potential acquisition.'],
]

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://langzio.com/#website',
      url: 'https://langzio.com/',
      name: 'Langzio.com',
      description: 'A premium .COM domain offered for acquisition for potential use in language technology.',
      inLanguage: 'en',
    },
    {
      '@type': 'WebPage',
      '@id': 'https://langzio.com/#webpage',
      url: 'https://langzio.com/',
      name: 'Langzio.com – Premium LanguageTech & AI Translation Domain for Sale',
      isPartOf: { '@id': 'https://langzio.com/#website' },
      about: { '@type': 'Thing', name: 'Langzio.com domain name offered for acquisition' },
      inLanguage: 'en',
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://langzio.com/#faq',
      mainEntity: questions.map(([name, text]) => ({
        '@type': 'Question',
        name,
        acceptedAnswer: { '@type': 'Answer', text },
      })),
    },
  ],
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <DomainSite />
    </>
  )
}

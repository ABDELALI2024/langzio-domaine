export type UseCaseIcon =
  | 'languages'
  | 'book'
  | 'panel'
  | 'chat'
  | 'network'
  | 'sparkles'

export type UseCase = {
  id: string
  icon: UseCaseIcon
  title: string
  /** Short card description used on the homepage and hub cards. */
  summary: string
  /** What a product in this category could be. */
  possibilities: string[]
  /** Why the name fits this category, stated honestly. */
  nameFit: string
  /** Practical considerations for a team building this kind of product. */
  consideration: string
}

/**
 * Potential applications for the Langzio.com domain name.
 * These are ideas for future use only — no such products or services exist or are included in a sale.
 */
export const useCases: UseCase[] = [
  {
    id: 'ai-translation',
    icon: 'languages',
    title: 'AI translation',
    summary: 'AI-powered translation, intelligent translators and multilingual content solutions.',
    possibilities: [
      'A document translation tool for teams working across languages',
      'A translation assistant embedded in browsers, messaging or productivity software',
      'An API service that other products use for multilingual content',
    ],
    nameFit:
      'The visible root “lang” signals language immediately, while the invented ending keeps the name from sounding like a generic translation utility.',
    consideration:
      'Translation buyers compare output quality closely, so the brand needs to leave room for trust signals such as sample work and clear privacy terms.',
  },
  {
    id: 'language-learning',
    icon: 'book',
    title: 'Language learning',
    summary: 'Digital courses, vocabulary apps, pronunciation tools and interactive learning.',
    possibilities: [
      'A vocabulary and spaced-repetition app for multiple languages',
      'A pronunciation coach using speech recognition and feedback',
      'A conversational practice product for learners preparing for travel or work',
    ],
    nameFit:
      'The name is short and friendly enough for an app icon, and it does not name a single language, so it can grow to cover many learner markets.',
    consideration:
      'Learner-facing brands benefit from a consistent name across app stores, the web address and social handles.',
  },
  {
    id: 'languagetech-saas',
    icon: 'panel',
    title: 'LanguageTech SaaS',
    summary: 'Cloud platforms and multilingual software services built to scale.',
    possibilities: [
      'A subscription platform for managing multilingual content operations',
      'A workflow tool for localization and translation teams',
      'A dashboard for monitoring language quality across products and markets',
    ],
    nameFit:
      'A brandable .COM name reads as a software company rather than a feature, which suits a platform sold to other businesses.',
    consideration:
      'B2B buyers look for a stable, credible identity, so a clean domain and consistent naming across product and documentation matter.',
  },
  {
    id: 'conversational-ai',
    icon: 'chat',
    title: 'Conversational AI',
    summary: 'Language-practice applications, AI assistants and intelligent communication.',
    possibilities: [
      'A voice or chat practice partner for language learners',
      'A multilingual customer support assistant',
      'A speaking partner for professionals working in a second language',
    ],
    nameFit:
      'The name’s soft, vowel-ended sound fits a conversational product and is easy to say aloud, which matters for voice interfaces.',
    consideration:
      'Products that talk with users should test how the name is pronounced by speech systems and spoken by users in different languages.',
  },
  {
    id: 'localization',
    icon: 'network',
    title: 'Localization technology',
    summary: 'Website localization, multilingual content and global digital experiences.',
    possibilities: [
      'A platform that helps marketing teams localize web content',
      'A service combining software with human review for regulated content',
      'A tool for managing glossaries and terminology across a company',
    ],
    nameFit:
      'A language-rooted name communicates multilingual scope while remaining neutral about the specific method, whether software, services or both.',
    consideration:
      'Localization buyers value consistency and accuracy; the brand should support detailed, technical documentation.',
  },
  {
    id: 'edtech',
    icon: 'sparkles',
    title: 'EdTech & education',
    summary: 'Online language education and personalized digital learning platforms.',
    possibilities: [
      'A language course marketplace for independent teachers',
      'A classroom tool for schools teaching second languages',
      'A personalized study plan platform for adult learners',
    ],
    nameFit:
      'The name feels approachable for education audiences and can span both consumer learning and institutional tools.',
    consideration:
      'Education products are often evaluated by institutions, so clear naming and a predictable web address help with procurement checks.',
  },
]

export function getUseCase(id: string) {
  return useCases.find((item) => item.id === id)
}

export type GlossaryTerm = {
  id: string
  term: string
  definition: string
  related?: string
}

/**
 * Plain-language definitions for the language technology and domain-name
 * vocabulary used across this site. Written as self-contained answers.
 */
export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'ai-translation',
    term: 'AI translation',
    definition:
      'AI translation is the use of artificial intelligence systems — typically large language models or neural translation models — to convert text, speech or documents from one language into another. Unlike older rule-based tools, AI translation can account for context, tone and terminology.',
  },
  {
    id: 'machine-translation',
    term: 'Machine translation (MT)',
    definition:
      'Machine translation is the automated conversion of text from one language to another by software. It is a broad term that covers rule-based, statistical and neural approaches, and is the core technology behind most translation tools.',
  },
  {
    id: 'neural-machine-translation',
    term: 'Neural machine translation (NMT)',
    definition:
      'Neural machine translation is a machine translation approach that uses artificial neural networks — usually an encoder-decoder model — to translate whole sentences at once. It generally produces more fluent output than older phrase-based statistical systems.',
  },
  {
    id: 'large-language-model',
    term: 'Large language model (LLM)',
    definition:
      'A large language model is a machine learning model trained on very large amounts of text to predict and generate language. LLMs power chatbots, writing assistants, and many modern translation and language learning products.',
  },
  {
    id: 'natural-language-processing',
    term: 'Natural language processing (NLP)',
    definition:
      'Natural language processing is the field of computing concerned with enabling machines to understand, interpret and generate human language. It includes tasks such as translation, summarization, speech recognition and sentiment analysis.',
  },
  {
    id: 'localization',
    term: 'Localization (l10n)',
    definition:
      'Localization is the process of adapting a product, website or content to a specific market or locale. Beyond translation, it covers currency, date formats, imagery, tone, legal requirements and cultural conventions.',
  },
  {
    id: 'internationalization',
    term: 'Internationalization (i18n)',
    definition:
      'Internationalization is the engineering work that prepares a product to be localized without redesign — for example separating text from code, supporting right-to-left layouts, and handling multiple date, number and currency formats.',
  },
  {
    id: 'translation-management-system',
    term: 'Translation management system (TMS)',
    definition:
      'A translation management system is software that helps teams organize translation projects: managing translators, glossaries, translation memory, workflows and delivery across languages.',
  },
  {
    id: 'computer-assisted-translation',
    term: 'Computer-assisted translation (CAT)',
    definition:
      'Computer-assisted translation refers to tools that support human translators, such as translation memory, terminology databases and quality checks. It is distinct from machine translation, which generates translations automatically.',
  },
  {
    id: 'speech-recognition',
    term: 'Speech recognition (ASR)',
    definition:
      'Speech recognition, or automatic speech recognition, is the technology that converts spoken language into text. It is used in transcription tools, voice assistants, pronunciation feedback and live captioning.',
  },
  {
    id: 'text-to-speech',
    term: 'Text-to-speech (TTS)',
    definition:
      'Text-to-speech is the technology that converts written text into spoken audio. Modern TTS systems produce natural-sounding voices and are used for accessibility, pronunciation practice and voice assistants.',
  },
  {
    id: 'transliteration',
    term: 'Transliteration',
    definition:
      'Transliteration is the process of converting text from one writing system into another while preserving how it sounds — for example writing a name in Latin letters. It is different from translation, which carries meaning into another language.',
  },
  {
    id: 'conversational-ai',
    term: 'Conversational AI',
    definition:
      'Conversational AI refers to systems that let people interact with software through natural language, such as chat assistants and voice bots. In language learning, conversational AI is used for practice, feedback and simulation.',
  },
  {
    id: 'multilingual',
    term: 'Multilingual',
    definition:
      'Multilingual means using or supporting more than one language. A multilingual website, product or person operates across two or more languages; the term does not specify a particular number.',
  },
  {
    id: 'language-technology',
    term: 'Language technology (LanguageTech)',
    definition:
      'Language technology is the industry and set of tools that apply computing to human language. It includes translation software, speech tools, language learning applications, localization platforms and conversational assistants.',
  },
  {
    id: 'brandable-domain',
    term: 'Brandable domain name',
    definition:
      'A brandable domain name is a short, memorable name that does not literally describe a product or service. Because it is distinctive rather than generic, it is generally easier to trademark and to extend across new products.',
  },
  {
    id: 'gTLD',
    term: 'Generic top-level domain (gTLD)',
    definition:
      'A generic top-level domain is the part of a domain name after the final dot that identifies a general category — for example .com, .net, .org, .app or .tech. The .com gTLD is the most widely recognized and used.',
  },
  {
    id: 'ccTLD',
    term: 'Country-code top-level domain (ccTLD)',
    definition:
      'A country-code top-level domain is a two-letter extension assigned to a country or territory, such as .de, .fr, .jp or .uk. Businesses often use ccTLDs to signal a local presence in a specific market.',
  },
  {
    id: 'authorization-code',
    term: 'Authorization code (EPP code)',
    definition:
      'An authorization code, sometimes called an EPP code, is a short string provided by the domain’s current registrar that authorizes a transfer of the domain to a new registrar. The domain must be unlocked before the transfer begins.',
  },
  {
    id: 'domain-escrow',
    term: 'Domain escrow',
    definition:
      'Domain escrow is a service in which a neutral third party holds the buyer’s payment while the domain is transferred, then releases the funds to the seller once the transfer is confirmed.',
  },
]

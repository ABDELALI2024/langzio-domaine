import { SITE_UPDATED } from '@/lib/site'
import type { Guide } from './types'

/**
 * Supporting guides for the Langzio.com topic cluster.
 * Text supports simple inline links in the form [label](/path).
 */
export const guides: Guide[] = [
  {
    slug: 'domain-name-for-an-ai-translation-startup',
    title: 'How to choose a domain name for an AI translation startup',
    metaTitle: 'How to Choose a Domain Name for an AI Translation Startup',
    description:
      'A practical framework for choosing a domain name for an AI translation or LanguageTech startup: naming patterns, pronunciation tests, trademark checks and common mistakes.',
    category: 'Naming guide',
    updated: SITE_UPDATED,
    intro: [
      'A domain name is one of the first pieces of brand infrastructure a translation or language AI company puts into the world. It appears in pitch decks, app stores, invoices, conference badges and, increasingly, in AI-generated answers that describe a company before anyone visits its website.',
      'This guide sets out a practical way to evaluate candidate names for an AI translation product, the trade-offs between different naming styles, and the checks worth running before committing to a purchase.',
    ],
    takeaways: [
      'Short, phonetically simple names survive the “heard once, spelled correctly” test.',
      'A .COM address remains the most familiar default for products sold across borders.',
      'Brandable, invented names leave room to expand beyond a single feature.',
      'Run spelling, pronunciation, multilingual and trademark checks before buying.',
    ],
    sections: [
      {
        id: 'what-the-name-needs-to-do',
        heading: 'What the name needs to do',
        blocks: [
          {
            type: 'p',
            text: 'An AI translation product serves people across language boundaries. The name has to work when it is written, when it is spoken on a call, and when it is typed into a browser by someone who heard it only once. That makes clarity of sound and spelling unusually important in this category.',
          },
          {
            type: 'ul',
            items: [
              'Distinctive: it should not disappear among generic “translate” and “AI” names.',
              'Easy to say and spell: a short word with a regular phonetic reading.',
              'Global by default: no hard-to-type characters, no hyphens, no numbers.',
              'Extensible: it should still fit if the roadmap grows from translation into tutoring, localization or speech.',
              'Available on a trusted extension: a matching .COM is the strongest default for international products.',
            ],
          },
        ],
      },
      {
        id: 'naming-patterns',
        heading: 'Common naming patterns for language AI companies',
        blocks: [
          {
            type: 'p',
            text: 'Most names in language technology fall into a few families. Each has a different balance of clarity, distinctiveness and legal strength.',
          },
          { type: 'h3', text: 'Invented and brandable names' },
          {
            type: 'p',
            text: 'These are coined words, often built by combining a language-related root such as “lang”, “lingua” or “glot” with a short, vowel-ended syllable. They are memorable, tend to have available .COM domains, and are flexible enough to cover several products later. The trade-off is that the name carries no built-in meaning, so the brand has to teach it.',
          },
          { type: 'h3', text: 'Compound names' },
          {
            type: 'p',
            text: 'Two familiar words joined together are quick to understand. They can also be longer, harder to spell from hearing, and more likely to be already registered by another company or taken on the .COM extension.',
          },
          { type: 'h3', text: 'Descriptive names' },
          {
            type: 'p',
            text: 'Names that describe the function — combinations of “translate”, “language” or “AI” — are instantly clear but generic. They are difficult to protect as trademarks, easy to confuse with competitors, and often force a longer domain or a secondary extension.',
          },
          { type: 'h3', text: 'Founder or place names' },
          {
            type: 'p',
            text: 'Personal and geographic names can feel trustworthy, especially in services. They narrow the brand to a person or region, however, and are awkward if the company later changes ownership or expands beyond its original home market.',
          },
        ],
      },
      {
        id: 'how-to-evaluate-candidates',
        heading: 'How to evaluate candidate domains',
        blocks: [
          {
            type: 'p',
            text: 'Score every shortlisted name against the same checklist so the decision is based on evidence rather than familiarity.',
          },
          {
            type: 'ol',
            items: [
              'Radio test: say the name once to someone who has not seen it and ask them to type it. Mistakes reveal spelling risk.',
              'Length and syllables: fewer letters and syllables are easier to remember and faster to type on mobile.',
              'Multilingual check: ask native speakers of your target markets whether the name is easy to pronounce and free of unintended meanings.',
              'Category fit: does the name suggest language or communication without locking the company into one narrow feature?',
              'Visual potential: a good name suggests a wordmark and an icon, which matters for app stores and avatars.',
              'Legal screening: search registered trademarks and company names in your target markets, and consult an intellectual property attorney before launch.',
              'Extension and availability: check the .COM first, then note which other extensions are taken.',
            ],
          },
        ],
      },
      {
        id: 'common-mistakes',
        heading: 'Common mistakes to avoid',
        blocks: [
          {
            type: 'ul',
            items: [
              'Choosing a name that is long, hyphenated or contains numbers, which creates friction every time it is shared.',
              'Stuffing keywords into the domain: “best-ai-translation-tool” describes a page, not a brand.',
              'Naming the company after a single feature that the product may outgrow.',
              'Skipping a trademark search because the domain is available — availability of a domain does not grant the right to use a name.',
              'Buying from a seller whose control of the domain has not been verified. See the guide on [domain-name due diligence](/guides/domain-name-due-diligence-before-buying).',
            ],
          },
        ],
      },
      {
        id: 'how-langzio-fits',
        heading: 'How Langzio.com measures against this checklist',
        blocks: [
          {
            type: 'p',
            text: 'Langzio.com is one example of the invented, language-root naming style described above. It uses the recognizable root “lang”, is seven letters long, ends in a vowel, and sits on the .COM extension. It is offered for acquisition by its owner and should be assessed like any other name — against your own brand strategy, target markets and legal checks. It is not a recommendation or endorsement.',
          },
          {
            type: 'p',
            text: 'You can read the full [Langzio.com domain profile](/domain), explore [potential use cases](/use-cases) or check the [frequently asked questions](/faq).',
          },
          {
            type: 'callout',
            title: 'General information only',
            text: 'This guide is educational content. It is not legal, trademark or financial advice.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a good domain name for an AI translation startup?',
        answer:
          'A good name for an AI translation startup is short, easy to spell after hearing it, free of hyphens and numbers, available on a .COM domain, and broad enough to cover future language products beyond translation.',
      },
      {
        question: 'Should an AI translation startup use a .com domain?',
        answer:
          'A .COM domain is the most widely recognized extension for a global product. It reads as a familiar default to international users, which is useful for a product designed to work across languages and markets.',
      },
    ],
    related: ['what-makes-a-brandable-domain-name', 'domain-name-due-diligence-before-buying'],
  },
  {
    slug: 'name-for-a-language-learning-app',
    title: 'How to name a language learning app',
    metaTitle: 'How to Name a Language Learning App',
    description:
      'What to consider when naming a language learning app or EdTech platform: naming styles, pronunciation across learner languages, app-store and domain consistency, and testing.',
    category: 'Naming guide',
    updated: SITE_UPDATED,
    intro: [
      'Language learners meet your brand before they meet your lessons: in an app store search result, a friend’s recommendation, or a short review. The name has to promise progress, sound approachable and be easy to find again.',
      'This guide covers the main naming choices for language learning products, how to test a name with learners, and the mistakes that make a name harder to grow.',
    ],
    takeaways: [
      'The name should feel encouraging and be easy to pronounce for learners in many markets.',
      'Avoid names that promise fluency or imply a single language if the app teaches several.',
      'Align the app name, .COM domain and store listing so users can find you again.',
      'Test recall and spelling with real learners before committing.',
    ],
    sections: [
      {
        id: 'what-learners-expect',
        heading: 'What learners expect from a name',
        blocks: [
          {
            type: 'p',
            text: 'Learning a language is a long, effortful process. Names that feel friendly, simple and forward-looking tend to lower the barrier, while names that sound academic or complicated can make the product feel like homework.',
          },
          {
            type: 'ul',
            items: [
              'Approachable: easy to say out loud in a recommendation.',
              'Encouraging: hints at progress, practice or connection rather than difficulty.',
              'Simple: short enough for an app icon label and a share link.',
              'Neutral across languages: not confusing or awkward for learners who speak different first languages.',
            ],
          },
        ],
      },
      {
        id: 'naming-styles',
        heading: 'Naming styles for language learning products',
        blocks: [
          { type: 'h3', text: 'Brandable and abstract' },
          {
            type: 'p',
            text: 'Coined names built from a language root, such as variants of “lang” or “lingua”, are distinctive and easy to protect. They travel well across markets and can stretch from beginner vocabulary to business communication without renaming the product.',
          },
          { type: 'h3', text: 'Tutor or companion names' },
          {
            type: 'p',
            text: 'Names that sound like a person or a mascot (“coach”, “tutor”, “buddy”) can make practice feel social. They work best when the product genuinely has a conversational or character-driven experience.',
          },
          { type: 'h3', text: 'Descriptive names' },
          {
            type: 'p',
            text: 'Names that include “learn”, “speak” or a language name are immediately clear. They are also crowded: many are already registered, harder to trademark, and can limit the app if it later adds new languages or teaching formats.',
          },
        ],
      },
      {
        id: 'pronunciation-across-languages',
        heading: 'Pronounce it in your learners’ languages',
        blocks: [
          {
            type: 'p',
            text: 'A name that is natural in English may be awkward for a Spanish, Japanese, Arabic or German speaker. Read the candidate aloud with native speakers of the languages your app teaches or is taught in, and listen for unintended words or sounds.',
          },
          {
            type: 'ul',
            items: [
              'Check that the spelling uses characters that exist in your learners’ keyboards.',
              'Listen for unintended meanings in the languages of your main markets.',
              'Keep the number of syllables small — three or fewer is easy to remember.',
              'Avoid relying on a pun that only works in one language.',
            ],
          },
        ],
      },
      {
        id: 'domain-and-store-consistency',
        heading: 'Keep the domain, store listing and brand consistent',
        blocks: [
          {
            type: 'p',
            text: 'Learners often search for an app by the name they remember. When the app store name, the website address and the social handle match, they reach the right place. A matching .COM domain is the clearest signal of an established product.',
          },
          {
            type: 'p',
            text: 'If the exact .COM is not available, reconsider the name rather than adding hyphens or a different ending. Inconsistent versions are easily confused and harder to protect.',
          },
        ],
      },
      {
        id: 'test-with-learners',
        heading: 'Test the name with learners before launch',
        blocks: [
          {
            type: 'ol',
            items: [
              'Show the name for two seconds and ask learners to spell it from memory.',
              'Say the name in a sentence and ask people to type it into a browser.',
              'Ask a small group of learners in each target market whether the name has a positive or neutral feel.',
              'Search for the name alongside the words “language learning app” to see which existing products or pages appear.',
              'Ask an intellectual property professional to screen the name before you invest in branding.',
            ],
          },
        ],
      },
      {
        id: 'langzio-in-context',
        heading: 'How Langzio.com fits language learning brands',
        blocks: [
          {
            type: 'p',
            text: 'Langzio.com is a seven-letter .COM name built on the root “lang”, which makes its language focus easy to recognize without naming a single language or teaching method. It could be considered for a vocabulary app, pronunciation tool or general language learning platform. The domain is offered for acquisition by its owner and is not a recommendation or endorsement.',
          },
          {
            type: 'p',
            text: 'See the full [domain profile](/domain), the [language learning use case](/use-cases#language-learning) or the [naming guide for AI translation startups](/guides/domain-name-for-an-ai-translation-startup).',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What makes a good name for a language learning app?',
        answer:
          'A good language learning app name is short, friendly and easy to pronounce across the languages your learners speak. It should be easy to spell after hearing it, available as a matching .COM domain, and broad enough for a multi-language product.',
      },
      {
        question: 'Should a language learning app name include a specific language?',
        answer:
          'Only if the app teaches a single language. Including “Spanish”, for example, makes the name harder to extend if you later add other languages, and it narrows the brand’s appeal.',
      },
    ],
    related: ['what-makes-a-brandable-domain-name', 'domain-name-for-an-ai-translation-startup'],
  },
  {
    slug: 'what-makes-a-brandable-domain-name',
    title: 'What makes a domain name brandable?',
    metaTitle: 'What Makes a Domain Name Brandable?',
    description:
      'The traits that separate brandable domain names from descriptive ones: length, pronunciation, meaning, extension and how to score a name before you buy it.',
    category: 'Domain fundamentals',
    updated: SITE_UPDATED,
    intro: [
      'Brandable domain names are names you remember and repeat, not names that simply describe a product. They are common in technology because they are easier to protect, easier to grow with, and more likely to be available on the .COM extension.',
      'This guide explains how brandable names work, the traits worth scoring, and how extensions affect a name’s reach.',
    ],
    takeaways: [
      'Brandable names are distinctive and memorable rather than descriptive.',
      'Short, vowel-ended, easy-to-spell names have the widest appeal.',
      'The .COM extension is the default for global brands; other extensions suit specific cases.',
      'Score candidates on recall, spelling, fit, expansion and legal clearance.',
    ],
    sections: [
      {
        id: 'brandable-vs-descriptive',
        heading: 'Brandable versus descriptive domains',
        blocks: [
          {
            type: 'p',
            text: 'A descriptive domain says what the business does: “aiphonetranslator.com”. It is immediately understood, but it is also generic, crowded and difficult to trademark. A brandable domain, such as a short invented word, says nothing literal — and that is the point. Its meaning is built by the company over time.',
          },
          {
            type: 'p',
            text: 'Brandable names are generally shorter, easier to say in another language, and more flexible when a product expands into new services. They also tend to be more distinctive in search results and in application stores.',
          },
        ],
      },
      {
        id: 'traits-of-a-brandable-name',
        heading: 'Seven traits of a strong brandable name',
        blocks: [
          {
            type: 'ol',
            items: [
              'Short: seven to nine letters is a practical target for recall and typing.',
              'Phonetically simple: it reads naturally the first time someone sees it, and spells predictably when heard.',
              'Vowel-ended: names that finish on a vowel sound often feel modern and travel well across languages.',
              'Clean: no hyphens, no numbers, no doubled or silent letters that invite spelling mistakes.',
              'Neutral to positive: no embarrassing or negative meaning in your target markets.',
              'Memorable: it has a rhythm or a recognizable root that helps recall.',
              'Expandable: it can cover several products or services without renaming.',
            ],
          },
        ],
      },
      {
        id: 'extensions',
        heading: 'How the extension affects the name',
        blocks: [
          {
            type: 'p',
            text: '.COM is the longest-established and most widely recognized generic top-level domain. For a product sold internationally, a matching .COM is the clearest default and reduces the risk of people typing the wrong address or assuming a different company owns the name.',
          },
          {
            type: 'p',
            text: 'Country-code extensions such as .de or .fr can signal a local presence, and newer generic extensions can make a name work when the .COM is taken. Each choice trades some familiarity for local relevance or lower cost, so it should follow the target market rather than lead it.',
          },
        ],
      },
      {
        id: 'scoring-a-candidate',
        heading: 'How to score a candidate domain',
        blocks: [
          {
            type: 'p',
            text: 'Give each candidate a score from one to five on the following dimensions and compare totals. The goal is not a perfect score, but a name with no serious weakness.',
          },
          {
            type: 'ul',
            items: [
              'Recall: can someone remember it after seeing it once?',
              'Spelling: can someone type it after hearing it?',
              'Pronunciation: is there only one natural way to say it?',
              'Relevance: does it fit the category without being generic?',
              'Expansion: will it still fit in two or three years?',
              'Legal clearance: are there conflicting trademarks in your markets?',
              'Total cost: purchase price plus renewal costs over the period you plan to hold it.',
            ],
          },
        ],
      },
      {
        id: 'how-langzio-measures',
        heading: 'How Langzio.com measures against these traits',
        blocks: [
          {
            type: 'p',
            text: 'Langzio.com is a brandable name that uses a recognizable language root, “lang”, paired with a short ending. It is seven letters, three syllables, ends in a vowel, contains no hyphens or numbers, and uses the .COM extension. It has no dictionary definition, so its meaning is open to whoever develops the brand.',
          },
          {
            type: 'p',
            text: 'As with any domain, buyers should confirm availability directly with the owner and run their own trademark and market checks. See the [domain profile](/domain) for a full fact sheet.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a brandable domain name?',
        answer:
          'A brandable domain name is a distinctive, memorable name that does not literally describe a product or service. It is usually short and invented or semi-invented, which makes it easier to trademark and easier to extend across future products.',
      },
      {
        question: 'Is a .com domain better than other extensions?',
        answer:
          'For an international product, a matching .COM domain is the most familiar and expected address. Country-code or newer extensions can be appropriate for local businesses or when the .COM is unavailable, but .COM remains the widest-reaching default.',
      },
    ],
    related: ['domain-name-for-an-ai-translation-startup', 'domain-name-due-diligence-before-buying'],
  },
  {
    slug: 'domain-name-due-diligence-before-buying',
    title: 'Domain name due diligence: what to check before you buy',
    metaTitle: 'Domain Name Due Diligence: What to Check Before You Buy',
    description:
      'A practical due-diligence checklist for buying a domain name: verifying ownership, checking history and trademarks, understanding the transfer and using safe payment.',
    category: 'Acquisition guide',
    updated: SITE_UPDATED,
    intro: [
      'Buying a domain name is straightforward when both sides follow a clear process. Problems mostly come from skipping verification: who really controls the domain, what it was used for before, whether the name conflicts with existing trademarks, and how payment and transfer will be handled.',
      'This guide walks through the checks a careful buyer completes before agreeing to a price, and the mistakes that are easiest to avoid.',
    ],
    takeaways: [
      'Confirm the seller controls the domain and that it is unlocked and transferable.',
      'Review the domain’s history and any past use before associating your brand with it.',
      'Screen trademarks and company names in your target markets.',
      'Use a clear written agreement and, for larger purchases, an escrow service.',
    ],
    sections: [
      {
        id: 'verify-ownership',
        heading: 'Verify who controls the domain',
        blocks: [
          {
            type: 'p',
            text: 'Public registration data is often redacted for privacy, so a lookup alone does not prove who is selling. Ask the seller to demonstrate control — for example by updating a DNS record or confirming the registrar details — and check that the registrar lock status allows a transfer.',
          },
          {
            type: 'ul',
            items: [
              'Check the registration record through a public lookup or RDAP service and note the registrar and expiry date.',
              'Ask the seller to confirm they are the registrant or are authorised to sell on the registrant’s behalf.',
              'Confirm the domain is not expired, suspended or under a transfer lock.',
            ],
          },
        ],
      },
      {
        id: 'check-history',
        heading: 'Review the domain’s history',
        blocks: [
          {
            type: 'p',
            text: 'A domain can carry a past. Old content, spam links or a previous brand can affect how search engines and users see the name. Spend a few minutes checking before you build on it.',
          },
          {
            type: 'ol',
            items: [
              'Look at archived snapshots of the site to see what it previously hosted.',
              'Search the domain name in a search engine and check for indexed pages or mentions you did not expect.',
              'Use a backlink checker to review the profile for spam or unrelated links.',
              'Check common blacklist tools for any spam or malware listing.',
            ],
          },
        ],
      },
      {
        id: 'trademark-screening',
        heading: 'Screen trademarks and company names',
        blocks: [
          {
            type: 'p',
            text: 'Owning a domain does not give you the right to use a name that conflicts with someone else’s trademark. Before you commit to a brand, search registered trademarks in the markets and product classes where you plan to operate, and check company registries.',
          },
          {
            type: 'p',
            text: 'Useful starting points include national trademark databases in your main markets and the World Intellectual Property Organization’s global brand database. For any name you intend to invest in heavily, consult an intellectual property attorney.',
          },
        ],
      },
      {
        id: 'transfer-and-payment',
        heading: 'Understand the transfer and payment process',
        blocks: [
          {
            type: 'p',
            text: 'A registrar transfer usually involves unlocking the domain, obtaining an authorisation code from the seller’s registrar, and approving the transfer from the buyer’s registrar. It can take several days to complete.',
          },
          {
            type: 'ul',
            items: [
              'For larger purchases, use a recognised escrow service so the domain is only released once payment is confirmed.',
              'Agree in writing what the price covers, how payment is made, and who pays transfer or escrow fees.',
              'Create an account at a registrar you trust before the transfer begins.',
              'Confirm the domain’s renewal date so you are not surprised by an imminent renewal fee.',
            ],
          },
        ],
      },
      {
        id: 'questions-to-ask',
        heading: 'Questions to ask the seller',
        blocks: [
          {
            type: 'ul',
            items: [
              'Are you the registrant, and can you demonstrate control of the domain?',
              'Is the domain currently listed anywhere else, and is it free of disputes or liens?',
              'What is included in the price — the domain only, or any other assets?',
              'Who pays escrow and transfer fees, and which payment method do you accept?',
              'Is the price negotiable, and how long is the offer open?',
            ],
          },
        ],
      },
      {
        id: 'red-flags',
        heading: 'Red flags to watch for',
        blocks: [
          {
            type: 'ul',
            items: [
              'Pressure to pay quickly or by an unusual method outside escrow.',
              'A seller who cannot verify control of the domain.',
              'A name that conflicts with an active trademark in your market.',
              'A domain with a sudden change of registrar shortly before the sale.',
              'Terms that are only discussed verbally and never put in writing.',
            ],
          },
        ],
      },
      {
        id: 'langzio-acquisition',
        heading: 'How acquisition works for Langzio.com',
        blocks: [
          {
            type: 'p',
            text: 'Langzio.com is offered directly by its owner. To begin, email the owner to confirm availability and discuss terms. No asking price is published, and availability is subject to confirmation.',
          },
          {
            type: 'p',
            text: 'Learn more in the [domain profile](/domain) and the [acquisition FAQ](/faq#available-for-acquisition).',
          },
          {
            type: 'callout',
            title: 'General information only',
            text: 'This guide is educational content and not legal or financial advice. Procedures and timelines depend on the registrars involved.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I verify that a domain seller owns the domain?',
        answer:
          'Ask the seller to demonstrate control — for example by updating a DNS record — and check the public registration record for the registrar. The registration may show a privacy service, so proof of control is more reliable than a lookup alone.',
      },
      {
        question: 'How long does a domain transfer take?',
        answer:
          'A registrar-to-registrar transfer commonly takes several days after the seller provides the authorisation code and unlocks the domain. Transfers within the same registrar can be completed faster.',
      },
    ],
    related: ['what-makes-a-brandable-domain-name', 'domain-name-for-an-ai-translation-startup'],
  },
]

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug)
}

export function getGuidePath(slug: string) {
  return `/guides/${slug}`
}

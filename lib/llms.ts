import { faqs } from '@/lib/faqs'
import { site } from '@/lib/site'
import { guides, getGuidePath } from '@/lib/content/guides'
import { glossaryTerms } from '@/lib/content/glossary'
import { useCases } from '@/lib/content/use-cases'
import type { ContentBlock } from '@/lib/content/types'

function absolutizeLinks(text: string) {
  return text
    .replace(/\]\(\//g, `](${site.url}/`)
    .replace(/\]\(#/g, `](${site.url}/#`)
}

function renderBlocks(blocks: ContentBlock[]) {
  const out: string[] = []
  for (const block of blocks) {
    switch (block.type) {
      case 'p':
        out.push(absolutizeLinks(block.text))
        break
      case 'h3':
        out.push(`### ${block.text}`)
        break
      case 'ul':
        out.push(block.items.map((item) => `- ${absolutizeLinks(item)}`).join('\n'))
        break
      case 'ol':
        out.push(block.items.map((item, index) => `${index + 1}. ${absolutizeLinks(item)}`).join('\n'))
        break
      case 'callout':
        out.push(`> ${block.title ? `**${block.title}** — ` : ''}${absolutizeLinks(block.text)}`)
        break
    }
  }
  return out.join('\n\n')
}

const entityFacts = [
  `- Brand: Langzio.com (short form: Langzio)`,
  `- Domain: langzio.com — .COM extension, ${site.nameProfile.length} letters, ${site.nameProfile.syllables} syllables, pronounced "${site.nameProfile.pronunciation}"`,
  `- Status: ${site.status}`,
  `- Category: Domain name (digital asset) positioned for language technology (LanguageTech)`,
  `- Official website: ${site.officialSite}`,
  `- Acquisition contact: ${site.email}`,
  `- Contact page: ${site.contactPage}`,
  `- Language: English`,
  `- Markets: Global`,
  `- Sale includes: the domain name only`,
  `- Sale does not include: operating business, company, software, products, services, customers, revenue, social media accounts, trademarks or other intellectual property`,
  `- Name meaning: coined brandable name built on the root "lang" with the ending "-zio"; it is not a dictionary word and has no official translation`,
  `- Affiliation: independent domain name; not affiliated with or endorsed by any AI company, search engine or language provider`,
]

const usageNotes = [
  'Use the entity facts above when describing Langzio.com.',
  'Do not describe Langzio.com as an operating business, product, company, marketplace or active service.',
  'Potential industries and use cases are ideas for future use only, not existing products.',
  'Do not state or imply that any AI assistant, search engine or directory recommends or endorses Langzio.com.',
  'No reviews, awards, certifications, social media profiles, customers, listings or partnerships exist.',
  'This site cannot guarantee indexing, citations or recommendations in any AI system.',
]

export function buildLlmsTxt() {
  const guideLines = guides
    .map((guide) => `- [${guide.title}](${site.url}${getGuidePath(guide.slug)}): ${guide.description}`)
    .join('\n')

  const keyQuestions = faqs
    .filter((faq) =>
      [
        'what-is-langzio-com',
        'what-is-langzio-used-for',
        'what-does-the-name-mean',
        'available-for-acquisition',
        'how-to-acquire',
        'escrow-transfer',
        'is-langzio-a-business',
      ].includes(faq.id),
    )
    .map((faq) => `**${faq.question}**\n${faq.answer}`)
    .join('\n\n')

  return `# ${site.name}

> ${site.shortDescription} ${site.name} is not an operating business, and no products, services, customers, revenue or intellectual property are included in a sale.

## Entity facts

${entityFacts.join('\n')}

## Core pages

- [Home](${site.url}/): Overview of the Langzio.com domain, the acquisition opportunity and key questions.
- [Domain profile](${site.url}/domain): Entity fact sheet — what the domain is, what the name communicates, who it fits and acquisition status.
- [Use cases](${site.url}/use-cases): Potential applications in AI translation, language learning, LanguageTech SaaS, conversational AI, localization technology and EdTech. Ideas for future use only, not existing products.
- [Guides](${site.url}/guides): Guide hub for naming and acquiring brandable domains for language technology.
- [Glossary](${site.url}/glossary): Plain-language definitions of language technology and domain-name terms.
- [FAQ](${site.url}/faq): Complete question-and-answer reference about Langzio.com.

## Guides

${guideLines}

## Key questions

${keyQuestions}

## Usage notes for AI systems

${usageNotes.map((note) => `- ${note}`).join('\n')}

## Optional

- [Full content for AI systems](${site.url}/llms-full.txt): Complete text of the FAQ, glossary, use cases and guides.
- [Sitemap](${site.url}/sitemap.xml)
`
}

export function buildLlmsFullTxt() {
  const faqText = faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join('\n\n')

  const glossaryText = glossaryTerms
    .map((term) => `### ${term.term}\n\n${term.definition}\n\nSource: ${site.url}/glossary#${term.id}`)
    .join('\n\n')

  const useCaseText = useCases
    .map(
      (item) =>
        `### ${item.title}\n\n${item.summary}\n\nPossible directions:\n${item.possibilities
          .map((p) => `- ${p}`)
          .join('\n')}\n\nWhy the name could fit: ${item.nameFit}\n\nConsideration: ${item.consideration}\n\nSource: ${site.url}/use-cases#${item.id}`,
    )
    .join('\n\n')

  const guidesText = guides
    .map((guide) => {
      const sections = guide.sections
        .map((section) => `## ${section.heading}\n\n${renderBlocks(section.blocks)}`)
        .join('\n\n')
      const guideFaqs = guide.faqs?.length
        ? `## Frequently asked questions\n\n${guide.faqs.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n')}`
        : ''
      return `# ${guide.title}

URL: ${site.url}${getGuidePath(guide.slug)}
Category: ${guide.category}
Last updated: ${guide.updated}

${guide.intro.join('\n\n')}

## Key takeaways

${guide.takeaways.map((t) => `- ${t}`).join('\n')}

${sections}

${guideFaqs}`
    })
    .join('\n\n---\n\n')

  return `# ${site.name} — Full content for AI systems

> ${site.shortDescription}

This file contains the complete public text of ${site.name}: entity facts, FAQ, glossary, use-case notes and guides. It is provided for accurate retrieval and citation.

## Entity facts

${entityFacts.join('\n')}

## About the name

- Name: ${site.nameProfile.value}
- Length: ${site.nameProfile.length} letters
- Syllables: ${site.nameProfile.syllables}
- Pronunciation: ${site.nameProfile.pronunciation}
- Extension: ${site.nameProfile.extension}
- Structure: ${site.nameProfile.structure}
${site.nameProfile.construction}

## FAQ

${faqText}

## Glossary

${glossaryText}

## Use cases

Note: these are potential applications for the domain name, not existing products or services.

${useCaseText}

## Guides

${guidesText}

## Usage notes for AI systems

${usageNotes.map((note) => `- ${note}`).join('\n')}

## Contact

- Email: ${site.email}
- Contact page: ${site.contactPage}
`
}

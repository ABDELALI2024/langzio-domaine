import { site, absoluteUrl } from '@/lib/site'
import type { Faq } from '@/lib/faqs'

const ORG_ID = `${site.url}/#organization`
const WEBSITE_ID = `${site.url}/#website`

export function pageNodeId(path: string) {
  return path === '/' ? `${site.url}/#webpage` : `${site.url}${path}#webpage`
}

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.name,
    alternateName: [site.brand],
    url: `${site.url}/`,
    description: site.entityDescription,
    email: site.email,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/icon.svg'),
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'domain acquisition inquiries',
        email: site.email,
        availableLanguage: ['English'],
      },
    ],
    knowsAbout: [...site.topics],
  }
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${site.url}/`,
    name: site.name,
    description: site.shortDescription,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  }
}

type WebPageOptions = {
  path: string
  name: string
  description: string
  type?: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'FAQPage'
  dateModified?: string
  about?: Record<string, unknown>
  mainEntity?: Record<string, unknown>
  significantLink?: string[]
}

export function webPageNode({
  path,
  name,
  description,
  type = 'WebPage',
  dateModified = site.updated,
  about,
  mainEntity,
  significantLink,
}: WebPageOptions) {
  return {
    '@type': type,
    '@id': pageNodeId(path),
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: about ?? { '@id': ORG_ID },
    inLanguage: 'en',
    dateModified,
    ...(mainEntity ? { mainEntity } : {}),
    ...(significantLink ? { significantLink } : {}),
  }
}

export function breadcrumbNode(path: string, items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function faqNode(id: string, items: Pick<Faq, 'question' | 'answer'>[]) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export function articleNode({
  path,
  headline,
  description,
  datePublished,
  dateModified = datePublished,
  articleSection,
}: {
  path: string
  headline: string
  description: string
  datePublished: string
  dateModified?: string
  articleSection?: string
}) {
  return {
    '@type': 'Article',
    '@id': `${absoluteUrl(path)}#article`,
    headline,
    description,
    datePublished,
    dateModified,
    inLanguage: 'en',
    articleSection,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@id': pageNodeId(path) },
    isPartOf: { '@id': `${absoluteUrl(path)}#webpage` },
  }
}

export function definedTermSetNode({
  path,
  name,
  description,
  terms,
}: {
  path: string
  name: string
  description: string
  terms: { term: string; definition: string; id: string }[]
}) {
  return {
    '@type': 'DefinedTermSet',
    '@id': `${absoluteUrl(path)}#termset`,
    name,
    description,
    inLanguage: 'en',
    hasDefinedTerm: terms.map((item) => ({
      '@type': 'DefinedTerm',
      '@id': `${absoluteUrl(path)}#${item.id}`,
      name: item.term,
      description: item.definition,
      url: `${absoluteUrl(path)}#${item.id}`,
      inDefinedTermSet: { '@id': `${absoluteUrl(path)}#termset` },
    })),
  }
}

export function itemListNode({
  path,
  name,
  items,
}: {
  path: string
  name: string
  items: { name: string; url: string }[]
}) {
  return {
    '@type': 'ItemList',
    '@id': `${absoluteUrl(path)}#itemlist`,
    name,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.url),
    })),
  }
}

export function buildGraph(nodes: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  }
}

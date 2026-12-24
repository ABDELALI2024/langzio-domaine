import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { GuideCard } from '@/components/guide-card'
import { JsonLd } from '@/components/json-ld'
import { PageCta } from '@/components/page-cta'
import { formatDate } from '@/lib/format'
import { pageMetadata } from '@/lib/metadata'
import {
  breadcrumbNode,
  buildGraph,
  itemListNode,
  organizationNode,
  webPageNode,
  websiteNode,
} from '@/lib/schema'
import { site } from '@/lib/site'
import { guides, getGuidePath } from '@/lib/content/guides'

const title = 'Guides: naming and acquiring a domain for language technology'
const description =
  'Practical guides for founders and buyers: choosing a domain for an AI translation startup, naming a language learning app, brandable domain traits and domain due diligence.'

export const metadata = pageMetadata({ title, description, path: '/guides' })

const path = '/guides'

const structuredData = buildGraph([
  organizationNode(),
  websiteNode(),
  webPageNode({
    path,
    name: title,
    description,
    type: 'CollectionPage',
    mainEntity: { '@id': `${site.url}${path}#itemlist` },
    significantLink: guides.map((guide) => getGuidePath(guide.slug)),
  }),
  breadcrumbNode(path, [
    { name: 'Home', path: '/' },
    { name: 'Guides', path },
  ]),
  itemListNode({
    path,
    name: 'Langzio.com guides',
    items: guides.map((guide) => ({ name: guide.title, url: getGuidePath(guide.slug) })),
  }),
])

const clusterLinks = [
  {
    href: '/domain',
    label: 'Domain profile',
    text: 'The fact sheet for Langzio.com: what it is, what the name communicates and how acquisition works.',
  },
  {
    href: '/use-cases',
    label: 'Use cases',
    text: 'Six potential applications for the name across AI translation, learning, SaaS and education.',
  },
  {
    href: '/glossary',
    label: 'Glossary',
    text: 'Plain-language definitions of AI translation, localization, LLMs, TLDs and domain transfer terms.',
  },
  {
    href: '/faq',
    label: 'FAQ',
    text: 'Direct answers to the most common questions about Langzio.com and what a sale includes.',
  },
]

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={structuredData} />

      <div className="section-shell subpage">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Guides', path },
          ]}
        />

        <header className="page-hero">
          <p className="eyebrow section-eyebrow">RESOURCE HUB</p>
          <h1>Guides to naming and acquiring a language technology domain</h1>
          <p className="page-lead">
            Practical, original guides for founders, product leaders and buyers choosing a domain
            for a language-focused product — and for anyone evaluating Langzio.com itself.
          </p>
          <p className="page-meta">Last updated {formatDate(site.updated)} · English</p>
        </header>

        <section className="page-section" aria-labelledby="cluster-heading">
          <div className="prose">
            <h2 id="cluster-heading">Why the domain matters in language technology</h2>
            <p>
              Products built around language — AI translation, language learning, localization and
              multilingual assistants — are sold across borders from day one. Their names have to
              survive being written, spoken on a call, typed by someone who heard it once and
              repeated by an AI assistant summarizing the web.
            </p>
            <p>
              That makes naming a practical exercise rather than a purely creative one. The guides
              below cover the criteria worth screening for, the trade-offs between descriptive and
              brandable names, and the due diligence a careful buyer completes before paying for a
              domain.
            </p>
            <p>
              The cluster is anchored by the <Link href="/domain">Langzio.com domain profile</Link>,
              which sets out the facts about this particular name. The guides are general
              educational content and apply to any candidate domain — including{' '}
              <Link href="/use-cases">future applications</Link> and terminology defined in the{' '}
              <Link href="/glossary">glossary</Link>.
            </p>
          </div>
        </section>

        <section className="page-section" aria-labelledby="all-guides-heading">
          <div className="section-head">
            <p className="eyebrow section-eyebrow">THE GUIDES</p>
            <h2 id="all-guides-heading">Start with a topic</h2>
          </div>
          <div className="guide-grid">
            {guides.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </section>

        <section className="page-section" aria-labelledby="cluster-links-heading">
          <div className="section-head">
            <p className="eyebrow section-eyebrow">MORE ON THIS SITE</p>
            <h2 id="cluster-links-heading">Explore the topic cluster</h2>
          </div>
          <div className="related-grid">
            {clusterLinks.map((item) => (
              <Link href={item.href} key={item.href} className="related-card">
                <strong>{item.label}</strong>
                <p>{item.text}</p>
                <span className="resource-more">
                  Open <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <PageCta />
    </>
  )
}

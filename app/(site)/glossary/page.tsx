import Link from 'next/link'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { PageCta } from '@/components/page-cta'
import { formatDate } from '@/lib/format'
import { pageMetadata } from '@/lib/metadata'
import {
  breadcrumbNode,
  buildGraph,
  definedTermSetNode,
  organizationNode,
  webPageNode,
  websiteNode,
} from '@/lib/schema'
import { site } from '@/lib/site'
import { glossaryTerms } from '@/lib/content/glossary'

const title = 'Language technology glossary: AI translation, localization and domain terms'
const description =
  'Plain-language definitions of the terms used in language technology and domain names: AI translation, machine translation, LLM, localization, i18n, TLDs, EPP codes and domain escrow.'

export const metadata = pageMetadata({ title, description, path: '/glossary' })

const path = '/glossary'

const structuredData = buildGraph([
  organizationNode(),
  websiteNode(),
  webPageNode({
    path,
    name: title,
    description,
    type: 'CollectionPage',
    mainEntity: { '@id': `${site.url}${path}#termset` },
  }),
  breadcrumbNode(path, [
    { name: 'Home', path: '/' },
    { name: 'Glossary', path },
  ]),
  definedTermSetNode({
    path,
    name: 'Langzio.com language technology and domain glossary',
    description,
    terms: glossaryTerms.map((term) => ({
      id: term.id,
      term: term.term,
      definition: term.definition,
    })),
  }),
])

export default function GlossaryPage() {
  return (
    <>
      <JsonLd data={structuredData} />

      <div className="section-shell subpage">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Glossary', path },
          ]}
        />

        <header className="page-hero">
          <p className="eyebrow section-eyebrow">TERMINOLOGY</p>
          <h1>Language technology and domain glossary</h1>
          <p className="page-lead">
            Concise, plain-language definitions for the language technology and domain-name terms
            used across this site — from AI translation and localization to EPP codes and domain
            escrow.
          </p>
          <p className="page-meta">Last updated {formatDate(site.updated)} · English</p>
        </header>

        <nav className="term-index" aria-label="Glossary terms">
          {glossaryTerms.map((term) => (
            <a key={term.id} href={`#${term.id}`}>
              {term.term}
            </a>
          ))}
        </nav>

        <div className="glossary-grid">
          {glossaryTerms.map((term) => (
            <article className="term-card" id={term.id} key={term.id}>
              <h2>{term.term}</h2>
              <p>{term.definition}</p>
            </article>
          ))}
        </div>

        <section className="page-section page-section-top" aria-labelledby="glossary-more-heading">
          <div className="section-head">
            <p className="eyebrow section-eyebrow">PUT THE TERMS TO WORK</p>
            <h2 id="glossary-more-heading">Where these terms appear</h2>
          </div>
          <div className="prose">
            <p>
              These definitions support the rest of the site: the{' '}
              <Link href="/guides">naming and acquisition guides</Link> explain how to apply them,
              the <Link href="/use-cases">use cases</Link> describe potential applications of the
              Langzio.com name, and the <Link href="/domain">domain profile</Link> sets out the
              facts about the domain itself.
            </p>
            <p>
              Definitions describe general industry usage. They are written for clarity and are not
              legal, technical or financial advice.
            </p>
          </div>
        </section>
      </div>

      <PageCta />
    </>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { PageCta } from '@/components/page-cta'
import { QaList } from '@/components/qa-list'
import { faqs } from '@/lib/faqs'
import { formatDate } from '@/lib/format'
import { pageMetadata } from '@/lib/metadata'
import {
  breadcrumbNode,
  buildGraph,
  faqNode,
  organizationNode,
  webPageNode,
  websiteNode,
} from '@/lib/schema'
import { inquiryMailto, site } from '@/lib/site'

const title = 'Frequently asked questions'
const description =
  'Direct answers about Langzio.com: what the domain is, what it could be used for, how it is pronounced, what a sale includes and how to contact the owner.'

export const metadata = pageMetadata({ title, description, path: '/faq' })

const path = '/faq'

const structuredData = buildGraph([
  organizationNode(),
  websiteNode(),
  webPageNode({
    path,
    name: title,
    description,
    mainEntity: { '@id': `${site.url}${path}#faq` },
  }),
  breadcrumbNode(path, [
    { name: 'Home', path: '/' },
    { name: 'FAQ', path },
  ]),
  faqNode(`${site.url}${path}#faq`, faqs),
])

export default function FaqPage() {
  return (
    <>
      <JsonLd data={structuredData} />

      <div className="section-shell subpage">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'FAQ', path },
          ]}
        />

        <header className="page-hero">
          <p className="eyebrow section-eyebrow">QUESTIONS, ANSWERED</p>
          <h1>Frequently asked questions about Langzio.com</h1>
          <p className="page-lead">
            Clear, factual answers about the Langzio.com domain name — what it is, what it could be
            used for and what is included in an acquisition.
          </p>
          <p className="page-meta">Last updated {formatDate(site.updated)} · English</p>
        </header>

        <section id="faq" aria-label="Questions and answers">
          <QaList items={faqs.map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))} />
        </section>

        <div className="notice-card notice-card-strong" role="note">
          <div>
            <strong>Still have a question?</strong>
            <p>
              Contact the domain owner directly to confirm availability, discuss acquisition terms
              or ask anything not covered above.
            </p>
          </div>
          <a
            className="button button-primary"
            href={inquiryMailto()}
            aria-label="Email the domain owner about Langzio.com"
          >
            Ask the owner
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <p className="related-note">
          For the full picture, see the <a href="/domain">domain profile</a>,{' '}
          <a href="/guides">guides</a> and <a href="/glossary">glossary</a>.
        </p>
      </div>

      <PageCta />
    </>
  )
}

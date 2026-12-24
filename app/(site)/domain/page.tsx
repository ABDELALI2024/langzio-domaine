import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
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
import { useCases } from '@/lib/content/use-cases'

const title = 'Domain profile: facts, name meaning and acquisition'
const description =
  'What Langzio.com is: a .COM domain name offered for acquisition. Facts about the name, what it communicates, who it fits, what a sale includes and how to inquire.'

export const metadata = pageMetadata({ title, description, path: '/domain' })

const path = '/domain'

const profileFaqIds = [
  'what-is-langzio-com',
  'what-is-langzio-used-for',
  'what-does-the-name-mean',
  'what-is-not-included',
  'available-for-acquisition',
  'affiliation',
]

const profileFaqs = profileFaqIds
  .map((id) => faqs.find((faq) => faq.id === id))
  .filter((faq): faq is (typeof faqs)[number] => Boolean(faq))
  .map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))

const facts = [
  { label: 'Domain name', value: 'langzio.com' },
  { label: 'Extension', value: '.COM generic top-level domain' },
  { label: 'Length', value: '7 letters · 3 syllables' },
  { label: 'Pronunciation', value: 'LANG-zee-oh' },
  { label: 'Status', value: 'Offered for acquisition*' },
  { label: 'Sale includes', value: 'The domain name only' },
  { label: 'Language', value: 'English-language site' },
  { label: 'Markets', value: 'Global' },
]

const nameDetails = [
  {
    label: 'Root',
    heading: '“lang”',
    text: 'A widely understood shorthand for language, visible at the start of the name.',
  },
  {
    label: 'Ending',
    heading: '“-zio”',
    text: 'A short, vowel-ended syllable that gives the name a modern, product-like sound.',
  },
  {
    label: 'Form',
    heading: '7 letters · 3 syllables',
    text: 'No hyphens, numbers or special characters — easy to type and easy to say.',
  },
  {
    label: 'Meaning',
    heading: 'Coined and brandable',
    text: 'Not a dictionary word and not tied to a single language, country or method.',
  },
]

const structuredData = buildGraph([
  organizationNode(),
  websiteNode(),
  webPageNode({
    path,
    name: title,
    description,
    type: 'AboutPage',
    mainEntity: { '@id': `${site.url}/#organization` },
    significantLink: ['/use-cases', '/guides', '/faq'],
  }),
  breadcrumbNode(path, [
    { name: 'Home', path: '/' },
    { name: 'Domain profile', path },
  ]),
  faqNode(`${site.url}${path}#faq`, profileFaqs),
])

export default function DomainProfilePage() {
  return (
    <>
      <JsonLd data={structuredData} />

      <div className="section-shell subpage">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Domain profile', path },
          ]}
        />

        <header className="page-hero">
          <p className="eyebrow section-eyebrow">DIGITAL ENTITY PROFILE</p>
          <h1>Langzio.com domain profile</h1>
          <p className="page-lead">
            A clear, factual description of what Langzio.com is, what the name communicates, who it
            could suit and how it is offered for acquisition.
          </p>
          <p className="page-meta">Last updated {formatDate(site.updated)} · English</p>
        </header>

        <section className="page-section" aria-labelledby="facts-heading">
          <h2 id="facts-heading" className="sr-only">
            Langzio.com at a glance
          </h2>
          <dl className="fact-grid">
            {facts.map((fact) => (
              <div className="fact-card" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="fact-note">
            * Availability, terms and price are confirmed directly by the domain owner and may change
            without notice.
          </p>
        </section>

        <section className="page-section" id="what-langzio-is" aria-labelledby="what-heading">
          <div className="section-head">
            <p className="eyebrow section-eyebrow">DEFINITION</p>
            <h2 id="what-heading">What Langzio.com is</h2>
          </div>
          <div className="prose">
            <p>{site.definition}</p>
            <p>
              The official website for the domain is <strong>langzio.com</strong>. This site exists
              to describe the domain name and to receive acquisition inquiries. It is not an
              operating business: no company, product, service, customer base or revenue is
              presented here, and none is included in a sale.
            </p>
            <p>
              The name is intended for use as the web address and brand of a future language-focused
              project — for example in AI translation, language learning, localization or
              multilingual communication. These are possibilities for future use only; you can
              review them in the <Link href="/use-cases">use cases section</Link>.
            </p>
          </div>
        </section>

        <section className="page-section" id="name" aria-labelledby="name-heading">
          <div className="section-head">
            <p className="eyebrow section-eyebrow">NAME ANALYSIS</p>
            <h2 id="name-heading">What the name communicates</h2>
          </div>
          <div className="prose">
            <p>{site.nameProfile.construction}</p>
          </div>
          <div className="detail-grid">
            {nameDetails.map((detail) => (
              <div className="detail-card" key={detail.label}>
                <span className="detail-label">{detail.label}</span>
                <h3>{detail.heading}</h3>
                <p>{detail.text}</p>
              </div>
            ))}
          </div>
          <div className="prose">
            <p>
              In practical terms, the name communicates <strong>language</strong> through its first
              syllable and <strong>modernity</strong> through its ending. It does not describe a
              single feature, so it could cover a translation tool, a learning app or a platform
              without sounding narrow. Its relevance to language technology comes from that visible
              “lang” root combined with a .COM address that reads as a product company rather than a
              description.
            </p>
            <p>
              The name has no official translation or dictionary meaning. Any meaning it carries in a
              market would be built by the brand that adopts it.
            </p>
          </div>
        </section>

        <section className="page-section" id="audiences" aria-labelledby="audiences-heading">
          <div className="section-head">
            <p className="eyebrow section-eyebrow">WHO IT FITS</p>
            <h2 id="audiences-heading">Audiences and industries</h2>
          </div>
          <div className="split-layout">
            <div className="prose">
              <p>
                Langzio.com could be considered by teams and buyers who need a distinctive, globally
                readable .COM identity in language-related markets:
              </p>
              <ul className="check-list">
                {site.audiences.map((item) => (
                  <li key={item}>
                    <Check size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="link-list">
              <span className="link-list-label">POTENTIAL APPLICATIONS</span>
              {useCases.map((item) => (
                <Link href={`/use-cases#${item.id}`} key={item.id} className="link-list-item">
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.summary}</small>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
          <p className="page-note">{site.disclaimers.applications}</p>
        </section>

        <section className="page-section" id="branding" aria-labelledby="branding-heading">
          <div className="section-head">
            <p className="eyebrow section-eyebrow">BRANDING POSSIBILITIES</p>
            <h2 id="branding-heading">How a brand could use the name</h2>
          </div>
          <div className="prose">
            <p>
              These are illustrative branding directions for a future owner, not existing brand
              assets or products.
            </p>
            <ul>
              <li>
                <strong>Wordmark:</strong> the name reads well in lowercase (“langzio”) or capitalized
                (“Langzio”), and the final vowel gives room for a dot, icon or waveform accent.
              </li>
              <li>
                <strong>Product naming:</strong> a company could use the bare name as its parent brand
                and add plain descriptors for products — for example “Langzio Translate” or “Langzio
                Learn”. No such products exist today.
              </li>
              <li>
                <strong>Visual direction:</strong> the soft, vowel-ended sound pairs naturally with
                rounded sans-serif type and a speech, signal or globe-inspired mark.
              </li>
              <li>
                <strong>Voice:</strong> the name feels modern, international and approachable — a fit
                for consumer apps and B2B software alike.
              </li>
            </ul>
          </div>
        </section>

        <section className="page-section" id="acquisition" aria-labelledby="acquisition-heading">
          <div className="section-head">
            <p className="eyebrow section-eyebrow">ACQUISITION</p>
            <h2 id="acquisition-heading">Availability and what is included</h2>
          </div>
          <div className="split-layout">
            <div className="prose">
              <p>
                <strong>Status:</strong> {site.status}.{site.acquisition.note}
              </p>
              <ol>
                {site.acquisition.process.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p>
                Buyers should carry out their own name-availability and trademark checks in their
                target markets. For a step-by-step overview, read the guide on{' '}
                <Link href="/guides/domain-name-due-diligence-before-buying">domain due diligence</Link>.
              </p>
            </div>
            <div className="panel-card">
              <span className="panel-label">NOT INCLUDED IN A SALE</span>
              <ul className="plain-list">
                {site.notIncluded.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="panel-rule" />
              <a className="button button-primary" href={inquiryMailto()}>
                Contact the owner
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="panel-mail" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </div>
        </section>

        <section className="page-section" id="faq" aria-labelledby="profile-faq-heading">
          <div className="section-head">
            <p className="eyebrow section-eyebrow">QUICK ANSWERS</p>
            <h2 id="profile-faq-heading">Frequently asked questions</h2>
          </div>
          <QaList items={profileFaqs} headingLevel={3} />
          <p className="related-note">
            See the <Link href="/faq">complete FAQ</Link> for every question about Langzio.com.
          </p>
        </section>
      </div>

      <PageCta />
    </>
  )
}

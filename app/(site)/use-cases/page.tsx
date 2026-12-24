import Link from 'next/link'
import {
  BookOpenText,
  Languages,
  MessageCircleMore,
  Network,
  PanelsTopLeft,
  Sparkles,
} from 'lucide-react'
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
  itemListNode,
  organizationNode,
  webPageNode,
  websiteNode,
} from '@/lib/schema'
import { site } from '@/lib/site'
import { useCases, type UseCaseIcon } from '@/lib/content/use-cases'

const title = 'Use cases: potential applications for Langzio.com'
const description =
  'Six potential applications for the Langzio.com domain: AI translation, language learning, LanguageTech SaaS, conversational AI, localization technology and EdTech.'

export const metadata = pageMetadata({ title, description, path: '/use-cases' })

const path = '/use-cases'

const iconMap: Record<UseCaseIcon, typeof Languages> = {
  languages: Languages,
  book: BookOpenText,
  panel: PanelsTopLeft,
  chat: MessageCircleMore,
  network: Network,
  sparkles: Sparkles,
}

const useCaseFaqIds = [
  'what-is-langzio-used-for',
  'ai-translation-platform',
  'language-learning-application',
  'international-businesses',
]

const useCaseFaqs = useCaseFaqIds
  .map((id) => faqs.find((faq) => faq.id === id))
  .filter((faq): faq is (typeof faqs)[number] => Boolean(faq))
  .map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))

const structuredData = buildGraph([
  organizationNode(),
  websiteNode(),
  webPageNode({
    path,
    name: title,
    description,
    type: 'CollectionPage',
    mainEntity: { '@id': `${site.url}${path}#itemlist` },
  }),
  breadcrumbNode(path, [
    { name: 'Home', path: '/' },
    { name: 'Use cases', path },
  ]),
  itemListNode({
    path,
    name: 'Potential applications for Langzio.com',
    items: useCases.map((item) => ({ name: item.title, url: `/use-cases#${item.id}` })),
  }),
  faqNode(`${site.url}${path}#faq`, useCaseFaqs),
])

export default function UseCasesPage() {
  return (
    <>
      <JsonLd data={structuredData} />

      <div className="section-shell subpage">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Use cases', path },
          ]}
        />

        <header className="page-hero">
          <p className="eyebrow section-eyebrow">POTENTIAL APPLICATIONS</p>
          <h1>What Langzio.com could become</h1>
          <p className="page-lead">
            Six directions where a short, language-rooted .COM name could support a future product.
            These are possibilities for future use only — not existing products, services or
            businesses included in the sale.
          </p>
          <p className="page-meta">Last updated {formatDate(site.updated)} · English</p>
        </header>

        <div className="notice-card" role="note">
          <strong>Please note:</strong> {site.disclaimers.applications}
        </div>

        <div className="use-case-list">
          {useCases.map((item, index) => {
            const Icon = iconMap[item.icon]
            return (
              <section className="use-case-card" id={item.id} key={item.id} aria-labelledby={`${item.id}-heading`}>
                <div className="use-case-aside">
                  <div className="use-case-top">
                    <span className="industry-icon">
                      <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="industry-index">0{index + 1} / 06</span>
                  </div>
                  <h2 id={`${item.id}-heading`}>{item.title}</h2>
                  <p>{item.summary}</p>
                </div>
                <div className="use-case-body">
                  <h3>Possible directions</h3>
                  <ul>
                    {item.possibilities.map((possibility) => (
                      <li key={possibility}>{possibility}</li>
                    ))}
                  </ul>
                  <div className="use-case-notes">
                    <div>
                      <h3>Why the name could fit</h3>
                      <p>{item.nameFit}</p>
                    </div>
                    <div>
                      <h3>Worth considering</h3>
                      <p>{item.consideration}</p>
                    </div>
                  </div>
                </div>
              </section>
            )
          })}
        </div>

        <section className="page-section page-section-top" aria-labelledby="next-heading">
          <div className="section-head">
            <p className="eyebrow section-eyebrow">NEXT STEPS</p>
            <h2 id="next-heading">Evaluating the name for your project</h2>
          </div>
          <div className="prose">
            <p>
              If one of these directions matches your roadmap, evaluate Langzio.com the same way you
              would any candidate name: test spelling and pronunciation with your audience, check
              trademarks in your markets, and review the acquisition process.
            </p>
            <p>
              Start with the <Link href="/domain">domain profile</Link>, use the{' '}
              <Link href="/guides">naming and acquisition guides</Link>, or check the{' '}
              <Link href="/glossary">glossary</Link> for the language technology terms used above.
            </p>
          </div>
        </section>

        <section className="page-section" id="faq" aria-labelledby="usecase-faq-heading">
          <div className="section-head">
            <p className="eyebrow section-eyebrow">QUICK ANSWERS</p>
            <h2 id="usecase-faq-heading">Frequently asked questions</h2>
          </div>
          <QaList items={useCaseFaqs} headingLevel={3} />
          <p className="related-note">
            See the <Link href="/faq">complete FAQ</Link> for more about Langzio.com.
          </p>
        </section>
      </div>

      <PageCta />
    </>
  )
}

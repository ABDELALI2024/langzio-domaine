import Link from 'next/link'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { GuideCard } from '@/components/guide-card'
import { RichText } from '@/components/rich-text'
import { formatDate } from '@/lib/format'
import { site } from '@/lib/site'
import { getGuide, getGuidePath } from '@/lib/content/guides'
import type { ContentBlock, Guide } from '@/lib/content/types'

function Blocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'p':
            return (
              <p key={index}>
                <RichText text={block.text} />
              </p>
            )
          case 'h3':
            return (
              <h3 key={index}>
                <RichText text={block.text} />
              </h3>
            )
          case 'ul':
            return (
              <ul key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <RichText text={item} />
                  </li>
                ))}
              </ol>
            )
          case 'callout':
            return (
              <aside className="prose-callout" key={index}>
                {block.title ? <strong>{block.title}</strong> : null}
                <p>
                  <RichText text={block.text} />
                </p>
              </aside>
            )
        }
      })}
    </>
  )
}

export function GuideArticle({ guide }: { guide: Guide }) {
  const path = getGuidePath(guide.slug)
  const related = guide.related.map((slug) => getGuide(slug)).filter((item): item is Guide => Boolean(item))

  return (
    <article className="section-shell article-shell">
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/guides' },
          { name: guide.title, path },
        ]}
      />

      <header className="page-hero">
        <p className="eyebrow section-eyebrow">{guide.category.toUpperCase()}</p>
        <h1>{guide.title}</h1>
        <p className="page-lead">{guide.description}</p>
        <p className="page-meta">
          Last updated {formatDate(guide.updated)} · {site.name}
        </p>
      </header>

      <div className="article-layout">
        <aside className="article-aside">
          <nav className="toc" aria-label="On this page">
            <span className="toc-label">ON THIS PAGE</span>
            <ol>
              {guide.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.heading}</a>
                </li>
              ))}
              {guide.faqs && guide.faqs.length > 0 ? (
                <li>
                  <a href="#faq">Frequently asked questions</a>
                </li>
              ) : null}
            </ol>
          </nav>
        </aside>

        <div className="prose">
          <div className="prose-intro">
            {guide.intro.map((paragraph, index) => (
              <p key={index}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>

          <div className="takeaways">
            <span className="takeaways-label">KEY TAKEAWAYS</span>
            <ul>
              {guide.takeaways.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          {guide.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
              <h2 id={`${section.id}-heading`}>{section.heading}</h2>
              <Blocks blocks={section.blocks} />
            </section>
          ))}

          {guide.faqs && guide.faqs.length > 0 ? (
            <section id="faq" aria-labelledby="guide-faq-heading">
              <h2 id="guide-faq-heading">Frequently asked questions</h2>
              <div className="prose-faq">
                {guide.faqs.map((faq) => (
                  <div key={faq.question} className="prose-faq-item">
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>

      {related.length > 0 ? (
        <section className="related-section" aria-labelledby="related-heading">
          <p className="eyebrow section-eyebrow">KEEP READING</p>
          <h2 id="related-heading">Related guides</h2>
          <div className="guide-grid">
            {related.map((item) => (
              <GuideCard key={item.slug} guide={item} />
            ))}
          </div>
          <p className="related-note">
            Explore the full <Link href="/guides">guide hub</Link>, the{' '}
            <Link href="/glossary">language technology glossary</Link> or the{' '}
            <Link href="/domain">Langzio.com domain profile</Link>.
          </p>
        </section>
      ) : null}
    </article>
  )
}

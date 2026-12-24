import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { GuideArticle } from '@/components/guide-article'
import { JsonLd } from '@/components/json-ld'
import { PageCta } from '@/components/page-cta'
import { pageMetadata } from '@/lib/metadata'
import {
  articleNode,
  breadcrumbNode,
  buildGraph,
  faqNode,
  organizationNode,
  webPageNode,
  websiteNode,
} from '@/lib/schema'
import { site } from '@/lib/site'
import { getGuide, getGuidePath, guides } from '@/lib/content/guides'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) return {}
  return pageMetadata({
    title: guide.metaTitle,
    description: guide.description,
    path: getGuidePath(guide.slug),
    type: 'article',
  })
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) notFound()

  const path = getGuidePath(guide.slug)

  const nodes: Record<string, unknown>[] = [
    organizationNode(),
    websiteNode(),
    webPageNode({
      path,
      name: guide.metaTitle,
      description: guide.description,
      dateModified: guide.updated,
      mainEntity: { '@id': `${site.url}${path}#article` },
      significantLink: guide.related.map((relatedSlug) => getGuidePath(relatedSlug)),
    }),
    breadcrumbNode(path, [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: guide.title, path },
    ]),
    articleNode({
      path,
      headline: guide.title,
      description: guide.description,
      datePublished: guide.updated,
      dateModified: guide.updated,
      articleSection: guide.category,
    }),
  ]

  if (guide.faqs && guide.faqs.length > 0) {
    nodes.push(faqNode(`${site.url}${path}#faq`, guide.faqs))
  }

  return (
    <>
      <JsonLd data={buildGraph(nodes)} />
      <GuideArticle guide={guide} />
      <PageCta />
    </>
  )
}

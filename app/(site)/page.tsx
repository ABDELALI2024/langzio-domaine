import { DomainSite } from '@/components/domain-site'
import { JsonLd } from '@/components/json-ld'
import { homeFaqs } from '@/lib/faqs'
import { buildGraph, faqNode, organizationNode, webPageNode, websiteNode } from '@/lib/schema'
import { site } from '@/lib/site'

const structuredData = buildGraph([
  organizationNode(),
  websiteNode(),
  webPageNode({
    path: '/',
    name: site.metaTitle,
    description: site.metaDescription,
    mainEntity: { '@id': `${site.url}/#faq` },
  }),
  faqNode(`${site.url}/#faq`, homeFaqs),
])

export default function Home() {
  return (
    <>
      <JsonLd data={structuredData} />
      <DomainSite />
    </>
  )
}

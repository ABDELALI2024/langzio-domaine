import type { MetadataRoute } from 'next'
import { SITE_UPDATED, site } from '@/lib/site'
import { guides, getGuidePath } from '@/lib/content/guides'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${SITE_UPDATED}T00:00:00Z`)

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/domain`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${site.url}/use-cases`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${site.url}/guides`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${site.url}/faq`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${site.url}/glossary`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
  ]

  const guidePages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${site.url}${getGuidePath(guide.slug)}`,
    lastModified: new Date(`${guide.updated}T00:00:00Z`),
    changeFrequency: 'yearly',
    priority: 0.7,
  }))

  return [...staticPages, ...guidePages]
}

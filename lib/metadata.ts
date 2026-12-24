import type { Metadata } from 'next'
import { site, absoluteUrl } from '@/lib/site'

export const OG_IMAGE = {
  url: '/og',
  width: 1200,
  height: 630,
  alt: 'Langzio.com — a premium .COM domain for language technology, offered for acquisition',
}

export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
  type = 'website',
}: {
  title: string
  description: string
  path: string
  noIndex?: boolean
  type?: 'website' | 'article'
}): Metadata {
  const fullTitle = `${title} | ${site.name}`
  const url = absoluteUrl(path)

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: site.locale,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: ['/og'],
    },
    ...(noIndex
      ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } }
      : {}),
  }
}

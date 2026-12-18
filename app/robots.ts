import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://langzio.com/sitemap.xml',
    host: 'https://langzio.com',
  }
}

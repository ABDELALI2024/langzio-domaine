import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const siteUrl = 'https://langzio.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Langzio.com – Premium LanguageTech & AI Translation Domain for Sale',
  description: 'Acquire Langzio.com, a premium .COM domain for AI translation, language learning, multilingual communication, LanguageTech and EdTech businesses.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Langzio.com – A New Language for Global Innovation',
    description: 'A distinctive .COM identity for language learning, AI translation and global communication. Inquire about acquiring Langzio.com.',
    siteName: 'Langzio.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Langzio.com – Premium LanguageTech Domain',
    description: 'A distinctive .COM identity for language learning, AI translation and global communication.',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#071426',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

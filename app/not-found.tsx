import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you were looking for could not be found on Langzio.com.',
  alternates: { canonical: null },
}

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="section-shell subpage">
        <header className="page-hero">
          <p className="eyebrow section-eyebrow">404 — NOT FOUND</p>
          <h1>This page does not exist</h1>
          <p className="page-lead">
            The page you were looking for could not be found. Return to the homepage or explore the
            Langzio.com domain profile, guides and FAQ.
          </p>
        </header>
        <div className="related-grid">
          <Link href="/" className="related-card">
            <strong>Home</strong>
            <p>The Langzio.com domain overview and acquisition inquiry.</p>
          </Link>
          <Link href="/domain" className="related-card">
            <strong>Domain profile</strong>
            <p>Facts about the domain, the name and acquisition status.</p>
          </Link>
          <Link href="/guides" className="related-card">
            <strong>Guides</strong>
            <p>Naming and acquisition guides for language technology domains.</p>
          </Link>
          <Link href="/faq" className="related-card">
            <strong>FAQ</strong>
            <p>Answers to common questions about Langzio.com.</p>
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

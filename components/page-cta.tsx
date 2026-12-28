import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { acquisitionMailto, offerMailto, site } from '@/lib/site'
import { EscrowNote } from '@/components/escrow-note'

export function PageCta({
  title,
  text = 'Interested in acquiring this domain for your next language technology, AI translation or education product?',
}: {
  title?: ReactNode
  text?: string
}) {
  return (
    <section className="acquisition-section" aria-labelledby="page-cta-title">
      <div className="section-shell acquisition-inner">
        <div className="acquisition-copy">
          <p className="eyebrow">
            <span className="live-dot" /> A DISTINCTIVE DIGITAL ASSET
          </p>
          <h2 id="page-cta-title">{title ?? <>Own <span>Langzio.com</span></>}</h2>
          <p>{text}</p>
          <p>{site.acquisition.note}</p>
        </div>
        <div className="acquisition-action">
          <a
            className="button button-light"
            href={acquisitionMailto()}
            aria-label="Acquire this domain — email the domain owner"
          >
            Acquire this domain
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <a
            className="button button-outline-light"
            href={offerMailto()}
            aria-label="Make an offer — email the domain owner"
          >
            Make an offer
          </a>
          <EscrowNote />
          <span>Inquire directly with the owner.</span>
        </div>
        <span className="acquisition-watermark" aria-hidden="true">
          L
        </span>
      </div>
    </section>
  )
}

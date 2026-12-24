import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getGuidePath } from '@/lib/content/guides'
import type { Guide } from '@/lib/content/types'

export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link href={getGuidePath(guide.slug)} className="guide-card">
      <span className="guide-card-cat">{guide.category}</span>
      <h3>{guide.title}</h3>
      <p>{guide.description}</p>
      <span className="guide-card-more">
        Read guide <ArrowRight size={14} aria-hidden="true" />
      </span>
    </Link>
  )
}

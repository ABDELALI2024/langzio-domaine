import Link from 'next/link'
import type { ReactNode } from 'react'

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g

/**
 * Renders plain content strings that may contain simple [label](/path) links.
 */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null
  let key = 0

  LINK_PATTERN.lastIndex = 0
  while ((match = LINK_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index))
    const label = match[1]
    const href = match[2]
    parts.push(
      href.startsWith('/') || href.startsWith('#') ? (
        <Link key={key++} href={href}>
          {label}
        </Link>
      ) : (
        <a key={key++} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ),
    )
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex))

  return <>{parts}</>
}

export function stripRichText(text: string) {
  return text.replace(LINK_PATTERN, '$1')
}

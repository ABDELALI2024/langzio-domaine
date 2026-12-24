import { RichText } from '@/components/rich-text'

export type QaItem = {
  id?: string
  question: string
  answer: string
}

/**
 * Always-visible question-and-answer list for answer engines and readers.
 * Each question is a real heading so the answer can be extracted directly.
 */
export function QaList({ items, headingLevel = 2 }: { items: QaItem[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <div className="qa-list">
      {items.map((item) => (
        <article className="qa-item" key={item.question} id={item.id}>
          <Heading>{item.question}</Heading>
          <p>
            <RichText text={item.answer} />
          </p>
        </article>
      ))}
    </div>
  )
}

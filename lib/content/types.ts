export type ContentBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'callout'; title?: string; text: string }

export type GuideSection = {
  id: string
  heading: string
  blocks: ContentBlock[]
}

export type GuideFaq = {
  question: string
  answer: string
}

export type Guide = {
  slug: string
  title: string
  metaTitle: string
  description: string
  category: string
  updated: string
  intro: string[]
  takeaways: string[]
  sections: GuideSection[]
  faqs?: GuideFaq[]
  related: string[]
}

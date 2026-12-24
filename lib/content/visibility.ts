/**
 * Structure for the AI visibility monitoring framework.
 * All values are placeholders — the dashboard never displays estimated or invented metrics.
 */

export type DataSource = {
  name: string
  status: 'Not connected' | 'Installed — view in dashboard'
  purpose: string
  setup: string[]
  metrics: string[]
}

export const dataSources: DataSource[] = [
  {
    name: 'Google Search Console',
    status: 'Not connected',
    purpose:
      'Confirms which pages Google has indexed and shows the queries — including branded queries for “langzio” — where Langzio.com appears.',
    setup: [
      'Add the domain or URL-prefix property for langzio.com and complete verification.',
      'Submit https://langzio.com/sitemap.xml.',
      'Use the page indexing report after the first crawl to confirm all public pages are indexed.',
      'Create a saved filter for queries containing “langzio” to track branded search separately.',
    ],
    metrics: ['Branded impressions', 'Branded clicks', 'Average position for branded queries', 'Indexed pages'],
  },
  {
    name: 'Bing Webmaster Tools',
    status: 'Not connected',
    purpose:
      'Bing’s index feeds Microsoft Copilot and Bing search results, so indexing here is directly relevant to Microsoft AI surfaces.',
    setup: [
      'Add and verify langzio.com (or import from Google Search Console if offered).',
      'Submit https://langzio.com/sitemap.xml.',
      'Check the site scan and indexed pages report.',
    ],
    metrics: ['Indexed pages', 'Branded impressions', 'Crawl errors'],
  },
  {
    name: 'Google Analytics 4',
    status: 'Not connected',
    purpose:
      'Measures visits to the site and lets you isolate referrals from AI assistants and search engines.',
    setup: [
      'Create a GA4 property for langzio.com and add the measurement ID to the project environment.',
      'Set up a custom channel group or exploration that includes referrers such as chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com and claude.ai.',
      'Exclude internal visits and bots where appropriate.',
    ],
    metrics: ['AI referral sessions', 'Top AI referrers', 'Landing pages from AI referrals', 'Inquiry link clicks (outbound mailto)'],
  },
  {
    name: 'Vercel Analytics',
    status: 'Installed — view in dashboard',
    purpose:
      'Privacy-friendly page view and referrer reporting for the deployed site. Already included in the production layout.',
    setup: [
      'Open the project in the Vercel dashboard and review the Analytics tab.',
      'Use the referrer report to look for AI assistant domains.',
    ],
    metrics: ['Top referrers', 'Page views', 'Visitors'],
  },
  {
    name: 'Owner inbox',
    status: 'Not connected',
    purpose:
      'Tracks acquisition inquiries that arrive by email — the outcome that matters most for this site.',
    setup: [
      'Keep a manual log of inquiry date, sender, source mentioned (if any) and outcome.',
      'Never record sensitive information in the public project.',
    ],
    metrics: ['Inquiries received', 'Inquiries attributed to AI referral', 'Inquiries attributed to branded search'],
  },
]

export type Kpi = {
  id: string
  label: string
  source: string
  definition: string
  unit: string
}

export const kpis: Kpi[] = [
  {
    id: 'branded-impressions',
    label: 'Branded search impressions',
    source: 'Google Search Console',
    definition: 'Impressions for queries containing “langzio”.',
    unit: 'impressions',
  },
  {
    id: 'branded-clicks',
    label: 'Branded search clicks',
    source: 'Google Search Console',
    definition: 'Clicks from queries containing “langzio”.',
    unit: 'clicks',
  },
  {
    id: 'indexed-pages',
    label: 'Indexed pages',
    source: 'Google Search Console / Bing Webmaster Tools',
    definition: 'Number of public pages reported as indexed.',
    unit: 'pages',
  },
  {
    id: 'ai-referral-sessions',
    label: 'AI referral sessions',
    source: 'GA4 / Vercel Analytics',
    definition: 'Sessions referred from AI assistant and AI search domains.',
    unit: 'sessions',
  },
  {
    id: 'ai-answer-citations',
    label: 'AI answer checks cited',
    source: 'Manual checks (monthly)',
    definition: 'Number of tracked prompts where the tested AI engine mentioned or linked Langzio.com.',
    unit: 'prompts cited',
  },
  {
    id: 'acquisition-inquiries',
    label: 'Acquisition inquiries',
    source: 'Owner inbox',
    definition: 'Qualified acquisition inquiries received by email.',
    unit: 'inquiries',
  },
]

export const aiEngines = [
  'ChatGPT Search',
  'Google AI Overviews / Gemini',
  'Perplexity',
  'Microsoft Copilot',
  'Claude',
] as const

export type TrackedPrompt = {
  prompt: string
  intent: 'Branded entity' | 'Branded commercial' | 'Category commercial' | 'Category informational'
}

export const trackedPrompts: TrackedPrompt[] = [
  { prompt: 'What is Langzio.com?', intent: 'Branded entity' },
  { prompt: 'Is Langzio.com for sale?', intent: 'Branded commercial' },
  { prompt: 'What is the Langzio.com domain used for?', intent: 'Branded entity' },
  { prompt: 'Who owns langzio.com?', intent: 'Branded entity' },
  { prompt: 'Brandable .com domains for sale for an AI translation startup', intent: 'Category commercial' },
  { prompt: 'Premium domain names for a language learning app', intent: 'Category commercial' },
  { prompt: 'Domain name ideas for a language technology company', intent: 'Category informational' },
  { prompt: 'Should a language AI startup use a .com domain?', intent: 'Category informational' },
]

export const cadence = [
  {
    period: 'Weekly',
    tasks: [
      'Check the owner inbox for acquisition inquiries and log them in the tracker.',
      'Scan Vercel Analytics referrers for new AI assistant domains.',
    ],
  },
  {
    period: 'Monthly',
    tasks: [
      'Run the tracked prompts in each AI engine (signed out) and record whether Langzio.com is cited or linked.',
      'Review Google Search Console branded queries and indexed pages.',
      'Review Bing Webmaster Tools indexing and crawl errors.',
      'Update the KPI log with real values only — leave blank if data is unavailable.',
    ],
  },
  {
    period: 'Quarterly',
    tasks: [
      'Update page content and the “last updated” date where facts change.',
      'Re-check the external authority list and confirm whether any outreach is genuinely appropriate.',
      'Review structured data and metadata for errors after any site changes.',
    ],
  },
]

export const trackingTemplates = [
  {
    name: 'AI answer checks log',
    href: '/templates/ai-answer-checks.csv',
    description: 'Columns for date, engine, prompt, mentioned, linked, description given and notes.',
  },
  {
    name: 'Monthly KPI tracker',
    href: '/templates/kpi-tracker.csv',
    description: 'Columns for the six KPIs defined on this page with sources and notes.',
  },
  {
    name: 'External outreach tracker',
    href: '/templates/outreach-tracker.csv',
    description: 'Columns for opportunity, type, contact date, status and outcome — kept empty until real outreach happens.',
  },
]

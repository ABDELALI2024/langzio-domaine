/**
 * A prepared list of legitimate external-authority opportunities for the domain owner.
 *
 * IMPORTANT: This is a planning list only. Nothing here has been contacted, submitted,
 * published or agreed. Do not describe any of these as a listing, partnership, backlink
 * or mention until it actually exists and can be verified.
 */

export type Opportunity = {
  name: string
  type: 'Marketplace' | 'Community' | 'Publication' | 'Podcast' | 'Directory'
  contribution: string
  fit: string
  status: string
  /** Whether the opportunity requires a live product rather than only a domain for sale. */
  requiresProduct?: boolean
}

export const opportunities: Opportunity[] = [
  {
    name: 'Sedo',
    type: 'Marketplace',
    contribution: 'Domain marketplace listing',
    fit: 'Large aftermarket marketplace used by domain buyers. List the domain with a clear price or make-offer option and verify current fees first.',
    status: 'Not listed — plan only',
  },
  {
    name: 'Afternic',
    type: 'Marketplace',
    contribution: 'Domain marketplace listing',
    fit: 'Aftermarket listing with escrow-backed purchase flow and a partner network. Confirm commission and listing terms before publishing.',
    status: 'Not listed — plan only',
  },
  {
    name: 'Dan.com',
    type: 'Marketplace',
    contribution: 'Domain marketplace listing',
    fit: 'Marketplace checkout experience with optional payment plans. Verify current fees and transfer handling.',
    status: 'Not listed — plan only',
  },
  {
    name: 'NamePros',
    type: 'Community',
    contribution: 'Forum participation and marketplace post',
    fit: 'Domain investor community. Contribute useful posts first and follow the marketplace rules before listing.',
    status: 'Not contacted — plan only',
  },
  {
    name: 'r/domains',
    type: 'Community',
    contribution: 'Community discussion participation',
    fit: 'Reddit community for domain buyers and sellers. Read and respect each subreddit’s self-promotion rules; no unsolicited spam.',
    status: 'Not contacted — plan only',
  },
  {
    name: 'Domain Name Wire',
    type: 'Publication',
    contribution: 'News tip or podcast pitch',
    fit: 'Domain industry publication and podcast. Only pitch a genuine story, such as a notable completed sale — not a routine listing.',
    status: 'Not contacted — plan only',
  },
  {
    name: 'DNJournal',
    type: 'Publication',
    contribution: 'Completed-sale report submission',
    fit: 'Publishes domain sales reports. Only relevant after a real, completed sale that both parties are willing to share.',
    status: 'Not submitted — plan only',
  },
  {
    name: 'Slator',
    type: 'Publication',
    contribution: 'News tip, article pitch or podcast guest pitch',
    fit: 'Language industry news and research. A useful angle could be naming and branding for language AI companies — based on real insight, not promotion.',
    status: 'Not contacted — plan only',
  },
  {
    name: 'MultiLingual Media',
    type: 'Publication',
    contribution: 'Contributed article pitch',
    fit: 'Language and localization industry publication. Pitch an educational article on branding or domain strategy for global products.',
    status: 'Not contacted — plan only',
  },
  {
    name: 'Nimdzi Insights',
    type: 'Publication',
    contribution: 'Research or article pitch',
    fit: 'Language industry research and advisory. Pitch original analysis rather than a domain advert.',
    status: 'Not contacted — plan only',
  },
  {
    name: 'Language Magazine',
    type: 'Publication',
    contribution: 'Article pitch for language educators',
    fit: 'Language education publication. An educational angle on choosing names for learning products may fit its readership.',
    status: 'Not contacted — plan only',
  },
  {
    name: 'EdSurge',
    type: 'Publication',
    contribution: 'Article pitch (education technology)',
    fit: 'Education technology publication. Relevant only if a genuine learning product is later built and launched on the domain.',
    status: 'Not contacted — plan only',
    requiresProduct: true,
  },
  {
    name: 'Indie Hackers',
    type: 'Community',
    contribution: 'Build-in-public post or launch story',
    fit: 'Founder community. Becomes relevant when a real product is launched on the domain and there is an honest story to share.',
    status: 'Not contacted — plan only',
    requiresProduct: true,
  },
  {
    name: 'Hacker News (Show HN)',
    type: 'Community',
    contribution: 'Show HN post',
    fit: 'Technical community. Only appropriate for a working product or useful tool — not for a domain for sale.',
    status: 'Not contacted — plan only',
    requiresProduct: true,
  },
  {
    name: 'BetaList',
    type: 'Directory',
    contribution: 'Startup launch submission',
    fit: 'Directory of new products. Requires a real product with a working website.',
    status: 'Not submitted — plan only',
    requiresProduct: true,
  },
]

export const authorityNote =
  'This list is a preparation exercise only. None of these organisations has been contacted, and nothing has been listed, submitted, published or agreed. No backlinks, reviews, press mentions, listings or partnerships exist yet. Always confirm each outlet’s current submission guidelines and community rules before any outreach, and never pay for or fabricate coverage.'

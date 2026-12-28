import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  BrainCircuit,
  Check,
  Globe2,
  Languages,
  MessageCircleMore,
  Network,
  PanelsTopLeft,
  Sparkles,
} from 'lucide-react'
import { homeFaqs } from '@/lib/faqs'
import { acquisitionMailto, inquiryMailto, offerMailto, site } from '@/lib/site'
import { useCases, type UseCaseIcon } from '@/lib/content/use-cases'
import { EscrowNote } from '@/components/escrow-note'

const benefits = [
  { title: 'Memorable identity', description: 'A distinctive, easy-to-brand name for a modern international technology company.' },
  { title: 'LanguageTech relevance', description: 'A natural fit for language learning, translation and multilingual communication.' },
  { title: 'AI-friendly positioning', description: 'Well suited to intelligent translators, conversational assistants and language apps.' },
  { title: 'Global potential', description: 'A versatile .COM identity for products designed to reach multilingual audiences.' },
  { title: 'Startup-ready flexibility', description: 'Room to grow across language-related markets, from B2C apps to B2B software.' },
  { title: 'A premium digital asset', description: 'A focused brand opportunity in the expanding language technology landscape.' },
]

const resources = [
  {
    index: '01',
    href: '/domain',
    title: 'Domain profile',
    description:
      'A complete fact sheet: what Langzio.com is, what the name communicates, who it fits and how acquisition works.',
  },
  {
    index: '02',
    href: '/use-cases',
    title: 'Use cases',
    description:
      'Six potential directions — from AI translation to language learning, localization and education technology.',
  },
  {
    index: '03',
    href: '/guides',
    title: 'Guides',
    description:
      'Practical guides to naming and buying a domain for language technology and education products.',
  },
  {
    index: '04',
    href: '/glossary',
    title: 'Glossary',
    description:
      'Clear definitions of AI translation, localization, large language models and domain-name terms.',
  },
]

const iconMap: Record<UseCaseIcon, typeof Languages> = {
  languages: Languages,
  book: BookOpenText,
  panel: PanelsTopLeft,
  chat: MessageCircleMore,
  network: Network,
  sparkles: Sparkles,
}

const mailLink = (label: string, className: string, href: string, icon = true) => (
  <a className={className} href={href} aria-label={`${label} — email the domain owner`}>
    {label}
    {icon && <ArrowUpRight aria-hidden="true" size={16} />}
  </a>
)

function HeroArtwork() {
  return (
    <div className="hero-art" aria-label="Illustration of languages connected across a global communication network" role="img">
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-center"><Globe2 size={58} strokeWidth={1.15} /><span>WORLDWIDE<br />BY DESIGN</span></div>
      <div className="language-chip chip-en"><span className="chip-dot" />Hello <small>EN</small></div>
      <div className="language-chip chip-fr">Bonjour <small>FR</small></div>
      <div className="language-chip chip-ja">こんにちは <small>JP</small></div>
      <div className="language-chip chip-es">Hola <small>ES</small></div>
      <div className="language-chip chip-ar">مرحبا <small>AR</small></div>
      <div className="art-caption"><span className="caption-line" />LANGUAGE HAS NO BORDERS</div>
      <div className="art-index">01 — 05</div>
    </div>
  )
}

export function DomainSite() {
  return (
    <>
      <section className="hero section-shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> PREMIUM DOMAIN FOR SALE</div>
          <p className="hero-kicker">A new language for global innovation.</p>
          <h1 id="hero-title">Langzio<span className="title-dot">.</span><span className="title-com">com</span></h1>
          <h2>One name.<br /><span>A world of languages.</span></h2>
          <p className="hero-description">A distinctive digital identity for the next generation of language learning, AI translation and global communication.</p>
          <div className="hero-cta-group">
            <div className="hero-actions">
              {mailLink('Acquire this domain', 'button button-primary', acquisitionMailto())}
              {mailLink('Make an offer', 'button button-secondary', offerMailto(), false)}
            </div>
            <EscrowNote />
          </div>
          <a className="scroll-cue" href="#opportunity"><span className="scroll-icon"><ArrowDown size={14} /></span> DISCOVER THE OPPORTUNITY</a>
        </div>
        <HeroArtwork />
        <span className="hero-coordinate coordinate-top">40° 42′ N&nbsp; / &nbsp;73° 56′ W</span>
      </section>

      <div className="signal-strip" aria-label="Potential markets">
        <div className="signal-inner"><span>BUILT FOR WHAT&apos;S NEXT</span><i />LANGUAGETECH<i />ARTIFICIAL INTELLIGENCE<i />GLOBAL COMMUNICATION<i />DIGITAL EDUCATION</div>
      </div>

      <section className="section-shell opportunity-section" id="opportunity">
        <div className="section-heading">
          <p className="eyebrow section-eyebrow">THE NAME, IN CONTEXT</p>
          <h2>A global brand starts<br />with a <span>powerful name.</span></h2>
          <p className="section-intro">Langzio.com brings a modern, language-forward identity to a broad landscape of technology and education.</p>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit, index) => (
            <article className="benefit-item" key={benefit.title}>
              <span className="benefit-index">{String(index + 1).padStart(2, '0')}</span>
              <div><h3>{benefit.title}</h3><p>{benefit.description}</p></div>
              <Check size={15} className="benefit-check" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="industries-section" id="industries">
        <div className="section-shell">
          <div className="industries-heading">
            <div><p className="eyebrow section-eyebrow">POSSIBLE DIRECTIONS</p><h2>Made for a world<br />that <span>speaks many.</span></h2></div>
            <p>One name. Many possible futures. Explore where Langzio.com could take a language-focused business.</p>
          </div>
          <div className="industry-grid">
            {useCases.map((item, index) => {
              const Icon = iconMap[item.icon]
              return (
                <article className="industry-card" key={item.id}>
                  <div className="industry-card-top"><span className="industry-icon"><Icon size={19} strokeWidth={1.7} /></span><span className="industry-arrow" aria-hidden="true"><ArrowUpRight size={16} /></span></div>
                  <span className="industry-index">0{index + 1} / 06</span>
                  <h3>{item.title}</h3><p>{item.summary}</p>
                </article>
              )
            })}
          </div>
          <p className="possibility-note"><span>*</span> These are potential applications for the domain name, not existing products, services or businesses included in the sale. <Link href="/use-cases">Explore the use cases in detail</Link>.</p>
        </div>
      </section>

      <section className="buyer-section section-shell">
        <div className="buyer-visual" aria-hidden="true">
          <div className="buyer-ring ring-a" /><div className="buyer-ring ring-b" />
          <div className="buyer-center"><BrainCircuit size={43} strokeWidth={1.2} /><span>LANG<br />+ AI</span></div>
          <span className="buyer-node node-one">01001</span><span className="buyer-node node-two">A → あ</span><span className="buyer-node node-three">Aa</span>
        </div>
        <div className="buyer-copy">
          <p className="eyebrow section-eyebrow">FOR BUILDERS OF WHAT&apos;S NEXT</p>
          <h2>Building the future<br />of language <span>technology?</span></h2>
          <p>Every great global product needs a memorable name. Langzio.com offers a distinctive branding opportunity for teams developing AI translation, multilingual communication, language learning and intelligent language solutions.</p>
          <div className="buyer-tags"><span>Founders &amp; CEOs</span><span>Product leaders</span><span>LanguageTech teams</span><span>Strategic buyers</span></div>
          {mailLink('Explore acquisition opportunity', 'text-link', inquiryMailto())}
        </div>
      </section>

      <section className="acquisition-section" id="acquire">
        <div className="section-shell acquisition-inner">
          <div className="acquisition-copy"><p className="eyebrow"><span className="live-dot" /> A DISTINCTIVE DIGITAL ASSET</p><h2>Own <span>Langzio.com</span></h2><p>Looking for a distinctive domain for your next AI translation platform, language learning startup or multilingual technology business?</p><p>Langzio.com is offered for acquisition, subject to confirmation by the domain owner.</p></div>
          <div className="acquisition-action">{mailLink('Acquire this domain', 'button button-light', acquisitionMailto())}{mailLink('Make an offer', 'button button-outline-light', offerMailto(), false)}<EscrowNote /><span>No asking price displayed. Inquire directly with the owner.</span></div>
          <span className="acquisition-watermark" aria-hidden="true">L</span>
        </div>
      </section>

      <section className="faq-section section-shell" id="faq">
        <div className="faq-intro"><p className="eyebrow section-eyebrow">GOOD TO KNOW</p><h2>Questions, <span>answered.</span></h2><p>Clear information for teams considering Langzio.com.</p><Link className="faq-all-link" href="/faq">See all questions <ArrowRight size={14} aria-hidden="true" /></Link></div>
        <div className="faq-list">
          {homeFaqs.map((faq) => <details className="faq-item" key={faq.id}><summary>{faq.question}<span className="faq-plus" aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}
        </div>
      </section>

      <section className="resource-section" id="resources" aria-labelledby="resources-title">
        <div className="section-shell">
          <div className="resource-heading">
            <div>
              <p className="eyebrow section-eyebrow">RESOURCES</p>
              <h2 id="resources-title">Understand the domain <span>in depth.</span></h2>
            </div>
            <p>Fact sheet, naming guides and plain-language definitions for teams evaluating Langzio.com.</p>
          </div>
          <div className="resource-grid">
            {resources.map((resource) => (
              <Link href={resource.href} className="resource-card" key={resource.href}>
                <span className="resource-index">{resource.index}</span>
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <span className="resource-more">Explore <ArrowRight size={14} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-shell contact-inner">
          <div><p className="eyebrow">START A CONVERSATION</p><h2>Every global idea<br />begins <span>somewhere.</span></h2><p>Interested in acquiring Langzio.com? Contact the domain owner to discuss current availability, acquisition terms and the transfer process.</p></div>
          <div className="contact-card"><span className="contact-label">DOMAIN ACQUISITION INQUIRIES</span><a className="contact-email" href={`mailto:${site.email}`}>{site.email}<ArrowUpRight size={16} /></a><div className="contact-rule" />{mailLink('Discuss a purchase', 'button button-primary', inquiryMailto())}</div>
        </div>
      </section>
    </>
  )
}

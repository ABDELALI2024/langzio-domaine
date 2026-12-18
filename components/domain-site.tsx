'use client'

import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BookOpenText,
  BrainCircuit,
  Check,
  Globe2,
  Languages,
  Menu,
  MessageCircleMore,
  Network,
  PanelsTopLeft,
  Sparkles,
  X,
} from 'lucide-react'

const mailto =
  'mailto:abdelali.domains@gmail.com?subject=Langzio.com%20Acquisition%20Inquiry&body=Hello%2C%0A%0AI%20am%20interested%20in%20acquiring%20Langzio.com.%0A%0APlease%20provide%20further%20information%20about%20its%20availability%20and%20acquisition%20terms.%0A%0ABest%20regards%2C'

const opportunities = [
  { icon: Languages, title: 'AI translation', description: 'AI-powered translation, intelligent translators and multilingual content solutions.' },
  { icon: BookOpenText, title: 'Language learning', description: 'Digital courses, vocabulary apps, pronunciation tools and interactive learning.' },
  { icon: PanelsTopLeft, title: 'LanguageTech SaaS', description: 'Cloud platforms and multilingual software services built to scale.' },
  { icon: MessageCircleMore, title: 'Conversational AI', description: 'Language-practice applications, AI assistants and intelligent communication.' },
  { icon: Network, title: 'Localization technology', description: 'Website localization, multilingual content and global digital experiences.' },
  { icon: Sparkles, title: 'EdTech & education', description: 'Online language education and personalized digital learning platforms.' },
]

const benefits = [
  { title: 'Memorable identity', description: 'A distinctive, easy-to-brand name for a modern international technology company.' },
  { title: 'LanguageTech relevance', description: 'A natural fit for language learning, translation and multilingual communication.' },
  { title: 'AI-friendly positioning', description: 'Well suited to intelligent translators, conversational assistants and language apps.' },
  { title: 'Global potential', description: 'A versatile .COM identity for products designed to reach multilingual audiences.' },
  { title: 'Startup-ready flexibility', description: 'Room to grow across language-related markets, from B2C apps to B2B software.' },
  { title: 'A premium digital asset', description: 'A focused brand opportunity in the expanding language technology landscape.' },
]

const faqs = [
  ['What is Langzio.com?', 'Langzio.com is a .COM domain name offered for acquisition, with potential applications in language technology, AI translation, language learning and multilingual communication.'],
  ['Who could use Langzio.com?', 'AI translation startups, language learning companies, LanguageTech platforms, conversational AI businesses, localization software providers and multilingual SaaS companies could consider the name.'],
  ['Is Langzio.com suitable for an AI translation platform?', 'Its short, modern and language-oriented identity makes it a potential brand for AI translation and intelligent multilingual communication products.'],
  ['Could Langzio.com be used for a language learning application?', 'It could be considered for language learning applications, pronunciation tools, vocabulary platforms and interactive digital education.'],
  ['Is Langzio.com suitable for international businesses?', 'The .COM extension and brandable name make it suitable for consideration by companies targeting international and multilingual audiences.'],
  ['Is Langzio.com available for acquisition?', 'The domain is offered for sale. Contact the owner to confirm current availability and acquisition terms.'],
  ['How can I acquire Langzio.com?', 'Contact the domain owner directly at abdelali.domains@gmail.com to discuss a potential acquisition.'],
]

const mailLink = (label: string, className: string, icon = true) => (
  <a className={className} href={mailto} aria-label={`${label} — email the domain owner`}>
    {label}
    {icon && <ArrowUpRight aria-hidden="true" size={16} />}
  </a>
)

function Brand() {
  return (
    <a href="#top" className="brand" aria-label="Langzio.com home">
      <span className="brand-mark" aria-hidden="true"><AudioLines size={19} /></span>
      <span>langzio<span className="brand-dot">.</span></span>
    </a>
  )
}

function HeroArtwork() {
  return (
    <div className="hero-art" aria-label="Illustration of languages connected across a global communication network" role="img">
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-center"><Globe2 size={58} strokeWidth={1.15} /><span>WORLDWIDE<br />BY DESIGN</span></div>
      <div className="language-chip chip-en"><span className="chip-dot" />Hello <small>EN</small></div>
      <div className="language-chip chip-fr">Bonjour <small>FR</small></div>
      <div className="language-chip chip-ja">Konnichiwa <small>JP</small></div>
      <div className="language-chip chip-es">Hola <small>ES</small></div>
      <div className="language-chip chip-ar">Marhaba <small>AR</small></div>
      <div className="art-caption"><span className="caption-line" />LANGUAGE HAS NO BORDERS</div>
      <div className="art-index">01 — 05</div>
    </div>
  )
}

export function DomainSite() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main id="top">
      <header className="site-header">
        <div className="nav-wrap">
          <Brand />
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`main-nav${menuOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
            <a href="#opportunity" onClick={() => setMenuOpen(false)}>The opportunity</a>
            <a href="#industries" onClick={() => setMenuOpen(false)}>Industries</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
            {mailLink('Make an inquiry', 'nav-cta')}
          </nav>
        </div>
      </header>

      <section className="hero section-shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> PREMIUM DOMAIN FOR SALE</div>
          <p className="hero-kicker">A new language for global innovation.</p>
          <h1 id="hero-title">Langzio<span className="title-dot">.</span><span className="title-com">com</span></h1>
          <h2>One name.<br /><span>A world of languages.</span></h2>
          <p className="hero-description">A distinctive digital identity for the next generation of language learning, AI translation and global communication.</p>
          <div className="hero-actions">
            {mailLink('Acquire this domain', 'button button-primary')}
            {mailLink('Make an offer', 'button button-secondary', false)}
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
            {opportunities.map(({ icon: Icon, title, description }, index) => (
              <article className="industry-card" key={title}>
                <div className="industry-card-top"><span className="industry-icon"><Icon size={19} strokeWidth={1.7} /></span><span className="industry-arrow" aria-hidden="true"><ArrowUpRight size={16} /></span></div>
                <span className="industry-index">0{index + 1} / 06</span>
                <h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
          <p className="possibility-note"><span>*</span> These are potential applications for the domain name, not existing products, services or businesses included in the sale.</p>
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
          <div className="buyer-tags"><span>Founders & CEOs</span><span>Product leaders</span><span>LanguageTech teams</span><span>Strategic buyers</span></div>
          {mailLink('Explore acquisition opportunity', 'text-link')}
        </div>
      </section>

      <section className="acquisition-section" id="acquire">
        <div className="section-shell acquisition-inner">
          <div className="acquisition-copy"><p className="eyebrow"><span className="live-dot" /> A DISTINCTIVE DIGITAL ASSET</p><h2>Own <span>Langzio.com</span></h2><p>Looking for a distinctive domain for your next AI translation platform, language learning startup or multilingual technology business?</p><p>Langzio.com is offered for acquisition, subject to confirmation by the domain owner.</p></div>
          <div className="acquisition-action">{mailLink('Acquire this domain', 'button button-light')}{mailLink('Make an offer', 'button button-outline-light', false)}<span>No asking price displayed. Inquire directly with the owner.</span></div>
          <span className="acquisition-watermark" aria-hidden="true">L</span>
        </div>
      </section>

      <section className="faq-section section-shell" id="faq">
        <div className="faq-intro"><p className="eyebrow section-eyebrow">GOOD TO KNOW</p><h2>Questions, <span>answered.</span></h2><p>Clear information for teams considering Langzio.com.</p></div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<span className="faq-plus" aria-hidden="true" /></summary><p>{answer}</p></details>)}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-shell contact-inner">
          <div><p className="eyebrow">START A CONVERSATION</p><h2>Every global idea<br />begins <span>somewhere.</span></h2><p>Interested in acquiring Langzio.com? Contact the domain owner to discuss current availability, acquisition terms and the transfer process.</p></div>
          <div className="contact-card"><span className="contact-label">DOMAIN ACQUISITION INQUIRIES</span><a className="contact-email" href="mailto:abdelali.domains@gmail.com">abdelali.domains@gmail.com<ArrowUpRight size={16} /></a><div className="contact-rule" />{mailLink('Discuss a purchase', 'button button-primary')}</div>
        </div>
      </section>

      <footer className="site-footer"><div className="section-shell footer-inner"><Brand /><p>Langzio.com is a domain name offered for acquisition. No operating business, software or services are included.</p><span>© {new Date().getFullYear()} LANGZIO.COM</span></div></footer>
    </main>
  )
}

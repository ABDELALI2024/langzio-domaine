'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, AudioLines, Menu, X } from 'lucide-react'
import { inquiryMailto, primaryNav } from '@/lib/site'

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Langzio.com home">
      <span className="brand-mark" aria-hidden="true">
        <AudioLines size={19} />
      </span>
      <span>
        langzio<span className="brand-dot">.</span>
      </span>
    </Link>
  )
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          id="primary-navigation"
          className={`main-nav${menuOpen ? ' nav-open' : ''}`}
          aria-label="Main navigation"
        >
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <a
            className="nav-cta"
            href={inquiryMailto()}
            aria-label="Make an inquiry — email the domain owner"
            onClick={closeMenu}
          >
            Make an inquiry
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </nav>
      </div>
    </header>
  )
}

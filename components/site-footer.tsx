import Link from 'next/link'
import { footerNav, inquiryMailto, site } from '@/lib/site'
import { Brand } from '@/components/site-header'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <div className="footer-top">
          <Brand />
          <p>
            {site.name} is a domain name offered for acquisition. No operating business, software or
            services are included.
          </p>
          <span>© {new Date().getFullYear()} LANGZIO.COM</span>
        </div>
        <div className="footer-bottom">
          <nav className="footer-links" aria-label="Site resources">
            {footerNav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <a className="footer-mail" href={inquiryMailto()}>
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  )
}

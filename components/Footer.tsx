import Link from 'next/link'
import { BrandIcon, BRAND_LABELS } from './Brands'
import { getContent } from '@/cms/store'
import { waLink } from './WhatsApp'

const SOCIAL = ['facebook', 'instagram', 'linkedin', 'x', 'youtube'] as const

export default function Footer() {
  const { site, services } = getContent()
  const social = SOCIAL.filter((k) => site.social[k])
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo"><b>{site.logoMark}</b><small>{site.logoSub}</small></Link>
            <p className="footer-desc">{site.footerText}</p>
            {social.length > 0 && (
              <div className="social">
                {social.map((k) => <a key={k} href={site.social[k]} target="_blank" rel="noopener noreferrer" aria-label={BRAND_LABELS[k]}><BrandIcon name={k} size={17} /></a>)}
              </div>
            )}
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/market', 'Market'], ['/projects', 'Projects'], ['/contact', 'Contact'], ['/quote', 'Get a Quote']].map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
          </div>
          <div className="footer-links">
            <h4>Services</h4>
            {services.items.slice(0, 7).map((s) => <Link key={s.title} href="/services">{s.title}</Link>)}
          </div>
          <div>
            <h4>Contact Us</h4>
            <div className="footer-contact">
              {site.email && <div><small>Email</small><a href={`mailto:${site.email}`}>{site.email}</a></div>}
              {site.phone && <div><small>Phone</small><a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}>{site.phone}</a></div>}
              {site.whatsapp && <div><small>WhatsApp</small><a href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer">{site.whatsapp}</a></div>}
              {site.address && <div><small>Address</small><span style={{ whiteSpace: 'pre-line' }}>{site.address}</span></div>}
              {site.hours && <div><small>Hours</small><span>{site.hours}</span></div>}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span>
          <span>{site.footerTagline}</span>
        </div>
      </div>
    </footer>
  )
}

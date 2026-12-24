'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, Mail, Phone, Clock } from 'lucide-react'

type Props = { logoMark: string; logoSub: string; email: string; phone: string; hours: string; cta: string; services: string[]; market: string[] }

export default function Header({ logoMark, logoSub, email, phone, hours, cta, services, market }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    fn(); window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  useEffect(() => { setOpen(false); setMenu(null) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setMenu(null) } }
    window.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc) }
  }, [open])

  const cur = (h: string): 'page' | undefined => (pathname === h ? 'page' : undefined)
  const drop = (id: string, label: string, href: string, items: [string, string][]) => (
    <div className="dropdown" onMouseEnter={() => setMenu(id)} onMouseLeave={() => setMenu(null)}>
      <button type="button" className="nav-link" aria-expanded={menu === id} aria-haspopup="true" onClick={() => setMenu(menu === id ? null : id)} aria-current={pathname.startsWith(href) ? 'page' : undefined}>
        {label} <ChevronDown size={14} aria-hidden />
      </button>
      {menu === id && (
        <div className="dropdown-menu">
          {items.map(([l, h]) => <Link key={l} href={h}>{l}</Link>)}
        </div>
      )}
    </div>
  )
  const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="topbar-info">
            {email && <a href={`mailto:${email}`} className="hide-xs"><Mail size={13} aria-hidden /> {email}</a>}
            {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}><Phone size={13} aria-hidden /> {phone}</a>}
            {hours && <span className="hide-sm"><Clock size={13} aria-hidden /> {hours}</span>}
          </div>
          <Link href="/quote" className="topbar-btn">Book Appointment</Link>
        </div>
      </div>
      <nav className={`nav${scrolled || open ? ' scrolled' : ''}`} aria-label="Main">
        <div className="container">
          <Link href="/" className="logo" aria-label={`${logoSub}, home`}><b>{logoMark}</b><small>{logoSub}</small></Link>
          <div className="nav-links">
            <Link href="/" className="nav-link" aria-current={cur('/')}>Home</Link>
            <Link href="/about" className="nav-link" aria-current={cur('/about')}>About Us</Link>
            {drop('services', 'Services', '/services', [['All services', '/services'], ...services.map((s) => [s, `/services#${slug(s)}`] as [string, string])])}
            {drop('market', 'Market', '/market', market.map((m) => [m, '/market'] as [string, string]))}
            <Link href="/projects" className="nav-link" aria-current={cur('/projects')}>Projects</Link>
            <Link href="/contact" className="nav-link" aria-current={cur('/contact')}>Contact</Link>
            <Link href="/quote" className="btn btn--primary nav-cta">{cta}</Link>
          </div>
          <button type="button" className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="mobile-menu">
          {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/market', 'Market'], ['/projects', 'Projects'], ['/contact', 'Contact']].map(([h, l]) => (
            <Link key={h} href={h} aria-current={cur(h)}>{l}</Link>
          ))}
          <Link href="/quote" className="btn btn--primary">{cta}</Link>
        </div>
      )}
    </>
  )
}

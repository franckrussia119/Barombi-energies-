'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [marketOpen, setMarketOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      {/* Top info bar */}
      <div className="top-bar">
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="mailto:info@barombienergies.com" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', fontFamily: 'Montserrat, sans-serif' }}>info@barombienergies.com</a>
          <a href="tel:+79502294642" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', fontFamily: 'Montserrat, sans-serif' }}>+7 950 229-46-42</a>
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', fontFamily: 'Montserrat, sans-serif' }}>Mon to Fri: 9am to 6pm</span>
        </div>
        <Link href="/quote" style={{ background: '#0ea5e9', color: 'white', padding: '0.2rem 1rem', fontSize: '0.72rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Book Appointment</Link>
      </div>

      {/* Main navbar */}
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: '1.6rem', color: 'white', letterSpacing: '-0.02em' }}>BEC<span style={{ color: '#0ea5e9', fontSize: '0.7rem', fontWeight: 600, display: 'block', letterSpacing: '0.1em', marginTop: '-4px' }}>BAROMBI ENERGIES</span></span>
          </Link>

          {/* Desktop nav */}
          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Link href="/" className="nav-link" style={{ color: '#38bdf8' }}>HOME</Link>
            <Link href="/about" className="nav-link">ABOUT US</Link>

            {/* Services dropdown */}
            <div style={{ position: 'relative' }} onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer' }} className="nav-link">SERVICES v</button>
              {servicesOpen && (
                <div style={{ position: 'absolute', top: '100%', left: 0, background: '#050f23', minWidth: '220px', boxShadow: '0 10px 40px rgba(0,0,0,0.4)', borderTop: '2px solid #0ea5e9', zIndex: 100 }}>
                  {[['Petroleum Products', '/services#petroleum'], ['Solar Energy', '/services#solar'], ['Domestic Gas', '/services#gas'], ['Electric Power', '/services#electric'], ['Energy Consulting', '/services#consulting'], ['Renewable Energy', '/services#renewable']].map(([label, href]) => (
                    <Link key={href} href={href} style={{ display: 'block', padding: '0.75rem 1.25rem', color: 'rgba(255,255,255,0.8)', fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.06)', transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#38bdf8')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.8)')}>{label}</Link>
                  ))}
                </div>
              )}
            </div>

            {/* Market dropdown */}
            <div style={{ position: 'relative' }} onMouseEnter={() => setMarketOpen(true)} onMouseLeave={() => setMarketOpen(false)}>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer' }} className="nav-link">MARKET v</button>
              {marketOpen && (
                <div style={{ position: 'absolute', top: '100%', left: 0, background: '#050f23', minWidth: '220px', boxShadow: '0 10px 40px rgba(0,0,0,0.4)', borderTop: '2px solid #0ea5e9', zIndex: 100 }}>
                  {['Power Market Prices', 'Optimised Energy Trading', 'Energy Market Forecast', 'Wholesale Energy Prices'].map(label => (
                    <Link key={label} href="/market" style={{ display: 'block', padding: '0.75rem 1.25rem', color: 'rgba(255,255,255,0.8)', fontFamily: 'Montserrat, sans-serif', fontSize: '0.8rem', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{label}</Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/projects" className="nav-link">PROJECTS</Link>
            <Link href="/contact" className="nav-link">CONTACT</Link>
            <Link href="/quote" className="get-quote-btn" style={{ marginLeft: '0.75rem' }}>GET QUOTE</Link>
          </div>

          {/* Mobile toggle */}
          <button className="mobile-toggle" onClick={() => setOpen(!open)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer' }}>
            <div style={{ width: 24, height: 2, background: 'white', marginBottom: 5 }} />
            <div style={{ width: 24, height: 2, background: 'white', marginBottom: 5 }} />
            <div style={{ width: 24, height: 2, background: 'white' }} />
          </button>
        </div>
      </nav>

      {open && (
        <div style={{ position: 'fixed', top: '106px', left: 0, right: 0, background: '#050f23', zIndex: 999, padding: '1rem 5%' }}>
          {[['/', 'HOME'], ['/about', 'ABOUT US'], ['/services', 'SERVICES'], ['/market', 'MARKET'], ['/projects', 'PROJECTS'], ['/contact', 'CONTACT'], ['/quote', 'GET QUOTE']].map(([h, l]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} style={{ display: 'block', padding: '0.75rem 0', color: 'white', fontFamily: 'Montserrat, sans-serif', fontSize: '0.85rem', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.08)', letterSpacing: '0.08em' }}>{l}</Link>
          ))}
        </div>
      )}
    </>
  )
}

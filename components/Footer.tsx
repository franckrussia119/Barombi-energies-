import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: '#020a1a' }}>
      {/* CTA Band */}
      <div style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)', padding: '5rem 5%', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: '0.75rem' }}>Start Your Energy Journey</p>
          <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'white', marginBottom: '0.75rem', lineHeight: 1.2 }}>Building Inspiring Energy Solutions</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', fontSize: '1rem' }}>Only takes a few seconds!</p>
          <Link href="/quote" style={{ background: 'white', color: '#0ea5e9', padding: '1rem 3rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'inline-block', transition: 'all 0.2s' }}>GET A FREE QUOTE</Link>
        </div>
      </div>

      {/* Main footer */}
      <div style={{ padding: '5rem 5% 2rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: '2rem', color: 'white', marginBottom: '1rem', letterSpacing: '-0.02em' }}>BEC<span style={{ color: '#0ea5e9', fontSize: '0.65rem', fontWeight: 600, display: 'block', letterSpacing: '0.15em', marginTop: '-6px' }}>BAROMBI ENERGIES</span></div>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              We are specialists in energy solutions for Africa. Our work inspires communities and drives sustainable economic growth.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {['fb', 'X', 'yt', 'ig'].map(s => (
                <a key={s} href="#" style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.08)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, transition: 'background 0.2s' }}>{s}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: 'Montserrat, sans-serif', color: 'white', fontSize: '0.82rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 700 }}>Quick Links</h4>
            {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/market', 'Market'], ['/projects', 'Projects'], ['/contact', 'Contact']].map(([h, l]) => (
              <Link key={h} href={h} style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 2.2, transition: 'color 0.2s', fontFamily: 'Inter, sans-serif' }}>{l}</Link>
            ))}
          </div>

          <div>
            <h4 style={{ fontFamily: 'Montserrat, sans-serif', color: 'white', fontSize: '0.82rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 700 }}>Services</h4>
            {['Petroleum Products', 'Solar Energy', 'Domestic Gas', 'Electric Power', 'Energy Consulting', 'Renewable Energy'].map(s => (
              <Link key={s} href="/services" style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 2.2, fontFamily: 'Inter, sans-serif' }}>{s}</Link>
            ))}
          </div>

          <div>
            <h4 style={{ fontFamily: 'Montserrat, sans-serif', color: 'white', fontSize: '0.82rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 700 }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.2rem' }}>Email</p>
                <a href="mailto:info@barombienergies.com" style={{ color: '#38bdf8', fontSize: '0.875rem' }}>info@barombienergies.com</a>
              </div>
              <div>
                <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.2rem' }}>Phone</p>
                <a href="tel:+79502294642" style={{ color: '#38bdf8', fontSize: '0.875rem' }}>+7 950 229-46-42</a>
              </div>
              <div>
                <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.2rem' }}>Hours</p>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>Mon - Fri: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem', fontFamily: 'Inter, sans-serif' }}>2025 - 2026 - Barombi Energies Corporation - All Rights Reserved</p>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem' }}>Powering Africa Sustainably</p>
        </div>
      </div>
    </footer>
  )
}

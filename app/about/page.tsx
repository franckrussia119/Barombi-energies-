import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'About Us - Barombi Energies' }

export default function About() {
  return (
    <>
      <div style={{ paddingTop: '106px', position: 'relative', minHeight: '350px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://barombienergies.com/wp-content/uploads/2025/11/6-scaled.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,15,35,0.82)' }} />
        <div style={{ position: 'relative', zIndex: 1, padding: '4rem 5%', maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#38bdf8', display: 'block', marginBottom: '0.75rem' }}>Who We Are</span>
          <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white', lineHeight: 1.15, marginBottom: '1rem' }}>About Barombi Energies</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
            <Link href="/" style={{ color: '#38bdf8' }}>Home</Link> / About Us
          </p>
        </div>
      </div>

      <section style={{ padding: '7rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'center' }}>
          <div>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#0ea5e9', display: 'block', marginBottom: '0.75rem' }}>Our Story</span>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#050f23', marginBottom: '1.5rem', lineHeight: 1.2 }}>Powering Africa for Over a Decade</h2>
            <div style={{ width: '50px', height: '4px', background: '#0ea5e9', marginBottom: '1.75rem', borderRadius: '2px' }} />
            <p style={{ color: '#6b7a8a', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              Barombi Energies Corporation was founded with a clear mission: to bridge the energy gap across Africa by providing reliable, affordable, and sustainable energy solutions. From our humble beginnings, we have grown into a pan-African energy leader serving 15+ countries.
            </p>
            <p style={{ color: '#6b7a8a', lineHeight: 1.85, marginBottom: '2rem', fontSize: '0.95rem' }}>
              Our team of certified engineers and energy specialists combines deep technical knowledge with an intimate understanding of African markets, regulatory environments, and community needs.
            </p>
            <Link href="/services" className="btn-primary">Explore Our Services</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <img src="https://barombienergies.com/wp-content/uploads/2025/11/3.jpg" alt="Operations" style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '8px' }} />
            <img src="https://barombienergies.com/wp-content/uploads/2025/11/4.jpg" alt="Team" style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '8px', marginTop: '2rem' }} />
            <img src="https://barombienergies.com/wp-content/uploads/2025/11/2.jpg" alt="Solar" style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '8px', marginTop: '-2rem' }} />
            <img src="https://barombienergies.com/wp-content/uploads/2025/11/5-scaled.png" alt="Wind" style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '8px' }} />
          </div>
        </div>
      </section>

      <section style={{ padding: '5rem 5%', background: '#0ea5e9' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', textAlign: 'center' }}>
          {[['15+', 'Countries Served'], ['10+', 'Years Experience'], ['500+', 'Projects Done'], ['98%', 'Satisfaction Rate']].map(([num, label], i) => (
            <div key={i}>
              <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: '3rem', color: 'white', lineHeight: 1 }}>{num}</p>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.5rem' }}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '7rem 5%', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#0ea5e9', display: 'block', marginBottom: '0.75rem' }}>What Drives Us</span>
          <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#050f23' }}>Our Core Values</h2>
        </div>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {[
            { icon: '🎯', title: 'Mission', desc: 'To provide reliable, affordable and sustainable energy solutions that power Africa economic growth and improve quality of life.' },
            { icon: '🔭', title: 'Vision', desc: 'To be the leading energy solutions provider across Africa, recognized for innovation, reliability and commitment to sustainability.' },
            { icon: '💚', title: 'Sustainability', desc: 'We integrate environmental responsibility into every aspect of our operations, from sourcing to delivery and beyond.' },
            { icon: '🤝', title: 'Community', desc: 'We believe energy access transforms communities. Every project we deliver creates jobs and drives local economic development.' },
          ].map((v, i) => (
            <div key={i} style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', border: '1px solid #e8f4fd', transition: 'all 0.3s', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1.25rem' }}>{v.icon}</div>
              <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#050f23', marginBottom: '0.75rem' }}>{v.title}</h3>
              <p style={{ color: '#6b7a8a', fontSize: '0.88rem', lineHeight: 1.7 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

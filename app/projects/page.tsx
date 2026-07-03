import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Projects - Barombi Energies' }

const projects = [
  { img: 'https://barombienergies.com/wp-content/uploads/2015/12/pexels-tomfisk-10396416-scaled.jpg', title: 'Solar Farm Installation', cat: 'Solar Energy', loc: 'Cameroon', desc: 'Large-scale solar farm providing clean energy to 10,000+ households.' },
  { img: 'https://barombienergies.com/wp-content/uploads/2025/11/3.jpg', title: 'Petroleum Distribution Hub', cat: 'Petroleum', loc: 'Nigeria', desc: 'State-of-the-art fuel distribution center serving the West African market.' },
  { img: 'https://barombienergies.com/wp-content/uploads/2025/11/2.jpg', title: 'Domestic Gas Network', cat: 'Gas Solutions', loc: 'Kenya', desc: 'City-wide domestic gas network bringing clean cooking energy to urban households.' },
  { img: 'https://barombienergies.com/wp-content/uploads/2025/11/4.jpg', title: 'Electric Grid Extension', cat: 'Electric Power', loc: 'Ghana', desc: 'Rural electrification project connecting 50+ villages to the national grid.' },
  { img: 'https://barombienergies.com/wp-content/uploads/2025/11/5-scaled.png', title: 'Wind Energy Farm', cat: 'Aero Power', loc: 'South Africa', desc: 'Wind farm generating 50MW of clean electricity for industrial consumers.' },
  { img: 'https://barombienergies.com/wp-content/uploads/2025/11/6-scaled.png', title: 'Energy Audit Program', cat: 'Consulting', loc: 'Pan-African', desc: 'Energy efficiency audit program reducing costs for 200+ businesses.' },
]

export default function Projects() {
  return (
    <>
      <div style={{ paddingTop: '106px', position: 'relative', minHeight: '350px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://barombienergies.com/wp-content/uploads/2025/11/1-scaled.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,15,35,0.85)' }} />
        <div style={{ position: 'relative', zIndex: 1, padding: '4rem 5%', maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#38bdf8', display: 'block', marginBottom: '0.75rem' }}>Our Portfolio</span>
          <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white', lineHeight: 1.15 }}>Projects</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <Link href="/" style={{ color: '#38bdf8' }}>Home</Link> / Projects
          </p>
        </div>
      </div>

      <section style={{ padding: '7rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#0ea5e9', display: 'block', marginBottom: '0.75rem' }}>Our Work</span>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#050f23' }}>Featured Projects Across Africa</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {projects.map((p, i) => (
              <div key={i} style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', transition: 'transform 0.3s', background: 'white' }}>
                <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                  <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
                  <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                    <span style={{ background: '#0ea5e9', color: 'white', padding: '0.25rem 0.75rem', fontSize: '0.72rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, borderRadius: '20px' }}>{p.cat}</span>
                  </div>
                </div>
                <div style={{ padding: '1.75rem' }}>
                  <p style={{ color: '#6b7a8a', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, marginBottom: '0.5rem' }}>📍 {p.loc}</p>
                  <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#050f23', marginBottom: '0.75rem' }}>{p.title}</h3>
                  <p style={{ color: '#6b7a8a', fontSize: '0.875rem', lineHeight: 1.6 }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

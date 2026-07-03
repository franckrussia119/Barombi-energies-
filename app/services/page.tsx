import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Services - Barombi Energies' }

const services = [
  { id: 'petroleum', icon: '🛢️', img: 'https://barombienergies.com/wp-content/uploads/2025/11/1-scaled.png', title: 'Petroleum Products', desc: 'Comprehensive supply of diesel, gasoline, aviation fuel, and industrial lubricants with guaranteed quality and timely delivery across Africa.', items: ['Diesel and Gasoline Supply', 'Aviation Fuel (Jet A-1)', 'Industrial Lubricants', 'Fuel Additive Solutions', 'Bulk Storage and Distribution', 'Emergency Fuel Supply'], left: true },
  { id: 'solar', icon: '☀️', img: 'https://barombienergies.com/wp-content/uploads/2025/11/3.jpg', title: 'Solar Energy', desc: 'Cutting-edge solar systems designed for African conditions, from residential rooftop installations to large-scale commercial and industrial solar farms.', items: ['Residential Solar Panels', 'Commercial Solar Farms', 'Solar Water Heating', 'Battery Storage Systems', 'Solar Street Lighting', 'Off-Grid Solar Solutions'], left: false },
  { id: 'gas', icon: '🔥', img: 'https://barombienergies.com/wp-content/uploads/2025/11/2.jpg', title: 'Domestic Gas', desc: 'Safe, reliable LPG solutions for homes, restaurants and businesses. Clean cooking energy that transforms lives across African communities.', items: ['LPG Cylinder Supply', 'Bulk Gas Delivery', 'Gas Installation Services', 'Safety Inspections', 'Commercial Kitchen Solutions', 'Industrial Gas Supply'], left: true },
  { id: 'electric', icon: '⚡', img: 'https://barombienergies.com/wp-content/uploads/2025/11/4.jpg', title: 'Electric Power', desc: 'Grid and off-grid electric power solutions engineered for reliability in the most demanding African environments and remote locations.', items: ['Grid Connection Services', 'Off-Grid Power Systems', 'Backup Power Solutions', 'Generator Supply and Maintenance', 'Power Distribution Networks', 'Smart Metering Solutions'], left: false },
  { id: 'aero', icon: '🌬️', img: 'https://barombienergies.com/wp-content/uploads/2025/11/5-scaled.png', title: 'Aero Power Plant', desc: 'Advanced wind energy systems harnessing Africa natural wind resources for sustainable, reliable and cost-effective power generation.', items: ['Wind Turbine Installation', 'Wind Resource Assessment', 'Hybrid Wind-Solar Systems', 'Wind Farm Development', 'Operation and Maintenance', 'Performance Monitoring'], left: true },
  { id: 'consulting', icon: '📊', img: 'https://barombienergies.com/wp-content/uploads/2025/11/6-scaled.png', title: 'Energy Consulting', desc: 'Strategic energy audits, market analysis and regulatory compliance guidance to help businesses optimize their energy usage and costs.', items: ['Energy Audits and Assessments', 'Regulatory Compliance Guidance', 'Market Analysis Reports', 'Investment Advisory', 'Project Feasibility Studies', 'Carbon Footprint Analysis'], left: false },
]

export default function Services() {
  return (
    <>
      <div style={{ paddingTop: '106px', position: 'relative', minHeight: '350px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://barombienergies.com/wp-content/uploads/2025/11/1-scaled.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,15,35,0.85)' }} />
        <div style={{ position: 'relative', zIndex: 1, padding: '4rem 5%', maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#38bdf8', display: 'block', marginBottom: '0.75rem' }}>What We Offer</span>
          <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white', lineHeight: 1.15 }}>Our Services</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <Link href="/" style={{ color: '#38bdf8' }}>Home</Link> / Services
          </p>
        </div>
      </div>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} style={{ padding: '7rem 5%', background: i % 2 === 0 ? 'white' : '#f8fafc' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'center' }}>
            {s.left ? (
              <>
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-1rem', left: '-1rem', width: '60%', height: '60%', background: 'rgba(14,165,233,0.08)', borderRadius: '12px', zIndex: 0 }} />
                  <img src={s.img} alt={s.title} style={{ width: '100%', height: '380px', objectFit: 'cover', borderRadius: '12px', position: 'relative', zIndex: 1 }} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '2rem' }}>{s.icon}</span>
                    <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#0ea5e9' }}>Our Expertise</span>
                  </div>
                  <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 2.5vw, 2.2rem)', color: '#050f23', marginBottom: '1.25rem', lineHeight: 1.2 }}>{s.title}</h2>
                  <div style={{ width: '50px', height: '4px', background: '#0ea5e9', marginBottom: '1.5rem', borderRadius: '2px' }} />
                  <p style={{ color: '#6b7a8a', lineHeight: 1.85, marginBottom: '1.75rem', fontSize: '0.95rem' }}>{s.desc}</p>
                  <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '2rem' }}>
                    {s.items.map((item, j) => (
                      <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4a5568', fontSize: '0.85rem' }}>
                        <span style={{ color: '#0ea5e9', fontWeight: 700, flexShrink: 0 }}>✓</span> {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/quote" className="btn-primary">Get A Quote</Link>
                </div>
              </>
            ) : (
              <>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '2rem' }}>{s.icon}</span>
                    <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#0ea5e9' }}>Our Expertise</span>
                  </div>
                  <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 2.5vw, 2.2rem)', color: '#050f23', marginBottom: '1.25rem', lineHeight: 1.2 }}>{s.title}</h2>
                  <div style={{ width: '50px', height: '4px', background: '#0ea5e9', marginBottom: '1.5rem', borderRadius: '2px' }} />
                  <p style={{ color: '#6b7a8a', lineHeight: 1.85, marginBottom: '1.75rem', fontSize: '0.95rem' }}>{s.desc}</p>
                  <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '2rem' }}>
                    {s.items.map((item, j) => (
                      <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4a5568', fontSize: '0.85rem' }}>
                        <span style={{ color: '#0ea5e9', fontWeight: 700, flexShrink: 0 }}>✓</span> {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/quote" className="btn-primary">Get A Quote</Link>
                </div>
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', bottom: '-1rem', right: '-1rem', width: '60%', height: '60%', background: 'rgba(14,165,233,0.08)', borderRadius: '12px', zIndex: 0 }} />
                  <img src={s.img} alt={s.title} style={{ width: '100%', height: '380px', objectFit: 'cover', borderRadius: '12px', position: 'relative', zIndex: 1 }} />
                </div>
              </>
            )}
          </div>
        </section>
      ))}

      <section style={{ padding: '5rem 5%', background: '#050f23', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '2rem', color: 'white', marginBottom: '1rem' }}>Ready to Transform Your Energy Future?</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem' }}>Contact our experts today for a customized energy solution tailored to your needs.</p>
        <Link href="/quote" className="btn-primary">Request a Free Quote</Link>
      </section>
    </>
  )
}

import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Services - Barombi Energies' }

const services = [
  {
    id: 'petroleum', icon: '🛢️', left: true,
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    title: 'Petroleum Products',
    desc: 'Comprehensive supply of diesel, gasoline, aviation fuel, and industrial lubricants with guaranteed quality and timely delivery across Africa.',
    items: ['Diesel and Gasoline Supply', 'Aviation Fuel (Jet A-1)', 'Industrial Lubricants', 'Fuel Additive Solutions', 'Bulk Storage and Distribution', 'Emergency Fuel Supply'],
  },
  {
    id: 'solar', icon: '☀️', left: false,
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    title: 'Solar Energy',
    desc: 'Cutting-edge solar systems designed for African conditions, from residential rooftop installations to large-scale commercial and industrial solar farms.',
    items: ['Residential Solar Panels', 'Commercial Solar Farms', 'Solar Water Heating', 'Battery Storage Systems', 'Solar Street Lighting', 'Off-Grid Solar Solutions'],
  },
  {
    id: 'gas', icon: '🔥', left: true,
    img: '/images/bec-delivery.jpg',
    title: 'Domestic Gas (LPG)',
    desc: 'BEC branded LPG cylinders for homes, restaurants and businesses. Available in 3kg, 6kg, 12.5kg, 25kg and 50kg sizes with door-to-door delivery across Cameroon.',
    items: ['LPG Cylinders: 3kg, 6kg, 12.5kg, 25kg, 50kg', 'Home Delivery Service', 'Commercial Kitchen Solutions', 'Restaurant and Hotel Supply', 'Safety Inspections and Maintenance', 'Industrial Gas Supply'],
  },
  {
    id: 'electric', icon: '⚡', left: false,
    img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80',
    title: 'Electric Power',
    desc: 'Grid and off-grid electric power solutions engineered for reliability in the most demanding African environments and remote locations.',
    items: ['Grid Connection Services', 'Off-Grid Power Systems', 'Backup Power Solutions', 'Generator Supply and Maintenance', 'Power Distribution Networks', 'Smart Metering Solutions'],
  },
  {
    id: 'aero', icon: '🌬️', left: true,
    img: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&q=80',
    title: 'Aero Power Plant',
    desc: 'Advanced wind energy systems harnessing Africa natural wind resources for sustainable, reliable and cost-effective power generation.',
    items: ['Wind Turbine Installation', 'Wind Resource Assessment', 'Hybrid Wind-Solar Systems', 'Wind Farm Development', 'Operation and Maintenance', 'Performance Monitoring'],
  },
  {
    id: 'consulting', icon: '📊', left: false,
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    title: 'Energy Consulting',
    desc: 'Strategic energy audits, market analysis and regulatory compliance guidance to help businesses optimize their energy usage and costs.',
    items: ['Energy Audits and Assessments', 'Regulatory Compliance Guidance', 'Market Analysis Reports', 'Investment Advisory', 'Project Feasibility Studies', 'Carbon Footprint Analysis'],
  },
]

export default function Services() {
  return (
    <>
      <div style={{ paddingTop: '106px', position: 'relative', minHeight: '350px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,15,35,0.85)' }} />
        <div style={{ position: 'relative', zIndex: 1, padding: '4rem 5%', maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#38bdf8', display: 'block', marginBottom: '0.75rem' }}>What We Offer</span>
          <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white', lineHeight: 1.15 }}>Our Services</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <Link href="/" style={{ color: '#38bdf8' }}>Home</Link> / Services
          </p>
        </div>
      </div>

      {/* BEC Gas Feature Banner */}
      <section style={{ padding: '4rem 5%', background: '#0d1b3e' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {[
              { img: '/images/bec-gas-cylinders.jpg', label: 'All cylinder sizes available' },
              { img: '/images/bec-delivery.jpg', label: 'Door-to-door delivery' },
              { img: '/images/bec-facility.jpg', label: 'Professional distribution center' },
            ].map((item, i) => (
              <div key={i} style={{ position: 'relative', height: '220px', borderRadius: '12px', overflow: 'hidden' }}>
                <img src={item.img} alt={item.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,15,35,0.9) 0%, transparent 60%)' }} />
                <p style={{ position: 'absolute', bottom: '1rem', left: '1rem', color: 'white', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.9rem' }}>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
                      <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4a5568', fontSize: '0.85rem', listStyle: 'none' }}>
                        <span style={{ color: '#0ea5e9', fontWeight: 700, flexShrink: 0 }}>✓</span> {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/quote" style={{ background: '#0ea5e9', color: 'white', padding: '0.875rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: '2px solid #0ea5e9', display: 'inline-block' }}>Get A Quote</Link>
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
                      <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4a5568', fontSize: '0.85rem', listStyle: 'none' }}>
                        <span style={{ color: '#0ea5e9', fontWeight: 700, flexShrink: 0 }}>✓</span> {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/quote" style={{ background: '#0ea5e9', color: 'white', padding: '0.875rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: '2px solid #0ea5e9', display: 'inline-block' }}>Get A Quote</Link>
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
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/quote" style={{ background: '#0ea5e9', color: 'white', padding: '0.875rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: '2px solid #0ea5e9', display: 'inline-block' }}>Request a Free Quote</Link>
          <a href="https://wa.me/237676331878" target="_blank" rel="noopener noreferrer" style={{ background: '#25D366', color: 'white', padding: '0.875rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'inline-block' }}>WhatsApp Us</a>
        </div>
      </section>
    </>
  )
}

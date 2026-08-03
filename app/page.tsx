import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Barombi Energies - Powering Africa with Sustainable Energy Solutions' }

const services = [
  {
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80',
    icon: '🛢️', title: 'Petroleum Products',
    desc: 'Diesel, gasoline, aviation fuel and industrial lubricants with guaranteed quality and timely delivery across Africa.'
  },
  {
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80',
    icon: '☀️', title: 'Solar Energy',
    desc: 'Cutting-edge solar systems designed for African conditions, from residential to large-scale commercial installations.'
  },
  {
    img: '/images/bec-gas-cylinders.jpg',
    icon: '🔥', title: 'Domestic Gas (LPG)',
    desc: 'BEC branded LPG cylinders in 3kg, 6kg, 12.5kg, 25kg and 50kg. Safe, reliable cooking gas delivered to your door across Cameroon.'
  },
  {
    img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80',
    icon: '⚡', title: 'Electric Power',
    desc: 'Grid and off-grid electric power solutions engineered for reliability in the most demanding African environments.'
  },
  {
    img: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600&q=80',
    icon: '🌬️', title: 'Aero Power Plant',
    desc: 'Advanced wind energy systems harnessing Africa natural wind resources for sustainable power generation.'
  },
  {
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
    icon: '📊', title: 'Energy Consulting',
    desc: 'Strategic energy audits, market analysis and regulatory compliance guidance to help businesses optimize energy usage.'
  },
]

const stats = [
  { num: '15+', label: 'Countries Served', icon: '🌍' },
  { num: '10+', label: 'Years Experience', icon: '📅' },
  { num: '500+', label: 'Projects Completed', icon: '✅' },
  { num: '98%', label: 'Client Satisfaction', icon: '⭐' },
]

const values = [
  { icon: '🏆', title: 'Quality Guaranteed', desc: 'All products meet international standards with rigorous quality control at every stage of delivery.' },
  { icon: '💰', title: 'Competitive Pricing', desc: 'Direct sourcing and efficient logistics enable us to offer market-leading prices without compromising quality.' },
  { icon: '🔧', title: 'Technical Expertise', desc: 'Certified engineers and energy specialists with decades of combined experience across African markets.' },
  { icon: '🌱', title: 'Sustainability', desc: 'Committed to reducing carbon footprint through renewable energy solutions and responsible practices.' },
  { icon: '🌐', title: 'Pan-African Presence', desc: 'Operating across Africa with deep understanding of local markets, regulations and business practices.' },
  { icon: '🤝', title: 'Trusted Partnership', desc: 'Dedicated support and deep understanding of local markets and regulatory requirements across the continent.' },
]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '106px', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(5,15,35,0.92) 0%, rgba(5,15,35,0.75) 50%, rgba(5,15,35,0.88) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(56,189,248,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.04) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 5%', maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(14,165,233,0.15)', border: '1px solid rgba(14,165,233,0.3)', padding: '0.5rem 1.25rem', borderRadius: '50px', marginBottom: '2rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#0ea5e9', display: 'inline-block' }} />
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#38bdf8' }}>Barombi Energie Corporation</span>
          </div>
          <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
            Powering Africa Future<br />
            <span style={{ color: '#38bdf8' }}>with Sustainable Energy</span>
          </h1>
          <p style={{ color: '#38bdf8', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '3rem', lineHeight: 1.6 }}>
            Provider Of Petroleum Products And Renewable Energy Resources<br />Driving Economic Growth Across The African Continent
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/services" style={{ background: 'transparent', color: 'white', padding: '0.875rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: '2px solid rgba(255,255,255,0.6)', display: 'inline-block', transition: 'all 0.25s' }}>EXPLORE OUR SOLUTION</Link>
            <Link href="/quote" style={{ background: '#0ea5e9', color: 'white', padding: '0.875rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: '2px solid #0ea5e9', display: 'inline-block' }}>REQUEST A QUOTE</Link>
          </div>
          {/* Stats row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(56,189,248,0.15)', marginTop: '5rem', border: '1px solid rgba(56,189,248,0.15)', borderRadius: '12px', overflow: 'hidden' }}>
            {stats.map((s, i) => (
              <div key={i} style={{ background: 'rgba(5,15,35,0.8)', padding: '1.5rem 1rem', textAlign: 'center' }}>
                <p style={{ fontSize: '1.4rem', marginBottom: '0.25rem' }}>{s.icon}</p>
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: '1.8rem', color: '#38bdf8', lineHeight: 1 }}>{s.num}</p>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.72rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '0.35rem' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOMESTIC GAS FEATURE — NEW SECTION with real BEC images */}
      <section style={{ padding: '7rem 5%', background: '#0d1b3e', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 30% 50%, rgba(14,165,233,0.08) 0%, transparent 60%)' }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#0ea5e9', display: 'block', marginBottom: '0.75rem' }}>Featured Service</span>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: 'white', marginBottom: '0.75rem' }}>BEC Domestic Gas — LPG Solutions</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.7 }}>Your trusted neighborhood energy partner. BEC branded LPG cylinders available in 5 sizes, delivered directly to your home or business across Cameroon.</p>
          </div>

          {/* 3 real BEC images */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            <div style={{ borderRadius: '16px', overflow: 'hidden', position: 'relative', height: '320px' }}>
              <img src="/images/bec-gas-cylinders.jpg" alt="BEC LPG Gas Cylinders 3kg 6kg 12.5kg 25kg 50kg" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(5,15,35,0.95) 0%, transparent 100%)', padding: '1.5rem' }}>
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem', color: 'white' }}>All Sizes Available</p>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.82rem' }}>3kg | 6kg | 12.5kg | 25kg | 50kg</p>
              </div>
            </div>
            <div style={{ borderRadius: '16px', overflow: 'hidden', position: 'relative', height: '320px' }}>
              <img src="/images/bec-delivery.jpg" alt="BEC Gas Delivery Service" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(5,15,35,0.95) 0%, transparent 100%)', padding: '1.5rem' }}>
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem', color: 'white' }}>Door-to-Door Delivery</p>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.82rem' }}>Your Neighborhood Energy Partner</p>
              </div>
            </div>
            <div style={{ borderRadius: '16px', overflow: 'hidden', position: 'relative', height: '320px' }}>
              <img src="/images/bec-facility.jpg" alt="BEC LPG Distribution Center" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(5,15,35,0.95) 0%, transparent 100%)', padding: '1.5rem' }}>
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem', color: 'white' }}>BEC Distribution Center</p>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.82rem' }}>Professional LPG handling and storage</p>
              </div>
            </div>
          </div>

          {/* CTA row */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="https://wa.me/237676331878" target="_blank" rel="noopener noreferrer" style={{ background: '#25D366', color: 'white', padding: '0.875rem 2rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              📱 WhatsApp: +237 676 331 878
            </a>
            <Link href="/quote" style={{ background: '#0ea5e9', color: 'white', padding: '0.875rem 2rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase', borderRadius: '8px', display: 'inline-block' }}>
              Order LPG Now
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT BAND */}
      <section style={{ padding: '7rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', top: '-1rem', left: '-1rem', width: '100%', height: '100%', border: '2px solid #0ea5e9', borderRadius: '12px', zIndex: 0 }} />
            <img src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80" alt="Energy Operations" style={{ width: '100%', height: '480px', objectFit: 'cover', borderRadius: '12px', position: 'relative', zIndex: 1 }} />
            <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', background: '#0ea5e9', padding: '1.25rem 1.75rem', borderRadius: '8px', zIndex: 2 }}>
              <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: '2rem', color: 'white', lineHeight: 1 }}>10+</p>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.8rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Years of Excellence</p>
            </div>
          </div>
          <div>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#0ea5e9', display: 'block', marginBottom: '0.75rem' }}>Who We Are</span>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: '#050f23', lineHeight: 1.2, marginBottom: '1.5rem' }}>Energizing Growth Across Africa</h2>
            <div style={{ width: '50px', height: '4px', background: '#0ea5e9', marginBottom: '1.75rem', borderRadius: '2px' }} />
            <p style={{ color: '#6b7a8a', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              Barombi Energies is your trusted partner in Africa energy transformation. We bridge the gap between traditional energy needs and sustainable future solutions. With over a decade of experience, we deliver reliable petroleum products while pioneering renewable energy solutions.
            </p>
            <p style={{ color: '#6b7a8a', lineHeight: 1.85, marginBottom: '2rem', fontSize: '0.95rem' }}>
              Our dual expertise in conventional and renewable energy makes us uniquely positioned to support Africa growing energy demands while contributing to a cleaner, more sustainable future.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2rem' }}>
              {['Diesel and Gasoline Supply', 'Commercial Solar Installations', 'Domestic Gas LPG Solutions', 'Energy Audits and Assessments', 'Regulatory Compliance', 'Renewable Energy Systems'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: '#0ea5e9', fontWeight: 700, flexShrink: 0 }}>✓</span>
                  <p style={{ color: '#4a5568', fontSize: '0.85rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}>{item}</p>
                </div>
              ))}
            </div>
            <Link href="/about" style={{ background: '#0ea5e9', color: 'white', padding: '0.875rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: '2px solid #0ea5e9', display: 'inline-block' }}>Learn More About Us</Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: '7rem 5%', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#0ea5e9', display: 'block', marginBottom: '0.75rem' }}>What We Offer</span>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: '#050f23', marginBottom: '1rem' }}>Our Core Energy Services</h2>
            <p style={{ color: '#6b7a8a', maxWidth: '550px', margin: '0 auto', lineHeight: 1.7 }}>Comprehensive energy solutions designed specifically for Africa growing and evolving energy landscape</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {services.map((s, i) => (
              <div key={i} style={{ position: 'relative', overflow: 'hidden', borderRadius: '16px', cursor: 'pointer', height: '320px' }}>
                <img src={s.img} alt={s.title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,15,35,0.95) 0%, rgba(5,15,35,0.4) 60%, transparent 100%)' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2rem' }}>
                  <div style={{ width: 44, height: 44, background: 'rgba(14,165,233,0.2)', border: '1px solid rgba(14,165,233,0.4)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', marginBottom: '0.75rem' }}>{s.icon}</div>
                  <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: 'white', marginBottom: '0.5rem' }}>{s.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem', lineHeight: 1.6 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/services" style={{ background: '#0ea5e9', color: 'white', padding: '0.875rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: '2px solid #0ea5e9', display: 'inline-block' }}>View All Services</Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section style={{ padding: '7rem 5%', background: '#050f23', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 30% 50%, rgba(14,165,233,0.1) 0%, transparent 50%)' }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#38bdf8', display: 'block', marginBottom: '0.75rem' }}>Our Advantages</span>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: 'white', marginBottom: '1rem' }}>WHY CHOOSE BAROMBI ENERGIES</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '550px', margin: '0 auto', lineHeight: 1.7 }}>Pan-African presence with deep understanding of local markets and regulatory requirements</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {values.map((v, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(56,189,248,0.12)', padding: '2rem', borderRadius: '12px' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{v.icon}</div>
                <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem', color: 'white', marginBottom: '0.75rem' }}>{v.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem', lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS PREVIEW */}
      <section style={{ padding: '7rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#0ea5e9', display: 'block', marginBottom: '0.75rem' }}>Our Work</span>
              <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#050f23' }}>Featured Projects</h2>
            </div>
            <Link href="/projects" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.82rem', color: '#0ea5e9', letterSpacing: '0.08em', textTransform: 'uppercase', borderBottom: '2px solid #0ea5e9', paddingBottom: '2px' }}>VIEW ALL PROJECTS</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {[
              { img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80', title: 'Solar Farm Installation', cat: 'Solar Energy', loc: 'Cameroon' },
              { img: '/images/bec-facility.jpg', title: 'BEC LPG Distribution Center', cat: 'Domestic Gas', loc: 'Cameroon' },
              { img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80', title: 'Electric Grid Extension', cat: 'Electric Power', loc: 'West Africa' },
            ].map((p, i) => (
              <div key={i} style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', height: '280px', cursor: 'pointer' }}>
                <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,15,35,0.9) 0%, transparent 60%)' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem' }}>
                  <span style={{ background: '#0ea5e9', color: 'white', padding: '0.2rem 0.6rem', fontSize: '0.72rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, borderRadius: '4px', marginBottom: '0.5rem', display: 'inline-block' }}>{p.cat}</span>
                  <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem', color: 'white', marginBottom: '0.25rem' }}>{p.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>📍 {p.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section style={{ padding: '5rem 5%', background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'white', marginBottom: '1rem', lineHeight: 1.2 }}>Ready to Power Your Business?</h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.7 }}>Contact us today for petroleum products, solar energy, domestic gas or any energy solution across Africa.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/quote" style={{ background: 'white', color: '#0ea5e9', padding: '1rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'inline-block' }}>GET A FREE QUOTE</Link>
            <a href="https://wa.me/237676331878" target="_blank" rel="noopener noreferrer" style={{ background: '#25D366', color: 'white', padding: '1rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'inline-block' }}>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

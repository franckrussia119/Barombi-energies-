import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Barombi Energies - Powering Africa with Sustainable Energy Solutions' }

const services = [
  { img: 'https://barombienergies.com/wp-content/uploads/2025/11/1-scaled.png', icon: '🛢️', title: 'Petroleum Products', desc: 'Diesel, gasoline, aviation fuel and industrial lubricants with guaranteed quality and timely delivery across Africa.' },
  { img: 'https://barombienergies.com/wp-content/uploads/2025/11/3.jpg', icon: '☀️', title: 'Solar Energy', desc: 'Cutting-edge solar systems designed for African conditions, from residential to large-scale commercial installations.' },
  { img: 'https://barombienergies.com/wp-content/uploads/2025/11/2.jpg', icon: '🔥', title: 'Domestic Gas', desc: 'Safe, reliable LPG solutions for homes and businesses. Clean cooking energy for African communities.' },
  { img: 'https://barombienergies.com/wp-content/uploads/2025/11/4.jpg', icon: '⚡', title: 'Electric Power', desc: 'Grid and off-grid electric power solutions engineered for reliability in the most demanding African environments.' },
  { img: 'https://barombienergies.com/wp-content/uploads/2025/11/5-scaled.png', icon: '🌬️', title: 'Aero Power Plant', desc: 'Advanced wind energy systems harnessing Africa\'s natural resources for sustainable power generation.' },
  { img: 'https://barombienergies.com/wp-content/uploads/2025/11/6-scaled.png', icon: '📊', title: 'Energy Consulting', desc: 'Strategic energy audits, market analysis and regulatory compliance guidance for businesses across Africa.' },
]

const stats = [
  { num: '15+', label: 'Countries Served', icon: '🌍' },
  { num: '10+', label: 'Years Experience', icon: '📅' },
  { num: '500+', label: 'Projects Completed', icon: '✅' },
  { num: '98%', label: 'Client Satisfaction', icon: '⭐' },
]

const values = [
  { icon: '🏆', title: 'Quality Guaranteed', desc: 'ISO 9001 certified operations. All products meet international standards with rigorous quality control at every stage.' },
  { icon: '💰', title: 'Competitive Pricing', desc: 'Direct sourcing and efficient logistics enable us to offer market-leading prices without compromising on quality.' },
  { icon: '🔧', title: 'Technical Expertise', desc: 'Team of certified engineers and energy specialists with decades of combined experience in African energy markets.' },
  { icon: '🌱', title: 'Sustainability Focused', desc: 'Committed to reducing carbon footprint through renewable energy solutions and environmentally responsible practices.' },
  { icon: '🌐', title: 'Pan-African Presence', desc: 'Operating in 15+ countries with deep understanding of local markets, regulations, and business practices across the continent.' },
  { icon: '🤝', title: 'Trusted Partnership', desc: 'Dedicated support, competitive pricing, and deep understanding of local markets and regulatory requirements.' },
]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '106px', overflow: 'hidden' }}>
        {/* Background */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://barombienergies.com/wp-content/uploads/2025/11/1-scaled.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(5,15,35,0.92) 0%, rgba(5,15,35,0.75) 50%, rgba(5,15,35,0.88) 100%)' }} />
        {/* Grid overlay */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(56,189,248,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.04) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 5%', maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(14,165,233,0.15)', border: '1px solid rgba(14,165,233,0.3)', padding: '0.5rem 1.25rem', borderRadius: '50px', marginBottom: '2rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#0ea5e9', display: 'inline-block', animation: 'pulse 2s infinite' }} />
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#38bdf8' }}>Barombi Energie Corporation</span>
          </div>

          <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
            Powering Africa Future<br />
            <span style={{ color: '#38bdf8' }}>with Sustainable Energy</span>
          </h1>

          <p style={{ color: '#38bdf8', fontSize: 'clamp(1rem, 2vw, 1.2rem)', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '3rem', lineHeight: 1.6 }}>
            Provider Of Petroleum Products And Renewable Energy Resources<br />Driving Economic Growth Across The African Continent
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/services" className="btn-outline-white">EXPLORE OUR SOLUTION</Link>
            <Link href="/quote" className="btn-primary">REQUEST A QUOTE</Link>
          </div>

          {/* Stats row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(56,189,248,0.15)', marginTop: '5rem', border: '1px solid rgba(56,189,248,0.15)', borderRadius: '12px', overflow: 'hidden' }}>
            {stats.map((s, i) => (
              <div key={i} style={{ background: 'rgba(5,15,35,0.8)', padding: '1.5rem 1rem', textAlign: 'center' }}>
                <p style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{s.icon}</p>
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: '2rem', color: '#38bdf8', lineHeight: 1 }}>{s.num}</p>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.35rem' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT BAND */}
      <section style={{ padding: '7rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', top: '-1rem', left: '-1rem', width: '100%', height: '100%', border: '2px solid #0ea5e9', borderRadius: '12px', zIndex: 0 }} />
            <img src="https://barombienergies.com/wp-content/uploads/2025/11/6-scaled.png" alt="Barombi Energies" style={{ width: '100%', height: '480px', objectFit: 'cover', borderRadius: '12px', position: 'relative', zIndex: 1 }} />
            <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', background: '#0ea5e9', padding: '1.25rem 1.75rem', borderRadius: '8px', zIndex: 2 }}>
              <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: '2rem', color: 'white', lineHeight: 1 }}>10+</p>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.8rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Years of Excellence</p>
            </div>
          </div>
          <div>
            <span className="section-tag">Who We Are</span>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: '#050f23', lineHeight: 1.2, marginBottom: '1.5rem' }}>Energizing Growth Across Africa</h2>
            <div style={{ width: '50px', height: '4px', background: '#0ea5e9', marginBottom: '1.75rem', borderRadius: '2px' }} />
            <p style={{ color: '#6b7a8a', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              Barombi Energies is your trusted partner in Africa energy transformation. We bridge the gap between traditional energy needs and sustainable future solutions. With over a decade of experience, we deliver reliable petroleum products while pioneering renewable energy solutions.
            </p>
            <p style={{ color: '#6b7a8a', lineHeight: 1.85, marginBottom: '2rem', fontSize: '0.95rem' }}>
              Our dual expertise in conventional and renewable energy makes us uniquely positioned to support Africa growing energy demands while contributing to a cleaner, more sustainable future.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2rem' }}>
              {['Diesel and Gasoline Supply', 'Commercial Solar Installations', 'Domestic Gas Solutions', 'Energy Audits and Assessments', 'Regulatory Compliance', 'Renewable Energy Systems'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: '#0ea5e9', fontWeight: 700, flexShrink: 0 }}>✓</span>
                  <p style={{ color: '#4a5568', fontSize: '0.85rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}>{item}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="btn-primary">Learn More About Us</Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: '7rem 5%', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-tag">What We Offer</span>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: '#050f23', marginBottom: '1rem' }}>Our Core Energy Services</h2>
            <p style={{ color: '#6b7a8a', maxWidth: '550px', margin: '0 auto', lineHeight: 1.7 }}>Comprehensive energy solutions designed specifically for Africa growing and evolving energy landscape</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {services.map((s, i) => (
              <div key={i} className="service-card" style={{ height: '320px' }}>
                <img src={s.img} alt={s.title} className="service-card-img" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,15,35,0.95) 0%, rgba(5,15,35,0.4) 60%, transparent 100%)', transition: 'all 0.3s' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2rem' }}>
                  <div style={{ width: 44, height: 44, background: 'rgba(14,165,233,0.2)', border: '1px solid rgba(14,165,233,0.4)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', marginBottom: '0.75rem' }}>{s.icon}</div>
                  <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: 'white', marginBottom: '0.5rem' }}>{s.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem', lineHeight: 1.6 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/services" className="btn-primary">View All Services</Link>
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
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(56,189,248,0.12)', padding: '2rem', borderRadius: '12px', transition: 'all 0.3s' }}>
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
              <span className="section-tag">Our Work</span>
              <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#050f23' }}>Featured Projects</h2>
            </div>
            <Link href="/projects" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.82rem', color: '#0ea5e9', letterSpacing: '0.08em', textTransform: 'uppercase', borderBottom: '2px solid #0ea5e9', paddingBottom: '2px' }}>VIEW ALL PROJECTS</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {[
              { img: 'https://barombienergies.com/wp-content/uploads/2015/12/pexels-tomfisk-10396416-scaled.jpg', title: 'Solar Farm Installation', cat: 'Renewable Energy', loc: 'Cameroon' },
              { img: 'https://barombienergies.com/wp-content/uploads/2025/11/3.jpg', title: 'Petroleum Distribution Hub', cat: 'Petroleum', loc: 'West Africa' },
              { img: 'https://barombienergies.com/wp-content/uploads/2025/11/2.jpg', title: 'Domestic Gas Network', cat: 'Gas Solutions', loc: 'Central Africa' },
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

      {/* MARKET SECTION */}
      <section style={{ padding: '7rem 5%', background: 'linear-gradient(135deg, #050f23 0%, #0a1f4e 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '50%', backgroundImage: 'url(https://barombienergies.com/wp-content/uploads/2025/11/pexels-lucanardone-3651820-scaled.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.2 }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '600px' }}>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#38bdf8', display: 'block', marginBottom: '0.75rem' }}>Energy Market</span>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: 'white', marginBottom: '1.5rem', lineHeight: 1.2 }}>Energy Made Available Across Africa</h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '0.95rem' }}>
              We provide real-time market intelligence, competitive pricing, and strategic energy trading solutions that empower businesses to make informed energy decisions.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
              {['Power Market Prices - Real-time pricing intelligence', 'Optimised Energy Trading - Strategic market positioning', 'Energy Market Forecast - Data-driven predictions', 'Wholesale Energy Prices - Competitive bulk purchasing'].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem 1.25rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(56,189,248,0.15)', borderRadius: '8px' }}>
                  <span style={{ color: '#38bdf8', fontWeight: 700, fontSize: '1rem', flexShrink: 0 }}>→</span>
                  <div>
                    <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#38bdf8' }}>{item.split(' - ')[0]}</p>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginTop: '0.15rem' }}>{item.split(' - ')[1]}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/market" className="btn-primary">Explore Energy Market</Link>
          </div>
        </div>
      </section>
    </>
  )
}

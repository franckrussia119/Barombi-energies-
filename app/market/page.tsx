import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Energy Market - Barombi Energies' }

export default function Market() {
  return (
    <>
      <div style={{ paddingTop: '106px', position: 'relative', minHeight: '350px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://barombienergies.com/wp-content/uploads/2025/11/pexels-lucanardone-3651820-scaled.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,15,35,0.85)' }} />
        <div style={{ position: 'relative', zIndex: 1, padding: '4rem 5%', maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#38bdf8', display: 'block', marginBottom: '0.75rem' }}>Energy Intelligence</span>
          <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white', lineHeight: 1.15 }}>Energy Market</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <Link href="/" style={{ color: '#38bdf8' }}>Home</Link> / Market
          </p>
        </div>
      </div>

      <section style={{ padding: '7rem 5%', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#0ea5e9', display: 'block', marginBottom: '0.75rem' }}>Market Intelligence</span>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#050f23' }}>Energy Made Available Across Africa</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {[
              { icon: '📈', title: 'Power Market Prices', desc: 'Real-time and historical energy price data across African markets. Stay informed with accurate, up-to-date pricing intelligence that drives better business decisions.', color: '#0ea5e9' },
              { icon: '⚡', title: 'Optimised Energy Trading', desc: 'Strategic energy trading solutions that maximize value for buyers and sellers. Our market expertise helps you navigate price volatility and secure optimal rates.', color: '#10b981' },
              { icon: '🔮', title: 'Energy Market Forecast', desc: 'Data-driven energy market predictions powered by advanced analytics. Plan your energy procurement strategy with confidence using our expert forecasts.', color: '#f59e0b' },
              { icon: '💲', title: 'Wholesale Energy Prices', desc: 'Competitive wholesale energy pricing for large consumers. Benefit from our direct supplier relationships and bulk purchasing power across African markets.', color: '#8b5cf6' },
            ].map((item, i) => (
              <div key={i} style={{ background: '#f8fafc', padding: '2.5rem', borderRadius: '16px', border: '1px solid #e8f4fd', transition: 'all 0.3s' }}>
                <div style={{ width: 56, height: 56, background: `${item.color}15`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', marginBottom: '1.25rem' }}>{item.icon}</div>
                <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#050f23', marginBottom: '0.75rem' }}>{item.title}</h3>
                <p style={{ color: '#6b7a8a', fontSize: '0.875rem', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '5rem 5%', background: '#050f23', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '2rem', color: 'white', marginBottom: '1rem' }}>Get Market Intelligence Today</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '2rem' }}>Contact our energy market experts for personalized insights and pricing.</p>
        <Link href="/contact" className="btn-primary">Contact Our Team</Link>
      </section>
    </>
  )
}

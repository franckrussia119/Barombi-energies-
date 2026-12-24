import Link from 'next/link'
import { Check, MapPin } from 'lucide-react'
import Pic from '@/components/Pic'
import Icon from '@/components/Icon'
import CtaBand from '@/components/CtaBand'
import { WhatsAppIcon, waLink } from '@/components/WhatsApp'
import { getContent } from '@/cms/store'

export default function Home() {
  const { home: h, services, projects, site } = getContent()
  return (
    <>
      <section className="hero">
        {h.hero.image.src && <div className="hero-bg" style={{ backgroundImage: `url(${h.hero.image.src})`, backgroundPosition: h.hero.image.pos || 'center' }} />}
        <div className="hero-shade" />
        <div className="grid-lines" />
        <div className="container hero-inner">
          {h.hero.badge && <div className="badge">{h.hero.badge}</div>}
          <h1>{h.hero.title}{h.hero.highlight && <span>{h.hero.highlight}</span>}</h1>
          {h.hero.subtitle && <p className="hero-sub">{h.hero.subtitle}</p>}
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <Link href="/quote" className="btn btn--primary">{h.hero.primary}</Link>
            <Link href="/services" className="btn btn--ghost">{h.hero.secondary}</Link>
          </div>
          {h.stats.length > 0 && (
            <div className="stats">
              {h.stats.map((s, i) => <div key={i}><b>{s.value}</b><span>{s.label}</span></div>)}
            </div>
          )}
        </div>
      </section>

      {h.gas.cards.length > 0 && (
        <section className="section section--navy2">
          <div className="container">
            <div className="head center">
              <span className="tag">{h.gas.tag}</span>
              <h2 className="h2">{h.gas.title}</h2>
              {h.gas.text && <p className="lead">{h.gas.text}</p>}
            </div>
            <div className="grid">
              {h.gas.cards.map((c, i) => (
                <div key={i} className="photo-card">
                  <Pic img={c.image} alt={c.title} />
                  <div className="photo-card-body"><h3>{c.title}</h3><p>{c.text}</p></div>
                </div>
              ))}
            </div>
            <div className="btn-row" style={{ justifyContent: 'center', marginTop: '3rem' }}>
              {site.whatsapp && <a href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp"><WhatsAppIcon /> WhatsApp: {site.whatsapp}</a>}
              <Link href="/quote" className="btn btn--primary">{h.gas.orderButton}</Link>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container split">
          <div className="framed">
            <Pic img={h.about.image} />
            {(h.about.badgeValue || h.about.badgeLabel) && (
              <div className="framed-badge"><b>{h.about.badgeValue}</b><span>{h.about.badgeLabel}</span></div>
            )}
          </div>
          <div>
            <span className="tag">{h.about.tag}</span>
            <h2 className="h2">{h.about.title}</h2>
            <div className="rule" />
            {h.about.paragraphs.filter(Boolean).map((p, i) => <p key={i} className="body">{p}</p>)}
            <ul className="checklist">
              {h.about.checklist.filter(Boolean).map((c, i) => <li key={i}><Check size={16} />{c}</li>)}
            </ul>
            <Link href="/about" className="btn btn--primary">Learn More About Us</Link>
          </div>
        </div>
      </section>

      {services.items.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <div className="head center">
              <span className="tag">{h.servicesTag}</span>
              <h2 className="h2">{h.servicesTitle}</h2>
              {h.servicesText && <p className="lead">{h.servicesText}</p>}
            </div>
            <div className="grid">
              {services.items.map((s, i) => (
                <Link key={i} href="/services" className="photo-card">
                  <Pic img={s.image} alt={s.title} />
                  <div className="photo-card-body">
                    <div className="icon-box"><Icon name={s.icon} /></div>
                    <h3>{s.title}</h3>
                    <p>{s.short}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="center" style={{ marginTop: '3rem' }}><Link href="/services" className="btn btn--primary">View All Services</Link></div>
          </div>
        </section>
      )}

      {h.why.length > 0 && (
        <section className="section section--dark" style={{ backgroundImage: 'radial-gradient(ellipse at 30% 50%, rgba(14,165,233,0.1) 0%, transparent 50%)' }}>
          <div className="container">
            <div className="head center">
              <span className="tag">{h.whyTag}</span>
              <h2 className="h2">{h.whyTitle}</h2>
              {h.whyText && <p className="lead">{h.whyText}</p>}
            </div>
            <div className="grid grid--sm">
              {h.why.map((v, i) => (
                <div key={i} className="feature">
                  <div className="icon-box"><Icon name={v.icon} /></div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {projects.items.length > 0 && (
        <section className="section">
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '3rem' }}>
              <div><span className="tag">{h.projectsTag}</span><h2 className="h2">{h.projectsTitle}</h2></div>
              <Link href="/projects" className="tag" style={{ borderBottom: '2px solid var(--sky)', paddingBottom: 2, margin: 0 }}>View all projects</Link>
            </div>
            <div className="grid">
              {projects.items.slice(0, 3).map((p, i) => (
                <Link key={i} href="/projects" className="photo-card" style={{ height: 280 }}>
                  <Pic img={p.image} alt={p.title} />
                  <div className="photo-card-body">
                    {p.category && <span className="chip" style={{ position: 'static', display: 'inline-block', marginBottom: '0.5rem' }}>{p.category}</span>}
                    <h3>{p.title}</h3>
                    {p.location && <p style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={13} aria-hidden /> {p.location}</p>}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}

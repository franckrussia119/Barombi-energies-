import type { Metadata } from 'next'
import Link from 'next/link'
import { Check } from 'lucide-react'
import PageHero from '@/components/PageHero'
import Pic from '@/components/Pic'
import Icon from '@/components/Icon'
import CtaBand from '@/components/CtaBand'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { services } = getContent()
  return { title: 'Services', description: services.items.map((s) => s.title).join(', ') }
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export default function Services() {
  const { services: s, home } = getContent()
  return (
    <>
      <PageHero tag={s.tag} title={s.title} image={s.headerImage} />
      {home.gas.cards.length > 0 && (
        <section className="section section--navy2" style={{ paddingBlock: '3.5rem' }}>
          <div className="container grid">
            {home.gas.cards.map((c, i) => (
              <div key={i} className="photo-card" style={{ height: 220 }}>
                <Pic img={c.image} alt={c.title} />
                <div className="photo-card-body"><h3>{c.title}</h3></div>
              </div>
            ))}
          </div>
        </section>
      )}
      {s.items.map((x, i) => (
        <section key={i} id={slug(x.title)} className={`section ${i % 2 ? 'section--soft' : ''}`} style={{ scrollMarginTop: 'calc(var(--topbar) + var(--nav))' }}>
          <div className={`container split service-row${i % 2 ? ' flip' : ''}`}>
            <div className="media"><Pic img={x.image} alt={x.title} /></div>
            <div>
              <div className="service-kicker"><div className="icon-box"><Icon name={x.icon} /></div><span className="tag">Our Expertise</span></div>
              <h2 className="h2" style={{ marginTop: '0.75rem' }}>{x.title}</h2>
              <div className="rule" />
              <p className="body">{x.desc}</p>
              <ul className="checklist">{x.points.filter(Boolean).map((p, j) => <li key={j}><Check size={16} />{p}</li>)}</ul>
              <Link href={`/quote?service=${encodeURIComponent(x.title)}`} className="btn btn--primary">Get a Quote</Link>
            </div>
          </div>
        </section>
      ))}
      <CtaBand title={s.ctaTitle} text={s.ctaText} />
    </>
  )
}

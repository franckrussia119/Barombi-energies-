import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import Icon from '@/components/Icon'
import CtaBand from '@/components/CtaBand'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { market } = getContent()
  return { title: market.title, description: market.items.map((m) => m.title).join(', ') }
}

export default function Market() {
  const { market: m } = getContent()
  return (
    <>
      <PageHero tag={m.tag} title={m.title} image={m.headerImage} />
      <section className="section">
        <div className="container">
          <div className="head center"><span className="tag">{m.sectionTag}</span><h2 className="h2">{m.sectionTitle}</h2></div>
          <div className="grid grid--sm">
            {m.items.map((x, i) => (
              <div key={i} className="feature feature--light">
                <div className="icon-box"><Icon name={x.icon} /></div>
                <h3>{x.title}</h3>
                <p>{x.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title={m.ctaTitle} text={m.ctaText} />
    </>
  )
}

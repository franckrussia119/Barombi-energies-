import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import Pic from '@/components/Pic'
import Icon from '@/components/Icon'
import CtaBand from '@/components/CtaBand'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { about } = getContent()
  return { title: 'About Us', description: about.story[0]?.slice(0, 160) }
}

export default function About() {
  const { about: a, site } = getContent()
  return (
    <>
      <PageHero tag="Who We Are" title={`About ${site.name}`} image={a.headerImage} />
      <section className="section">
        <div className="container split">
          <div>
            <span className="tag">{a.storyTag}</span>
            <h2 className="h2">{a.storyTitle}</h2>
            <div className="rule" />
            {a.story.filter(Boolean).map((p, i) => <p key={i} className="body">{p}</p>)}
            <Link href="/services" className="btn btn--primary" style={{ marginTop: '1rem' }}>Explore Our Services</Link>
          </div>
          {a.gallery.filter((g) => g.src).length > 0 && (
            <div className="mosaic">{a.gallery.filter((g) => g.src).slice(0, 4).map((g, i) => <Pic key={i} img={g} />)}</div>
          )}
        </div>
      </section>
      {a.stats.length > 0 && (
        <div className="stats stats--band">{a.stats.map((s, i) => <div key={i}><b>{s.value}</b><span>{s.label}</span></div>)}</div>
      )}
      {a.values.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <div className="head center"><span className="tag">{a.valuesTag}</span><h2 className="h2">{a.valuesTitle}</h2></div>
            <div className="grid grid--sm">
              {a.values.map((v, i) => (
                <div key={i} className="feature feature--light" style={{ textAlign: 'center' }}>
                  <div className="icon-box"><Icon name={v.icon} /></div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  )
}

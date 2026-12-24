import type { Metadata } from 'next'
import { MapPin } from 'lucide-react'
import PageHero from '@/components/PageHero'
import Pic from '@/components/Pic'
import CtaBand from '@/components/CtaBand'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { projects } = getContent()
  return { title: projects.title, description: projects.intro }
}

export default function Projects() {
  const { projects: p } = getContent()
  return (
    <>
      <PageHero tag={p.tag} title={p.title} image={p.headerImage} />
      <section className="section">
        <div className="container">
          {p.intro && <p className="lead" style={{ margin: '0 auto 3rem', textAlign: 'center' }}>{p.intro}</p>}
          <div className="grid">
            {p.items.map((x, i) => (
              <article key={i} className="project">
                <div className="project-media">
                  <Pic img={x.image} alt={x.title} />
                  {x.category && <span className="chip">{x.category}</span>}
                </div>
                <div className="project-body">
                  {x.location && <p className="loc"><MapPin size={13} aria-hidden /> {x.location}</p>}
                  <h3>{x.title}</h3>
                  {x.desc && <p>{x.desc}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

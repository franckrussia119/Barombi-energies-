import Link from 'next/link'
import type { Img } from '@/cms/types'

export default function PageHero({ tag, title, image, text }: { tag: string; title: string; image?: Img; text?: string }) {
  return (
    <section className={`page-hero${image?.src ? '' : ' page-hero--plain'}`}>
      {image?.src && <div className="page-hero-bg" style={{ backgroundImage: `url(${image.src})`, backgroundPosition: image.pos || 'center' }} />}
      <div className="container">
        {tag && <span className="tag" style={{ color: 'var(--sky-light)' }}>{tag}</span>}
        <h1>{title}</h1>
        {text ? <p className="lead" style={{ color: 'rgba(255,255,255,0.72)' }}>{text}</p> : <p className="crumbs"><Link href="/">Home</Link> / {title}</p>}
      </div>
    </section>
  )
}

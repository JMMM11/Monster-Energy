import Image from 'next/image'
import Link from 'next/link'
import type { Article } from '@/content/news'
import { photo, type PhotoId } from '@/content/photos'
import { day, href, tx, type Lang } from '@/lib/i18n'
import './blocks.css'

/** Photographs leaning on each other; a snapping row on phones, so it takes the focus to be scrolled with the arrows. */
export function Strip({ lang, ids }: { lang: Lang; ids: PhotoId[] }) {
  if (!ids.length) return null
  return <ul className="strip" tabIndex={0} aria-label={tx(lang)('Fotos', 'Photos')}>{ids.map(id => { const p = photo(id); return <li key={id}><Image src={p.src} alt={p.alt[lang]} fill sizes="(max-width: 860px) 82vw, 50vw" quality={75} style={{ objectPosition: p.focus }} /></li> })}</ul>
}

/** Related stories as big headlines. */
export function Headlines({ lang, items, title }: { lang: Lang; items: Article[]; title: string }) {
  if (!items.length) return null
  return (
    <section className="heads" aria-labelledby="heads-h">
      <div className="wrap">
        <h2 id="heads-h">{title}</h2>
        <ul>{items.map(x => <li key={x.slug}><Link href={href(lang, 'noticias', x.slug)}><h3>{x.title[lang]}</h3><p>{x.lead[lang]}<time dateTime={x.date}>{day(x.date, lang)}</time></p></Link></li>)}</ul>
      </div>
    </section>
  )
}

type Side = { href: string; name: string; photo: PhotoId | null }
/** Previous and next, each over its own photograph. */
export function Pager({ lang, label, prev, next }: { lang: Lang; label: string; prev: Side; next: Side }) {
  const t = tx(lang), side = (s: Side, back: boolean) => {
    const p = s.photo && photo(s.photo)
    return (
      <Link href={s.href} rel={back ? 'prev' : 'next'}>
        {p ? <Image src={p.src} alt="" fill sizes="52vw" quality={60} style={{ objectPosition: p.focus }} /> : <i className="slot" />}
        <span><small>{back ? t('Anterior', 'Previous') : t('Siguiente', 'Next')}</small>{s.name}</span>
      </Link>
    )
  }
  return <nav className="duo" aria-label={label}>{side(prev, true)}{side(next, false)}</nav>
}

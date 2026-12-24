'use client'
import Image from 'next/image'
import Link from 'next/link'
import { ViewTransition, useEffect, useRef } from 'react'
import { Choice } from '@/components/ui/Choice'
import { COVER, NEWS, TOPICS, type Article, type Topic } from '@/content/news'
import { photo } from '@/content/photos'
import { day, href, tx, type Lang } from '@/lib/i18n'
import { useQuery } from '@/lib/query'

const FIRST = 5, INSIDE = NEWS.filter(n => n !== COVER)
const ALL = ['1']

/** Topic and "load more" live in the address, so going back from a story lands on the same list. */
export function Stories({ lang }: { lang: Lang }) {
  const t = tx(lang), topics = Object.keys(TOPICS) as Topic[], ref = useRef<HTMLDivElement>(null), jump = useRef(false)
  const [topic, setTopic] = useQuery(t('tema', 'topic'), topics), [all, setAll] = useQuery(t('todas', 'all'), ALL)
  const list = topic ? NEWS.filter(n => n.topic === topic) : INSIDE, shown = topic || all ? list : list.slice(0, FIRST), left = list.length - shown.length
  // the button disappears under the reader's finger: focus goes to the first story it brought
  useEffect(() => { if (jump.current) { jump.current = false; ref.current?.querySelectorAll<HTMLElement>('h3 a')[FIRST]?.focus({ preventScroll: true }) } }, [all])
  return (
    <div ref={ref}>
      <form className="wrap nw-bar" data-js="" onSubmit={e => e.preventDefault()} aria-label={t('Filtro de noticias', 'News filter')}>
        <Choice legend={t('Tema', 'Topic')} name="topic" value={topic} onChange={setTopic} options={[{ value: '', label: t('Todo', 'Everything'), n: NEWS.length }, ...topics.map(k => ({ value: k, label: TOPICS[k][lang], n: NEWS.filter(n => n.topic === k).length }))]} />
        <p className="vh" aria-live="polite">{t(`${shown.length} noticias en pantalla`, `${shown.length} stories shown`)}</p>
      </form>
      <Spread lang={lang} list={shown} />
      {left > 0 && <noscript><Spread lang={lang} list={list.slice(FIRST)} /></noscript>}
      {left > 0 && <p className="wrap nw-more" data-js=""><button type="button" className="cta" onClick={() => { jump.current = true; setAll('1') }}>{t(`Cargar ${left} más`, `Load ${left} more`)}</button></p>}
    </div>
  )
}

type Kind = 'wide' | 'tall' | 'line' | 'right' | 'row' | 'flip' | 'field'
/** Magazine rhythm: the place in the list decides the size, a story without a picture becomes a block of colour. */
function kind(n: Article, i: number, total: number): Kind {
  const k: Kind = total === 1 ? 'row' : i < 2 ? (['wide', 'tall'] as const)[i]! : (['line', 'right', 'row', 'line', 'right', 'flip'] as const)[(i - 2) % 6]!
  return n.photo || k === 'line' ? k : 'field'
}

function Spread({ lang, list }: { lang: Lang; list: Article[] }) {
  return (
    <ul className="wrap nw-grid">
      {list.map((n, i) => (
        <ViewTransition key={n.slug} name={`news-${n.slug}`} default="none" update={{ filter: 'card', default: 'none' }} enter={{ filter: 'card-in', default: 'none' }} exit={{ filter: 'card-out', default: 'none' }}>
          <Story lang={lang} n={n} k={kind(n, i, list.length)} />
        </ViewTransition>
      ))}
    </ul>
  )
}

function Story({ lang, n, k }: { lang: Lang; n: Article; k: Kind }) {
  const p = n.photo && k !== 'line' ? photo(n.photo) : null
  return (
    <li className="nw" data-k={k} style={k === 'field' ? { background: n.tone } : undefined}>
      {p && <div className="nw-pic"><Image src={p.src} alt="" fill sizes={k === 'tall' ? '(max-width: 860px) 100vw, 32vw' : '(max-width: 860px) 100vw, 60vw'} quality={75} style={{ objectPosition: p.focus }} /></div>}
      <div className="nw-txt">
        {(k === 'line' || k === 'field') && <p className="nw-fig" aria-hidden="true">{n.figure.n[lang]}</p>}
        <h3><Link href={href(lang, 'noticias', n.slug)}>{n.title[lang]}</Link></h3>
        <p>{n.lead[lang]}</p>
        <p className="nw-when">{TOPICS[n.topic][lang]}, <time dateTime={n.date}>{day(n.date, lang)}</time></p>
      </div>
    </li>
  )
}

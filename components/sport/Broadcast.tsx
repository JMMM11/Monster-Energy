'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { href, tx, type Lang } from '@/lib/i18n'
import './broadcast.css'

export type Feed = { id: string; tab: string; title: string; where: string; src: string; focus: string; caption: string; sport: string; sportName: string; source: string; rows: { pos: number; name: string; note: string; value: string }[] }
const WIPE = 720 // ms the green plate needs to cross; the picture changes behind it half way

/** Results as a sports broadcast: a timing tower over the picture and a plate that wipes the screen between channels. */
export function Broadcast({ lang, feeds }: { lang: Lang; feeds: Feed[] }) {
  const t = tx(lang), [on, setOn] = useState(0), [next, setNext] = useState(0), [warm, setWarm] = useState(false)
  const plate = useRef<HTMLDivElement>(null), timer = useRef(0), tabs = useRef<(HTMLButtonElement | null)[]>([]), f = feeds[on]!
  useEffect(() => () => clearTimeout(timer.current), [])

  const go = (i: number, focus = false) => {
    if (focus) tabs.current[i]?.focus()
    if (i === next) return
    clearTimeout(timer.current); setNext(i)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setOn(i); return }
    const el = plate.current!, at = (x: number) => ({ transform: `translateX(${x}%) skewX(-10deg)` })
    el.getAnimations().forEach(a => a.cancel())
    el.animate([{ ...at(-120), easing: 'cubic-bezier(.5,0,.2,1)' }, { ...at(0), offset: 0.46 }, { ...at(0), offset: 0.56, easing: 'cubic-bezier(.8,0,.5,1)' }, at(120)], { duration: WIPE })
    timer.current = window.setTimeout(() => setOn(i), WIPE / 2)
  }
  const key = (e: React.KeyboardEvent) => {
    const n = feeds.length, to = { ArrowRight: (next + 1) % n, ArrowLeft: (next + n - 1) % n, Home: 0, End: n - 1 }[e.key]
    if (to !== undefined) { e.preventDefault(); go(to, true) }
  }
  return (
    <section className="tv" aria-labelledby="tv-h">
      <h2 id="tv-h" className="wrap">{t('Cómo acabó 2026', 'How 2026 ended')}</h2>
      <div className="tv-screen">
        {feeds.map((x, i) => (
          // the other pictures are fetched once somebody reaches for the channels
          warm || i === on ? <Image key={x.id} className="tv-pic" data-on={i === on ? '' : undefined} src={x.src} alt={i === on ? x.caption : ''} fill sizes="100vw" quality={75} style={{ objectPosition: x.focus }} /> : null
        ))}
        <div className="tv-tower" key={f.id} id="tv-panel" role="tabpanel" aria-labelledby={`tv-${f.id}`} aria-live="polite">
          <header><h3>{f.title}</h3><p>{f.where}</p></header>
          <ol>
            {f.rows.map((r, i) => (
              <li key={r.name} value={r.pos} data-win={r.pos === 1 ? '' : undefined} style={{ '--i': i } as React.CSSProperties}>
                <b>{r.pos}</b><span>{r.name}<small>{r.note}</small></span><strong>{r.value}</strong>
              </li>
            ))}
          </ol>
          <p className="tv-links"><Link className="link" href={href(lang, 'deportes', f.sport)}>{f.sportName}</Link> <a className="link" href={f.source} target="_blank" rel="noreferrer">{t('Ver la fuente', 'See the source')}</a></p>
        </div>
        <p className="tv-cap">{f.caption}</p>
        <div className="tv-plate" ref={plate} aria-hidden="true"><span>{feeds[next]!.tab}</span></div>
      </div>
      <div className="tv-tabs wrap" role="tablist" aria-label={t('Resultados de 2026', 'Results of 2026')} onKeyDown={key} onPointerEnter={() => setWarm(true)} onFocus={() => setWarm(true)}>
        {feeds.map((x, i) => (
          <button key={x.id} ref={el => { tabs.current[i] = el }} type="button" role="tab" id={`tv-${x.id}`} aria-selected={i === next} aria-controls="tv-panel" tabIndex={i === next ? 0 : -1} onClick={() => go(i)}><span>{x.tab}</span></button>
        ))}
      </div>
    </section>
  )
}

'use client'
import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { photo } from '@/content/photos'
import { YEARS } from '@/content/world'
import type { Lang } from '@/lib/i18n'

/** The brand's years on a mileage counter: the digits roll to the date being read and the field turns from juice to claw. */
export function Odometer({ lang, title }: { lang: Lang; title: string }) {
  const [at, setAt] = useState(0), list = useRef<HTMLOListElement>(null), year = YEARS[at]!.year
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setAt([...list.current!.children].indexOf(e.target)) }), { rootMargin: '-46% 0px -46%' })
    ;[...list.current!.children].forEach(li => io.observe(li))
    return () => io.disconnect()
  }, [])
  return (
    <section className="odo" data-era={year < 2002 ? 'juice' : 'claw'} aria-labelledby="odo-h">
      <div className="wrap odo-in">
        <div className="odo-side">
          <h2 id="odo-h">{title}</h2>
          <div className="odo-num" aria-hidden="true">{[...String(year)].map((d, i) => <span key={i}><b style={{ '--d': d } as CSSProperties}>{[...'0123456789'].map(n => <i key={n}>{n}</i>)}</b></span>)}</div>
        </div>
        <ol ref={list}>
          {YEARS.map(y => {
            const p = y.photo && photo(y.photo)
            return (
              <li key={y.year}>
                <time dateTime={String(y.year)}>{y.year}</time>
                <h3>{y.title[lang]}</h3>
                <p>{y.text[lang]}</p>
                {p && <div className="odo-pic"><Image src={p.src} alt={p.alt[lang]} fill sizes="(max-width: 860px) 90vw, 40vw" quality={75} style={{ objectPosition: p.focus }} /></div>}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

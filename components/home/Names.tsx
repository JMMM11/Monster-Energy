'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { href, tx, type Lang } from '@/lib/i18n'
import './names.css'

export type Name = { slug: string; name: string; short: string; note: string; line: string; src: string; focus: string; alt: string }

/** Surnames screen-printed in black on the brand's green. The one you point at opens up and its photograph gets its colour back. */
export function Names({ lang, items }: { lang: Lang; items: Name[] }) {
  const t = tx(lang), [on, setOn] = useState(0), [live, setLive] = useState(false), a = items[on]!
  return (
    <section className="names" aria-labelledby="names-h" onPointerLeave={() => setLive(false)}>
      <div className="wrap names-in">
        <header>
          <h2 id="names-h">{t('Quién lleva la garra', 'Who wears the claw')}</h2>
          <Link className="act" href={href(lang, 'atletas')}>{t('Todos los atletas', 'All athletes')}</Link>
        </header>
        <ul>
          {items.map((x, i) => (
            <li key={x.slug} data-on={i === on ? '' : undefined}>
              <Link href={href(lang, 'atletas', x.slug)} onPointerEnter={() => { setOn(i); setLive(true) }} onFocus={() => { setOn(i); setLive(true) }}>
                <span className="nm-card"><Image src={x.src} alt="" fill sizes="80vw" quality={60} style={{ objectPosition: x.focus }} /></span>
                <b>{x.short}<span className="vh">, {x.name}</span></b>
                <small>{x.note}</small>
              </Link>
            </li>
          ))}
        </ul>
        <figure data-live={live ? '' : undefined}>
          {items.map((x, i) => (
            <span key={x.slug} data-on={i === on ? '' : undefined} aria-hidden={i === on ? undefined : true}>
              <Image className="ink" src={x.src} alt={i === on ? x.alt : ''} fill sizes="(max-width: 860px) 1px, 40vw" quality={75} style={{ objectPosition: x.focus }} />
              <Image className="full" src={x.src} alt="" fill sizes="(max-width: 860px) 1px, 40vw" quality={75} style={{ objectPosition: x.focus }} />
            </span>
          ))}
          <figcaption><b>{a.name}</b> {a.line}</figcaption>
        </figure>
      </div>
    </section>
  )
}

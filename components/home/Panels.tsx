'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState, type CSSProperties } from 'react'
import { href, tx, type Lang } from '@/lib/i18n'
import './panels.css'

export type Panel = { slug: string; name: string; line: string; src: string; focus: string }
const OPEN = 46 // share of the row the open panel takes, in %
const LEAN = 9 // horizontal run of the slanted edge, in % of the row

/** Photographs leaning on each other. Every panel is as wide as the row and only slides, so opening one never triggers layout. */
export function Panels({ lang, items }: { lang: Lang; items: Panel[] }) {
  const t = tx(lang), [on, setOn] = useState(0), shut = (100 - OPEN) / (items.length - 1)
  return (
    <ul className="panels" data-in="">
      {items.map((s, i) => {
        const w = i === on ? OPEN : shut, x = i * shut + (i > on ? OPEN - shut : 0), subject = parseFloat(s.focus)
        const shift = Math.min(0, Math.max(w - 100, w / 2 + LEAN / 2 - subject))
        return (
          <li key={s.slug} data-on={i === on ? '' : undefined} style={{ '--i': i, '--x': x, '--shift': shift } as CSSProperties}>
            <Link href={href(lang, 'deportes', s.slug)} onPointerEnter={e => { if (e.pointerType === 'mouse') setOn(i) }} onFocus={() => setOn(i)}>
              <span className="pn-pic">
                <Image className="ink" src={s.src} alt="" fill sizes="(max-width: 860px) 90vw, 100vw" quality={60} style={{ objectPosition: s.focus }} />
                <Image className="full" src={s.src} alt="" fill sizes="(max-width: 860px) 90vw, 100vw" quality={60} style={{ objectPosition: s.focus }} />
              </span>
              <span className="pn-side" aria-hidden="true">{s.name}</span>
              <span className="pn-text"><b>{s.name}</b><span>{s.line}</span><span className="act">{t(`Entrar en ${s.name}`, `Go to ${s.name}`)}</span></span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

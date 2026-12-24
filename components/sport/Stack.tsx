'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState, type CSSProperties } from 'react'
import { href, tx, type Lang } from '@/lib/i18n'
import './stack.css'

export type Strip = { slug: string; name: string; line: string; src: string; focus: string; facts: { value: string; label: string }[] }

/** Ten strips stacked like a start list. The open one shows its whole photograph; the rest only slide, so nothing is laid out again. */
export function Stack({ lang, items }: { lang: Lang; items: Strip[] }) {
  const t = tx(lang), [on, setOn] = useState(0)
  return (
    <ul className="stack" style={{ '--n': items.length } as CSSProperties}>
      {items.map((s, i) => {
        const open = i === on, fy = parseFloat(s.focus.split(' ')[1] ?? '50')
        return (
          <li key={s.slug} data-on={open ? '' : undefined} style={{ '--i': i, '--push': i > on ? 1 : 0, '--fy': fy / 100 } as CSSProperties}>
            <div className="sk-pic">
              <Image className="ink" src={s.src} alt="" fill sizes="100vw" quality={60} style={{ objectPosition: s.focus }} />
              <Image className="full" src={s.src} alt="" fill sizes="100vw" quality={60} style={{ objectPosition: s.focus }} />
            </div>
            <h2><button type="button" aria-expanded={open} aria-controls={`sk-${s.slug}`} onClick={() => setOn(i)} onPointerEnter={e => { if (e.pointerType === 'mouse') setOn(i) }}>{s.name}</button></h2>
            {open && <Link className="sk-cover" href={href(lang, 'deportes', s.slug)} tabIndex={-1} aria-hidden="true" />}
            <div className="sk-body" id={`sk-${s.slug}`} inert={!open}>
              <div>
                <p>{s.line}</p>
                <Link className="act" href={href(lang, 'deportes', s.slug)}>{t(`Entrar en ${s.name}`, `Go to ${s.name}`)}</Link>
              </div>
              <dl>{s.facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

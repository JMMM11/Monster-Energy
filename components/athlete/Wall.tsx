'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Activity, ViewTransition, type CSSProperties } from 'react'
import { Rush, Slot } from '@/components/ui/atoms'
import { Choice } from '@/components/ui/Choice'
import { href, tx, type Lang } from '@/lib/i18n'
import { useQuery } from '@/lib/query'
import type { Tone } from './look'

export type Poster = { slug: string; name: string; short: string; role: string; sport: string; country: string; line: string; mark?: string; slot?: string; pic?: { src: string; focus: string }; tone: Tone; w: number; r: number }

/** Everybody as they come in the HTML, narrowed by the sport in the address. */
export function Wall({ lang, items, sports }: { lang: Lang; items: Poster[]; sports: { slug: string; name: string }[] }) {
  const t = tx(lang), [sport, set] = useQuery(t('deporte', 'sport'), sports.map(s => s.slug)), list = items.filter(i => !sport || i.sport === sport)
  return (
    <>
      <div className="wrap ath-bar" data-js="">
        <Choice legend={t('Deporte', 'Sport')} name="sport" value={sport} onChange={set} options={[{ value: '', label: t('Todos', 'Everyone'), n: items.length }, ...sports.map(s => ({ value: s.slug, label: s.name, n: items.filter(i => i.sport === s.slug).length }))]} />
      </div>
      <Posters lang={lang} items={list} />
    </>
  )
}

function Posters({ lang, items }: { lang: Lang; items: Poster[] }) {
  const t = tx(lang)
  return (
    <ul className="wall wrap">
      {items.map((p, i) => (
        <ViewTransition key={p.slug} name={`poster-${p.slug}`} default="none" update={{ filter: 'card', default: 'none' }} enter={{ filter: 'card-in', default: 'none' }} exit={{ filter: 'card-out', default: 'none' }}>
          <li style={{ '--w': p.w, '--r': `${p.r}deg` } as CSSProperties}>
            <Activity><Link className="poster" data-tone={p.tone} href={href(lang, 'atletas', p.slug)}>
              <span className="po-top"><b>{p.role}</b><span>{p.country}</span></span>
              <span className="po-pic">
                {p.pic
                  ? <><Image className="ink" src={p.pic.src} alt="" fill sizes={`(max-width: 860px) 92vw, ${Math.round(p.w * 8.4)}vw`} quality={75} loading={i < 2 ? 'eager' : 'lazy'} fetchPriority={i ? undefined : 'high'} style={{ objectPosition: p.pic.focus }} /><Image className="full" src={p.pic.src} alt="" fill sizes={`(max-width: 860px) 92vw, ${Math.round(p.w * 8.4)}vw`} quality={75} style={{ objectPosition: p.pic.focus }} /></>
                  : <Slot>{p.slot}</Slot>}
              </span>
              <h2><span className="vh">{p.name}</span>{p.short.split(/(?<=-)/).map(s => <Rush key={s} hidden text={s} em={4.4} />)}</h2>
              <span className="po-line">{p.line}</span>
              <span className="po-go">{t('Ver ficha', 'See profile')}</span>
              {p.mark && <span className="po-mark"><b>{p.mark}</b></span>}
            </Link></Activity>
          </li>
        </ViewTransition>
      ))}
    </ul>
  )
}

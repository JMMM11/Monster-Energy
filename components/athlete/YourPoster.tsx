'use client'
import Image from 'next/image'
import { useState } from 'react'
import { Rush } from '@/components/ui/atoms'
import { tx, type Lang } from '@/lib/i18n'

/** An empty poster: type a surname, pick a sport and see it printed like the rest of the wall. */
export function YourPoster({ lang, sports }: { lang: Lang; sports: { slug: string; name: string; src: string; focus: string }[] }) {
  const t = tx(lang), [name, setName] = useState(''), [on, setOn] = useState(0), s = sports[on]!, shown = name.trim() || t('Tu apellido', 'Your name')
  return (
    <>
      <form className="yp-form" onSubmit={e => e.preventDefault()}>
        <label htmlFor="yp-name">{t('Tu apellido', 'Your surname')}</label>
        <input id="yp-name" type="text" autoComplete="family-name" maxLength={16} spellCheck={false} value={name} onChange={e => setName(e.target.value.replace(/[^\p{L}\p{N} .'’-]/gu, ''))} />
        <fieldset>
          <legend>{t('Tu deporte', 'Your sport')}</legend>
          <div className="cat-set">{sports.map((x, i) => <label key={x.slug}><input type="radio" name="yp-sport" checked={i === on} onChange={() => setOn(i)} />{x.name}</label>)}</div>
        </fieldset>
      </form>
      <div className="poster yp" data-tone="green" aria-live="polite">
        <span className="po-top"><b>{s.name}</b><span>{t('Por confirmar', 'To be confirmed')}</span></span>
        <span className="po-pic">{sports.map((x, i) => <Image key={x.slug} className="ink" data-on={i === on ? '' : undefined} src={x.src} alt="" fill sizes="(max-width: 860px) 92vw, 44vw" quality={75} style={{ objectPosition: x.focus }} />)}</span>
        <Rush text={shown} em={4.4} />
      </div>
    </>
  )
}

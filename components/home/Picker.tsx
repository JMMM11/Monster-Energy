'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState, type CSSProperties } from 'react'
import { Rush } from '@/components/ui/atoms'
import type { Stage } from '@/content/products'
import { buy } from '@/lib/fly'
import { href, num, tx, type Lang } from '@/lib/i18n'
import { paint } from '@/lib/paint'
import './picker.css'

export type Pick = { slug: string; name: string; title: [string, string]; flavour: string; text: string; stage: Stage; caffeine?: number; sugars?: number; can: string }

/** Choose a can and the whole section becomes that can. */
export function Picker({ lang, items }: { lang: Lang; items: Pick[] }) {
  const t = tx(lang), box = useRef<HTMLDivElement>(null)
  const [{ i, last, dir }, set] = useState({ i: 0, last: null as number | null, dir: 1 })
  const p = items[i]!
  const choose = (n: number) => set(s => (n === s.i ? s : { i: n, last: s.i, dir: n > s.i ? 1 : -1 }))
  return (
    <section className="picker" aria-labelledby="picker-h" data-light={p.stage.light ? '' : undefined}
      style={{ ...paint(p.stage), '--dir': dir } as CSSProperties}>
      <div className="pk-floor" aria-hidden="true" />
      <div className="pk-head wrap">
        <h2 id="picker-h">{t('Encuentra tu Monster', 'Find your Monster')}</h2>
        <Link className="act" href={href(lang, 'bebidas')}>{t('Todo el catálogo', 'The full range')}</Link>
      </div>
      <div className="pk-stage wrap" ref={box}>
        <h3 className="pk-name" key={`name-${p.slug}`}><Rush text={p.title[0]} em={4.6} max="24vw" /><Rush text={p.title[1]} em={4.6} max="24vw" /></h3>
        {last !== null && <div className="pk-can gone" key={`gone-${last}-${i}`} aria-hidden="true"><Image src={`/media/cans/${items[last]!.slug}.webp`} alt="" width={520} height={1280} sizes="30vw" /></div>}
        <div className="pk-can now" key={p.slug} data-first={last === null ? '' : undefined}>
          <Image src={`/media/cans/${p.slug}.webp`} alt={t(`Lata de Monster ${p.name}`, `Monster ${p.name} can`)} width={520} height={1280} sizes="30vw" quality={85} />
          <span className="pk-mirror" aria-hidden="true"><Image src={`/media/cans/${p.slug}.webp`} alt="" width={520} height={1280} sizes="30vw" /></span>
        </div>
        <p className="pk-taste" aria-live="polite"><b>{p.flavour}</b> {p.text}</p>
        <div className="pk-facts">
          <dl>
            {p.caffeine != null && <div><dt>{t('Cafeína', 'Caffeine')}</dt><dd>{p.caffeine} mg</dd></div>}
            {p.sugars != null && <div><dt>{t('Azúcares', 'Sugars')}</dt><dd>{num(p.sugars, lang)} g</dd></div>}
          </dl>
          <p>{p.can}</p>
          <div className="pk-do">
            <button type="button" className="cta" onClick={() => void buy(p.slug, box.current)}>{t('Añadir al carrito', 'Add to cart')}</button>
            <Link className="act" href={href(lang, 'bebidas', p.slug)}>{t('Ver la lata', 'See the can')}</Link>
          </div>
        </div>
      </div>
      <fieldset className="pk-rail">
        <legend className="vh">{t('Elige una lata', 'Choose a can')}</legend>
        <div>
          {items.map((x, n) => (
            <label key={x.slug} title={x.name}>
              <input type="radio" name="can" value={x.slug} checked={n === i} onChange={() => choose(n)} onFocus={e => e.target.parentElement?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })} />
              <Image src={`/media/cans/${x.slug}.webp`} alt="" width={78} height={192} />
              <span className="vh">{x.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </section>
  )
}

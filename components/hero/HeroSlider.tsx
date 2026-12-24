'use client'
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Icon } from '@/components/ui/atoms'
import type { HeroSlide } from '@/content/hero'
import { add } from '@/lib/cart'
import { flyToCart } from '@/lib/fly'
import { href, tx, type Lang } from '@/lib/i18n'
import { mountHero, type HeroApi } from './engine'
import './hero.css'

const CAN = { width: 2048, x: 806, y: 134, w: 224, h: 564 } // the can inside every plate
const file = (slug: string, name: string) => `/media/hero/${slug}/${name}`

export function HeroSlider({ slides, lang }: { slides: (HeroSlide & { clip: boolean })[]; lang: Lang }) {
  const t = tx(lang), root = useRef<HTMLElement>(null), api = useRef<HeroApi>(null), [playing, setPlaying] = useState(true)

  useEffect(() => {
    const a = mountHero(root.current!)
    api.current = a
    return a.destroy
  }, [])

  async function buy(slug: string, el: HTMLElement) {
    api.current?.poke()
    const img = el.closest('.slide')!.querySelector<HTMLImageElement>('.mv:not(.ghost) .plate')!
    const r = img.getBoundingClientRect(), k = r.width / CAN.width
    await flyToCart(new DOMRect(r.left + CAN.x * k, r.top + CAN.y * k, CAN.w * k, CAN.h * k), { src: img.currentSrc, ...CAN })
    add(slug)
  }

  return (
    <section ref={root} className="hero" aria-roledescription={t('carrusel', 'carousel')} aria-label={t('Latas destacadas', 'Featured cans')} style={{ '--navInk': slides[0]!.vars['--navInk'] } as CSSProperties}>
      {slides.map((s, i) => {
        const H = i ? 'h2' : 'h1'
        return (
          <div key={s.slug} id={`hero-${s.slug}`} role="tabpanel" aria-labelledby={`tab-${s.slug}`} className={i ? 'slide' : 'slide is-on'}
            style={{ ...s.vars, '--img': `image-set(url("${file(s.slug, 'plate.avif')}") type("image/avif"), url("${file(s.slug, 'plate.webp')}") type("image/webp"))` } as CSSProperties}>
            <div className="art">
              <div className="mv">
                <picture>
                  <source type="image/avif" srcSet={file(s.slug, 'plate.avif')} />
                  <img className="plate" src={file(s.slug, 'plate.webp')} width={2048} height={1360} alt={s.alt[lang]} fetchPriority={i ? 'low' : 'high'} decoding="async" />
                </picture>
                <i className="mir l" /><i className="mir r" />
                {s.clip && (
                  <div className={i ? 'vid' : 'vid boot'} aria-hidden="true">
                    <picture>
                      <source type="image/avif" srcSet={file(s.slug, 'before.avif')} />
                      <img src={file(s.slug, 'before.webp')} width={2048} height={1360} alt="" fetchPriority={i ? 'low' : 'high'} />
                    </picture>
                    <video muted playsInline disablePictureInPicture crossOrigin="anonymous" preload={i ? 'metadata' : 'auto'} src={file(s.slug, 'entrance.mp4')} tabIndex={-1} />
                  </div>
                )}
                <i className="seam" />
              </div>
            </div>
            <div className="copy">
              <span className="pill">{s.pill[lang]}</span>
              <H><span>{s.title[0]} </span><span>{s.title[1]}</span></H>
              <p><span>{s.body[0][lang]} </span><span>{s.body[1][lang]}</span></p>
              <div className="row">
                <button type="button" className="btn fill" onClick={e => void buy(s.slug, e.currentTarget)}>{t('Añadir al carrito', 'Add to cart')}</button>
                <Link className="btn line" href={href(lang, 'bebidas', s.all ? undefined : s.slug)}>{s.more[lang]}</Link>
              </div>
            </div>
          </div>
        )
      })}
      <button type="button" className="side prev" aria-label={t('Lata anterior', 'Previous can')} onClick={() => api.current?.step(-1)}><Icon i="chev" /></button>
      <button type="button" className="side next" aria-label={t('Lata siguiente', 'Next can')} onClick={() => api.current?.step(1)}><Icon i="chev" /></button>
      <div className="rail">
        <div role="tablist" aria-label={t('Elegir lata', 'Choose a can')} style={{ display: 'contents' }}>
          {slides.map((s, i) => <button key={s.slug} type="button" role="tab" id={`tab-${s.slug}`} aria-controls={`hero-${s.slug}`} aria-selected={i === 0} tabIndex={i ? -1 : 0} aria-label={s.title.join(' ')} onClick={() => api.current?.go(i)} />)}
        </div>
        <button type="button" className="hold" aria-label={playing ? t('Pausar el pase de latas', 'Pause the slider') : t('Reanudar el pase de latas', 'Resume the slider')} onClick={() => { api.current?.setPlaying(!playing); setPlaying(!playing) }}>
          <Icon i={playing ? 'pause' : 'play'} />
        </button>
      </div>
    </section>
  )
}

import Image from 'next/image'
import { ViewTransition, type CSSProperties } from 'react'
import type { Layout, Product } from '@/content/products'
import { tx, type Lang } from '@/lib/i18n'
import './world.css'

/** Where each rendered set leaves room for the can, in % of its width (same numbers as tools/media/studio.py). */
const AT: Record<Layout, number> = { left: 66, right: 34, center: 50, tilt: 62 }
export type Can = Pick<Product, 'slug' | 'name' | 'layout' | 'photo'>

/** Rendered set of one drink. The parent says how tall it is (--H) and where the can stands across it (--x, 0 to 1). */
export function World({ slug, layout, eager, alt = '' }: Pick<Can, 'slug' | 'layout'> & { eager?: boolean; alt?: string }) {
  const f = `/media/sets/${slug}`
  return (
    <div className="world" style={{ '--at': AT[layout], '--set': `image-set(url("${f}.avif") type("image/avif"), url("${f}.webp") type("image/webp"))` } as CSSProperties}>
      <i /><i />
      <picture>
        <source type="image/avif" srcSet={`${f}.avif`} />
        {/* already encoded at its final size in both formats */}
        <img src={`${f}.webp`} width={1600} height={1000} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
      </picture>
    </div>
  )
}

/** The can on its spot in the set. It keeps one name across pages, so the browser can carry it from one to the next. */
export function Stand({ lang, p, sizes, eager, morph, alt }: { lang: Lang; p: Can; sizes: string; eager?: boolean; morph?: boolean; alt?: boolean }) {
  const t = tx(lang)
  const can = p.photo
    ? <div className="stand" data-tilt={p.layout === 'tilt' ? '' : undefined}><Image src={`/media/cans/${p.slug}.webp`} alt={alt ? t(`Lata de Monster ${p.name}`, `Monster ${p.name} can`) : ''} width={520} height={1280} sizes={sizes} quality={85} loading={eager ? 'eager' : 'lazy'} /></div>
    : <div className="stand can-slot"><p>[FOTO: {t(`lata de Monster ${p.name} de frente`, `front of the Monster ${p.name} can`)}]</p></div>
  return morph ? <ViewTransition name={`can-${p.slug}`} share="can" default="none">{can}</ViewTransition> : can
}

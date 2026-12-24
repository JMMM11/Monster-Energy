import Link from 'next/link'
import type { ReactNode } from 'react'
import { Rush } from '@/components/ui/atoms'
import type { Product } from '@/content/products'
import { href, type Lang } from '@/lib/i18n'
import { paint } from '@/lib/paint'
import { Stand, World } from './World'
import './card.css'

/** A can standing on a strip of its own set. Pointing at it raises the rest of the set behind the can. */
export function Card({ lang, p, wide, open, morph, eager, children, level: H = 'h2' }: { lang: Lang; p: Product; wide?: boolean; open?: boolean; morph?: boolean; eager?: boolean; children?: ReactNode; level?: 'h2' | 'h3' }) {
  return (
    <article className="pc" data-wide={wide ? '' : undefined} data-open={open ? '' : undefined} data-can="" style={paint(p.stage)}>
      <div className="pc-set"><World slug={p.slug} layout={p.layout} /></div>
      <Stand lang={lang} p={p} morph={morph} eager={eager} sizes="(max-width: 700px) 40vw, 200px" />
      <div className="pc-txt">
        <H><Link href={href(lang, 'bebidas', p.slug)}>{wide ? <><Rush text={p.title[0]} em={4.3} /><Rush text={p.title[1]} em={4.3} /></> : p.name}</Link></H>
        <p>{p.flavour[lang]}</p>
      </div>
      {children}
    </article>
  )
}

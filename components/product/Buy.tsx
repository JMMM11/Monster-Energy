'use client'
import { buy } from '@/lib/fly'
import { tx, type Lang } from '@/lib/i18n'

export const Buy = ({ slug, name, lang }: { slug: string; name: string; lang: Lang }) => (
  <button type="button" className="cta" data-js="" onClick={e => void buy(slug, e.currentTarget.closest('[data-can]'))}>{tx(lang)('Añadir al carrito', 'Add to cart')}<span className="vh"> {name}</span></button>
)

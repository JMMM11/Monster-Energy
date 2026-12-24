'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Icon } from '@/components/ui/atoms'
import { Sheet } from '@/components/ui/Sheet'
import { OFFICIAL } from '@/content/links'
import { PRODUCTS } from '@/content/products'
import { count, setQty, useCart } from '@/lib/cart'
import { href, tx, type Lang } from '@/lib/i18n'
import { paint } from '@/lib/paint'

export function CartPanel({ lang, open, onClose }: { lang: Lang; open: boolean; onClose(): void }) {
  const t = tx(lang), cart = useCart(), n = count(cart), [copied, setCopied] = useState<'ok' | 'no' | null>(null)
  const lines = PRODUCTS.filter(p => cart[p.slug])
  async function copy() {
    try { await navigator.clipboard.writeText(lines.map(p => `${cart[p.slug]} x Monster ${p.name}`).join('\n')); setCopied('ok') } catch { setCopied('no') }
  }
  return (
    <Sheet open={open} onClose={() => { setCopied(null); onClose() }} label={t('Carrito', 'Cart')} close={t('Cerrar el carrito', 'Close the cart')} side="right">
      <div className="cart">
        <h2>{n ? t(n === 1 ? '1 lata' : `${n} latas`, n === 1 ? '1 can' : `${n} cans`) : t('Ni una lata', 'Not a single can')}</h2>
        {n ? (
          <>
            <ul>
              {lines.map(p => (
                <li key={p.slug} style={paint(p.stage)}>
                  <Link className="cart-can" href={href(lang, 'bebidas', p.slug)} onClick={onClose} tabIndex={-1} aria-hidden="true">{p.photo && <Image src={`/media/cans/${p.slug}.webp`} alt="" width={52} height={128} />}</Link>
                  <div>
                    <Link href={href(lang, 'bebidas', p.slug)} onClick={onClose}><b>{p.name}</b></Link>
                    <span>{p.sizes[0]}</span>
                    <button type="button" className="link" onClick={() => setQty(p.slug, 0)}>{t('Quitar', 'Remove')}<span className="vh"> {p.name}</span></button>
                  </div>
                  <div className="qty" role="group" aria-label={t(`Cantidad de ${p.name}`, `Quantity of ${p.name}`)}>
                    <button type="button" aria-label={t('Una menos', 'One less')} onClick={() => setQty(p.slug, cart[p.slug]! - 1)}><Icon i="minus" /></button>
                    <output aria-live="polite">{cart[p.slug]}</output>
                    <button type="button" aria-label={t('Una más', 'One more')} disabled={cart[p.slug]! >= 99} onClick={() => setQty(p.slug, cart[p.slug]! + 1)}><Icon i="plus" /></button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cart-end">
              <p>{t('Esta web es un proyecto conceptual: no cobra ni envía. Lleva tu lista a un punto de venta oficial.', 'This site is a concept project: it takes no payments and ships nothing. Take your list to an official retailer.')}</p>
              <a className="cta" href={OFFICIAL.buy} target="_blank" rel="noreferrer">{t('Dónde comprar', 'Where to buy')}</a>
              <button type="button" className="act" onClick={() => void copy()}>{copied === 'ok' ? t('Lista copiada', 'List copied') : copied === 'no' ? t('No se pudo copiar', 'Could not copy') : t('Copiar la lista', 'Copy the list')}</button>
            </div>
          </>
        ) : (
          <div className="cart-none">
            <p>{t('Añade una desde el catálogo y aparecerá aquí, también la próxima vez que entres.', 'Add one from the range and it will show up here, next time you visit too.')}</p>
            <Link className="cta" href={href(lang, 'bebidas')} onClick={onClose}>{t('Ver las bebidas', 'See the drinks')}</Link>
          </div>
        )}
      </div>
    </Sheet>
  )
}

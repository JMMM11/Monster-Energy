'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useSelectedLayoutSegments } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/atoms'
import { Sheet } from '@/components/ui/Sheet'
import type { Family, Stage } from '@/content/products'
import { count, useCart } from '@/lib/cart'
import { href, tx, type Lang, type Section } from '@/lib/i18n'
import { paint } from '@/lib/paint'
import { CartPanel } from './CartPanel'
import { Search } from './Search'
import './header.css'

export type NavData = {
  families: { id: Family; name: string; n: number }[]
  drinks: { slug: string; name: string; family: Family }[]
  star: { slug: string; name: string; line: string; stage: Stage }
  sports: { slug: string; name: string; line: string; src: string; focus: string }[]
}
type Mega = 'bebidas' | 'deportes'

export function Header({ lang, data }: { lang: Lang; data: NavData }) {
  const t = tx(lang), segments = useSelectedLayoutSegments(), here = segments[0] as Section | undefined
  const [mega, setMega] = useState<Mega | null>(null), [sheet, setSheet] = useState<'menu' | 'cart' | 'search' | null>(null), [scrolled, setScrolled] = useState(false)
  const bar = useRef<HTMLElement>(null), timer = useRef(0)
  const nav: { s: Section; label: string; mega?: Mega }[] = [
    { s: 'bebidas', label: t('Bebidas', 'Drinks'), mega: 'bebidas' }, { s: 'deportes', label: t('Deportes', 'Sports'), mega: 'deportes' }, { s: 'atletas', label: t('Atletas', 'Athletes') },
    { s: 'eventos', label: t('Eventos', 'Events') }, { s: 'noticias', label: t('Noticias', 'News') }, { s: 'monster-world', label: 'Monster World' },
  ]
  const other: Lang = lang === 'es' ? 'en' : 'es'

  useEffect(() => {
    const f = () => setScrolled(scrollY > 80)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    if (!mega) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMega(null); bar.current?.querySelector<HTMLElement>(`[aria-controls="mega-${mega}"]`)?.focus() } }
    const out = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setMega(null) }
    addEventListener('keydown', key); addEventListener('pointerdown', out)
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', out) }
  }, [mega])

  // a mouse passing by does not open the panel; one that stops does
  function hover(e: React.PointerEvent, m: Mega | null, wait: number) { if (e.pointerType === 'mouse') { clearTimeout(timer.current); timer.current = window.setTimeout(() => setMega(m), wait) } }
  function close() { clearTimeout(timer.current); setMega(null); setSheet(null) }

  return (
    <header ref={bar} className="bar" data-solid={scrolled || mega ? '' : undefined} data-small={scrolled ? '' : undefined} onPointerLeave={e => hover(e, null, 220)}
      onBlur={e => { if (mega && e.relatedTarget && !bar.current?.contains(e.relatedTarget as Node)) setMega(null) }}>
      <div className="bar-in">
        <Link className="logo" href={href(lang)} aria-label={t('Monster Energy, inicio', 'Monster Energy, home')} onClick={close} onPointerEnter={e => hover(e, null, 0)}>
          <Image src="/media/brand/monster-energy.webp" alt="" width={881} height={400} sizes="180px" quality={85} loading="eager" />
        </Link>
        <nav aria-label={t('Principal', 'Main')}>
          <ul>
            {nav.map(n => (
              <li key={n.s} onPointerEnter={e => hover(e, n.mega ?? null, mega ? 60 : 130)}>
                <Link href={href(lang, n.s)} aria-current={here === n.s ? (segments.length > 1 ? 'true' : 'page') : undefined} onClick={close}>{n.label}</Link>
                {n.mega && <button type="button" aria-expanded={mega === n.mega} aria-controls={`mega-${n.mega}`} aria-label={t(`Desplegar ${n.label}`, `Open ${n.label}`)} onClick={() => { clearTimeout(timer.current); setMega(mega === n.mega ? null : n.mega!) }}><Icon i="chev" /></button>}
              </li>
            ))}
          </ul>
        </nav>
        <div className="tools" onPointerEnter={e => hover(e, null, 60)}>
          <Link className="lang" href={href(other, here, segments[1])} hrefLang={other} lang={other} aria-label={other === 'en' ? 'EN, read this page in English' : 'ES, leer esta página en español'}>{other.toUpperCase()}</Link>
          <button type="button" className="tool" aria-label={t('Buscar', 'Search')} aria-haspopup="dialog" onClick={() => { close(); setSheet('search') }}><Icon i="search" /></button>
          <CartPill lang={lang} onClick={() => { close(); setSheet('cart') }} />
          <button type="button" className="tool burger" aria-label={t('Abrir el menú', 'Open the menu')} aria-haspopup="dialog" onClick={() => { close(); setSheet('menu') }}><Icon i="menu" /></button>
        </div>
      </div>

      {mega === 'bebidas' && <Drinks lang={lang} data={data} onGo={close} />}
      {mega === 'deportes' && <Sports lang={lang} data={data} onGo={close} />}

      <Sheet open={sheet === 'menu'} onClose={() => setSheet(null)} label={t('Menú', 'Menu')} close={t('Cerrar el menú', 'Close the menu')} side="full">
        <nav className="menu" aria-label={t('Menú', 'Menu')}>
          <ul>{nav.map((n, i) => <li key={n.s} style={{ '--i': i } as React.CSSProperties}><Link href={href(lang, n.s)} aria-current={here === n.s ? 'page' : undefined} onClick={close}>{n.label}</Link></li>)}</ul>
          <p>
            <Link href={href(lang, 'faq')} onClick={close}>{t('Preguntas', 'FAQ')}</Link>
            <Link href={href(lang, 'contacto')} onClick={close}>{t('Contacto', 'Contact')}</Link>
            <Link href={href(other, here, segments[1])} hrefLang={other} lang={other} onClick={close}>{other === 'en' ? 'English' : 'Español'}</Link>
          </p>
        </nav>
      </Sheet>
      <Search lang={lang} open={sheet === 'search'} onClose={() => setSheet(null)} />
      <CartPanel lang={lang} open={sheet === 'cart'} onClose={() => setSheet(null)} />
    </header>
  )
}

function CartPill({ lang, onClick }: { lang: Lang; onClick(): void }) {
  const t = tx(lang), n = count(useCart()), pill = useRef<HTMLButtonElement>(null), badge = useRef<HTMLSpanElement>(null), last = useRef<number | null>(null)
  useEffect(() => {
    const before = last.current
    last.current = n
    if (before === null || n <= before || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const s = (x: number, y = x) => ({ transform: `scale(${x}, ${y})` })
    pill.current?.animate([s(1), { ...s(1.14, .84), offset: .28 }, { ...s(.95, 1.08), offset: .58 }, { ...s(1.02, .98), offset: .8 }, s(1)], { duration: 560, easing: 'ease-out' })
    badge.current?.animate([s(before ? 1 : 0), { ...s(1.35), offset: .45 }, s(1)], { duration: 420, easing: 'cubic-bezier(.2,.7,.3,1)' })
  }, [n])
  return (
    <button ref={pill} type="button" className="cart-pill" data-cart="" aria-haspopup="dialog" aria-label={t(`Carrito, ${n} ${n === 1 ? 'lata' : 'latas'}`, `Cart, ${n} ${n === 1 ? 'item' : 'items'}`)} onClick={onClick}>
      {t('Carrito', 'Cart')}
      {n > 0 && <span ref={badge} className="badge" aria-hidden="true">{n}</span>}
    </button>
  )
}

/** The whole range standing in line; pointing at a family dims the rest (header.css). */
function Drinks({ lang, data, onGo }: { lang: Lang; data: NavData; onGo(): void }) {
  const t = tx(lang), { star } = data
  return (
    <div className="mega drinks" id="mega-bebidas">
      <div className="mega-in">
        <ul className="fam">
          {data.families.map(f => <li key={f.id}><Link data-f={f.id} href={`${href(lang, 'bebidas')}?${t('familia', 'family')}=${f.id}`} onClick={onGo}>{f.name}<span>{f.n}</span></Link></li>)}
          <li><Link className="act" href={href(lang, 'bebidas')} onClick={onGo}>{t('Todo el catálogo', 'The full range')}</Link></li>
        </ul>
        <ul className="line">
          {data.drinks.map(d => <li key={d.slug} data-f={d.family}><Link href={href(lang, 'bebidas', d.slug)} onClick={onGo}><Image src={`/media/cans/${d.slug}.webp`} alt="" width={104} height={256} /><span>{d.name}</span></Link></li>)}
        </ul>
        <Link className="star" href={href(lang, 'bebidas', star.slug)} onClick={onGo} style={paint(star.stage)}>
          <Image src={`/media/cans/${star.slug}.webp`} alt="" width={260} height={640} />
          <b>{star.name}</b><span>{star.line}</span>
        </Link>
      </div>
    </div>
  )
}

function Sports({ lang, data, onGo }: { lang: Lang; data: NavData; onGo(): void }) {
  const t = tx(lang), [i, setI] = useState(0), s = data.sports[i]!
  return (
    <div className="mega sports" id="mega-deportes">
      <div className="mega-in">
        <ul className="disc">
          {data.sports.map((x, n) => <li key={x.slug}><Link href={href(lang, 'deportes', x.slug)} data-on={n === i ? '' : undefined} onPointerEnter={() => setI(n)} onFocus={() => setI(n)} onClick={onGo}>{x.name}</Link></li>)}
          <li><Link className="act" href={href(lang, 'deportes')} onClick={onGo}>{t('Todos los deportes', 'All sports')}</Link></li>
        </ul>
        <figure>
          {data.sports.map((x, n) => <Image key={x.slug} src={x.src} alt="" fill sizes="60vw" quality={60} style={{ objectPosition: x.focus }} data-on={n === i ? '' : undefined} />)}
          <figcaption>{s.line}</figcaption>
        </figure>
      </div>
    </div>
  )
}

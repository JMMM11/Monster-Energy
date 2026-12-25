'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { Rush } from '@/components/ui/atoms'
import { DragTip } from '@/components/ui/DragTip'
import { OFFICIAL } from '@/content/links'
import { href, tx, type Lang } from '@/lib/i18n'

/* place on the wall in %, turn in degrees and width in vw, for wide screens and for phones (null: not there) */
type Spot = [x: number, y: number, turn: number, w: number]
type Sticker = { id: string; at: Spot; phone: Spot | null; to?: string; out?: boolean; body: ReactNode }

function stickers(lang: Lang): Sticker[] {
  const t = tx(lang), hello = (name: string) => <><b>{t('Hola, me llamo', 'Hello, my name is')}</b><em>{name}</em></>
  return [
    { id: 'logo', at: [3.4, 12, -6, 15.5], phone: [5, 10.5, -6, 43], to: href(lang), body: <Image src="/media/brand/monster-energy.webp" alt={t('Monster Energy, inicio', 'Monster Energy, home')} width={881} height={400} sizes="(max-width: 860px) 40vw, 15vw" draggable={false} /> },
    { id: 'bumper', at: [21.5, 14.5, 3, 22], phone: null, body: <>Suicidal<br />Tendencies</> },
    { id: 'hello', at: [47, 11.5, -5, 13], phone: [7, 26.5, 5, 37], body: hello('Risk') },
    { id: 'burst', at: [64.5, 10, 11, 11.5], phone: [40, 23.5, 10, 28], to: href(lang, 'bebidas'), body: <span><b>+300</b>{t('sabores en el mundo', 'flavours worldwide')}</span> },
    { id: 'can', at: [85.6, 13, 8, 11.6], phone: [73, 9.5, 8, 22], to: href(lang, 'bebidas', 'original-green'), body: <Image src="/media/cans/original-green.webp" alt="Monster Energy Original" width={520} height={1280} sizes="(max-width: 860px) 26vw, 12vw" draggable={false} /> },
    { id: 'rider', at: [-1.5, 62, -4, 27], phone: [-5, 55, -5, 66], to: href(lang, 'deportes', 'motocross'), body: <Image src="/media/cutouts/fmx.webp" alt="Motocross" width={1920} height={1280} sizes="(max-width: 860px) 72vw, 27vw" draggable={false} /> },
    { id: 'vinyl', at: [28, 70, -12, 11.5], phone: [62, 57, 14, 32], body: <span>Scratch<br />Academy</span> },
    { id: 'barber', at: [42.5, 73, -4, 15], phone: [4, 80, -4, 42], body: <span>June da Barber</span> },
    { id: 'plate', at: [59.5, 71.5, 5, 14], phone: [52, 80.5, 4, 42], body: <><small>California</small>SD Customs</> },
    { id: 'army', at: [74.5, 66, -4, 15.5], phone: [45, 72, -3, 46], to: OFFICIAL.army, out: true, body: 'Monster Army' },
    { id: 'hello', at: [86.5, 71, 7, 12], phone: null, body: hello('Hiero Veiga') },
    { id: 'spin', at: [73.5, 80, 176, 11], phone: null, body: <>Bboy Jeffro</> },
  ]
}

/** A painted shutter covered in stickers. They peel off and stick wherever they are dropped; scrolling rolls the shutter up over the stage. */
export function Shutter({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = tx(lang), root = useRef<HTMLDivElement>(null), top = useRef(20), drag = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let off = () => {}, gone = false
    void import('@/lib/gsap').then(({ gsap }) => {
      if (gone) return
      const ctx = gsap.context(() => {
        gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true } })
          .to('.mw-roll', { yPercent: -101, duration: 1 }, 0)
          .fromTo('.mw-stage img', { scale: 1.14 }, { scale: 1, duration: 1 }, 0)
      }, root)
      off = () => ctx.revert()
    })
    return () => { gone = true; off() }
  }, [])

  const down = (e: PointerEvent<HTMLElement>) => {
    if (e.button) return
    const [ox = 0, oy = 0] = (e.currentTarget.style.translate || '0 0').split(' ').map(parseFloat)
    drag.current = { x: e.clientX, y: e.clientY, ox, oy, moved: false }
  }
  const move = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current, el = e.currentTarget
    if (!d) return
    const dx = e.clientX - d.x, dy = e.clientY - d.y
    if (!d.moved) { if (Math.hypot(dx, dy) < 6) return; d.moved = true; el.setPointerCapture(e.pointerId); el.dataset.up = ''; el.style.zIndex = String(++top.current) }
    el.style.translate = `${d.ox + dx}px ${d.oy + dy}px`
  }
  // `drag` stays set until the click that follows a drop, so that click does not open the link
  const drop = (e: PointerEvent<HTMLElement>) => { delete e.currentTarget.dataset.up; if (!drag.current?.moved) drag.current = null; else setTimeout(() => { drag.current = null }) }

  return (
    <div ref={root} className="mw-open">
      <div className="mw-stick">
        <div className="mw-roll">
          <h1 className="mw-paint"><Rush text="Monster" em={6} /><Rush text="World" em={4.75} /></h1>
          <i className="mw-slats" aria-hidden="true" />
          <ul className="mw-wall" data-bleed="" aria-label={t('Pegatinas', 'Stickers')} onDragStart={e => e.preventDefault()}>
            {stickers(lang).map(({ id, at, phone, to, out, body }, i) => {
              const [x, y, r, w] = at, [px, py, pr, pw] = phone ?? at
              return (
                <li key={i} className="stk" data-phone={phone ? undefined : 'no'} onPointerDown={down} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop} onClickCapture={e => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation() } }}
                  style={{ '--x': `${x}%`, '--y': `${y}%`, '--r': `${r}deg`, '--w': `${w}vw`, '--px': `${px}%`, '--py': `${py}%`, '--pr': `${pr}deg`, '--pw': `${pw}vw`, '--i': i } as CSSProperties}>
                  {to ? out ? <a className={`s-${id}`} href={to} target="_blank" rel="noreferrer">{body}</a> : <Link className={`s-${id}`} href={to}>{body}</Link> : <p className={`s-${id}`}>{body}</p>}
                </li>
              )
            })}
          </ul>
          <i className="mw-slats soft" aria-hidden="true" />
          <DragTip>{t('Arrastra', 'Drag')}</DragTip>
          <p className="mw-rail">{t('Las pegatinas se despegan. Arrástralas.', 'The stickers peel off. Drag them.')}</p>
        </div>
        <div className="mw-stage">{children}</div>
      </div>
    </div>
  )
}

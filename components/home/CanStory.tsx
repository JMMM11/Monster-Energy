'use client'
import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { CanView, Pose } from '@/components/three/can'
import { tx, type Lang } from '@/lib/i18n'
import './story.css'

const POSES: Pose[] = [
  { yaw: -16, up: 3, dist: 3.5, at: 1.02, side: 0.34 },
  { yaw: 12, up: 5, dist: 2.9, at: 0.4, side: -0.36 },
  { yaw: 24, up: 34, dist: 3.4, at: 1.5, side: 0.32 },
  { yaw: -6, up: 4, dist: 6.4, at: 0.86, side: -0.3 },
]
const mix = (a: number, b: number, k: number) => a + (b - a) * k
/** Where the can stands on each stop (vw) and half its width (svh): the figure gets what is left. `em` is the figure's own width. */
const room = (i: number, em: number) => ({ '--can': `${50 + 50 * Math.abs(POSES[i]!.side)}vw`, '--half': `${(88 / POSES[i]!.dist).toFixed(1)}svh`, '--em': em }) as CSSProperties
/** Rests on every stage and travels only in the middle third between two of them. */
function between(p: number): Pose {
  const x = p * (POSES.length - 1), i = Math.min(POSES.length - 2, Math.floor(x)), c = Math.min(1, Math.max(0, (x - i - 0.25) / 0.5)), k = c * c * (3 - 2 * c), a = POSES[i]!, b = POSES[i + 1]!
  return { yaw: mix(a.yaw, b.yaw, k), up: mix(a.up, b.up, k), dist: mix(a.dist, b.dist, k), at: mix(a.at, b.at, k), side: mix(a.side, b.side, k) }
}

/** The can stays put while the page scrolls past it: four things printed on or known about it, each with its own camera. */
export function CanStory({ lang }: { lang: Lang }) {
  const t = tx(lang), root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), [on, setOn] = useState(0), [gl, setGl] = useState(false)
  const stages = [
    { big: '2002', em: 2.1, h: t('La primera lata', 'The first can'), p: t('18 de abril, Corona, California. Hansen Natural pone a la venta una lata negra con tres zarpazos verdes. Años después la empresa se cambió el nombre por el de la bebida.', '18 April, Corona, California. Hansen Natural puts a black can with three green claw marks on sale. Years later the company took the name of the drink.') },
    { big: '32 mg', em: 2.48, h: t('Lo que avisa la etiqueta', 'What the label warns about'), p: t('Es la cafeína que hay en 100 ml. Una lata de 500 suma 160 mg. Contenido elevado: no recomendado para niños ni mujeres embarazadas o en período de lactancia.', 'That is the caffeine in 100 ml. A 500 ml can adds up to 160 mg. High caffeine content: not recommended for children or pregnant or breast-feeding women.') },
    { big: t('Código', 'Code'), em: lang === 'es' ? 2.95 : 2.2, h: t('Cada lata va marcada', 'Every can is marked'), p: t('El código de producción está impreso en la lata. Tenlo a mano si escribes a la marca por un problema: es lo primero que piden.', 'The production code is printed on the can. Have it at hand if you write to the brand about a problem: it is the first thing they ask for.') },
    { big: t('97 %', '97%'), em: 1.99, h: t('Aluminio que vuelve', 'Aluminium that comes back'), p: t('Es la parte de sus productos que la marca envasa en latas de aluminio reciclables. El metal ya lleva entre un 68 y un 73 % de aluminio reciclado.', 'That is the share of its products the brand packs in recyclable aluminium cans. The metal already holds between 68 and 73% recycled aluminium.') },
  ]

  useEffect(() => {
    const el = root.current!, still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still) return
    let view: CanView | null = null, off = () => {}, gone = false, p = 0, dx = 0
    const pose = () => { const q = between(p); view?.pose({ ...q, yaw: q.yaw + dx }) }
    const move = (e: PointerEvent) => { if (e.pointerType === 'mouse') { dx = (e.clientX / innerWidth - 0.5) * 12; pose() } }
    // three.js is only fetched when the section is about to arrive
    const io = new IntersectionObserver(([e]) => {
      if (!e!.isIntersecting) return
      io.disconnect()
      void import('@/lib/gsap').then(({ ScrollTrigger }) => {
        if (gone) return
        const st = ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', onUpdate: s => { p = s.progress; setOn(Math.round(p * (stages.length - 1))); pose() } })
        off = () => st.kill()
      })
      void import('@/components/three/can').then(m => m.mountCan(canvas.current!, { label: '/media/labels/original-green.webp' })).then(v => {
        if (gone) { v.destroy(); return }
        view = v; pose(); setGl(true)
      }).catch(() => { /* no WebGL: the photograph of the can stays in its place */ })
    }, { rootMargin: '900px 0px' })
    io.observe(el); el.addEventListener('pointermove', move)
    return () => { gone = true; io.disconnect(); off(); view?.destroy(); el.removeEventListener('pointermove', move) }
  // eslint-disable-next-line react-hooks/exhaustive-deps -- stages only changes with the language, which remounts the page
  }, [])

  return (
    <section ref={root} className="story" aria-labelledby="story-h" data-gl={gl ? '' : undefined}>
      <div className="story-pin">
        <h2 id="story-h" className="wrap">{t('Una lata, de cerca', 'One can, up close')}</h2>
        <Image className="story-photo" src="/media/cans/original-green.webp" alt={t('Lata de Monster Energy Original', 'Monster Energy Original can')} width={520} height={1280} sizes="30vw" />
        <canvas ref={canvas} aria-hidden="true" />
        <ol>
          {stages.map((s, i) => (
            <li key={s.big} data-on={i === on ? '' : undefined} style={room(i, s.em)}>
              <b aria-hidden="true">{s.big}</b>
              <div className="wrap"><div><h3>{s.h}</h3><p><span className="vh">{s.big}. </span>{s.p}</p></div></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

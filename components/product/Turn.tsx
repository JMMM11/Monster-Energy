'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { CanView, Pose } from '@/components/three/can'
import { DragTip } from '@/components/ui/DragTip'
import { tx, type Lang } from '@/lib/i18n'

const MAX = 32 // degrees: past this the photograph of the label runs out
const VIEWS = [
  { es: 'Entera', en: 'Whole can', pose: { up: 4, dist: 5.7, at: 0.86, side: 0 } },
  { es: 'La garra', en: 'The claw', pose: { up: 2, dist: 3, at: 1.05, side: 0 } },
  { es: 'La tapa', en: 'The lid', pose: { up: 38, dist: 3.7, at: 1.45, side: 0 } },
] satisfies { es: string; en: string; pose: Omit<Pose, 'yaw'> }[]

/** The real label on a 3D can. Drag it, or use the slider and the arrow keys. */
export function Turn({ lang, slug, name, rim }: { lang: Lang; slug: string; name: string; rim: string }) {
  const t = tx(lang), canvas = useRef<HTMLCanvasElement>(null), api = useRef<CanView>(null), drag = useRef<{ x: number; yaw: number } | null>(null)
  const [yaw, setYaw] = useState(-14), [view, setView] = useState(0), [state, setState] = useState<'wait' | 'on' | 'off'>('wait')

  useEffect(() => {
    let gone = false
    const io = new IntersectionObserver(([e]) => {
      if (!e!.isIntersecting) return
      io.disconnect()
      void import('@/components/three/can').then(m => m.mountCan(canvas.current!, { label: `/media/labels/${slug}.webp`, rim })).then(v => {
        if (gone) { v.destroy(); return }
        api.current = v; setState('on')
      }).catch(() => { if (!gone) setState('off') }) // no WebGL: the photograph stays
    }, { rootMargin: '500px 0px' })
    io.observe(canvas.current!)
    return () => { gone = true; io.disconnect(); api.current?.destroy(); api.current = null }
  }, [slug, rim])
  useEffect(() => { api.current?.pose({ ...VIEWS[view]!.pose, yaw }) }, [yaw, view, state])

  const turn = (v: number) => setYaw(Math.round(Math.min(MAX, Math.max(-MAX, v))))
  return (
    <div className="turn" data-state={state}>
      <Image className="turn-photo" src={`/media/cans/${slug}.webp`} alt={t(`Lata de Monster ${name}`, `Monster ${name} can`)} width={520} height={1280} sizes="260px" />
      <canvas ref={canvas} aria-hidden="true"
        onPointerDown={e => { drag.current = { x: e.clientX, yaw }; e.currentTarget.setPointerCapture(e.pointerId) }}
        onPointerMove={e => { if (drag.current) turn(drag.current.yaw + ((e.clientX - drag.current.x) / e.currentTarget.clientWidth) * 150) }}
        onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }} />
      {state === 'on' && <DragTip>{t('Arrastra', 'Drag')}</DragTip>}
      {state !== 'off' && (
        <div className="turn-bar">
          <label><span>{t('Girar', 'Turn')}</span><input type="range" min={-MAX} max={MAX} value={yaw} disabled={state === 'wait'} onChange={e => turn(+e.target.value)} aria-valuetext={t(`${yaw} grados`, `${yaw} degrees`)} /></label>
          <fieldset>
            <legend className="vh">{t('Encuadre', 'Framing')}</legend>
            {VIEWS.map((v, i) => <label key={v.es}><input type="radio" name="view" checked={i === view} disabled={state === 'wait'} onChange={() => setView(i)} />{v[lang]}</label>)}
          </fieldset>
        </div>
      )}
    </div>
  )
}

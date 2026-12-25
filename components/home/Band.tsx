'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/atoms'
import { tx, type Lang } from '@/lib/i18n'
import './band.css'

/** Printed tape across the join between the slider and the page: real sports, with real cans lying between them. */
export function Band({ lang, words, cans }: { lang: Lang; words: string[]; cans: string[] }) {
  const t = tx(lang), root = useRef<HTMLElement>(null), [run, setRun] = useState(true)
  useEffect(() => { // out of sight it rests
    const io = new IntersectionObserver(([e]) => { root.current?.toggleAttribute('data-away', !e!.isIntersecting) })
    io.observe(root.current!)
    return () => io.disconnect()
  }, [])
  const strip = (copy: boolean) => (
    <ul aria-hidden={copy || undefined}>
      {words.map((w, i) => <li key={w}><span>{w}</span><Image src={`/media/cans/${cans[i % cans.length]}.webp`} alt="" width={52} height={128} /></li>)}
    </ul>
  )
  return (
    <section ref={root} className="band" aria-label={t('Deportes de la marca', 'The brand’s sports')} data-run={run ? '' : undefined}>
      <div className="band-tape">
        <div className="band-run" data-bleed="">{strip(false)}{strip(true)}</div>
        <button type="button" aria-label={run ? t('Parar la franja', 'Stop the tape') : t('Mover la franja', 'Start the tape')} onClick={() => setRun(!run)}><Icon i={run ? 'pause' : 'play'} /></button>
      </div>
    </section>
  )
}

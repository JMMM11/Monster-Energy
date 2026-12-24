'use client'
import Image from 'next/image'
import { useState } from 'react'
import { Icon } from '@/components/ui/atoms'
import { tx, type Lang } from '@/lib/i18n'
import './band.css'

/** Printed tape across the join between the slider and the page: real sports, with real cans lying between them. */
export function Band({ lang, words, cans }: { lang: Lang; words: string[]; cans: string[] }) {
  const t = tx(lang), [run, setRun] = useState(true)
  const strip = (copy: boolean) => (
    <ul aria-hidden={copy || undefined}>
      {words.map((w, i) => <li key={w}><span>{w}</span><Image src={`/media/cans/${cans[i % cans.length]}.webp`} alt="" width={52} height={128} /></li>)}
    </ul>
  )
  return (
    <section className="band" aria-label={t('Deportes de la marca', 'The brand’s sports')} data-run={run ? '' : undefined}>
      <div className="band-tape">
        <div className="band-run" data-bleed="">{strip(false)}{strip(true)}</div>
        <button type="button" aria-label={run ? t('Parar la franja', 'Stop the tape') : t('Mover la franja', 'Start the tape')} onClick={() => setRun(!run)}><Icon i={run ? 'pause' : 'play'} /></button>
      </div>
    </section>
  )
}

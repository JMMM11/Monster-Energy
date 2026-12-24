'use client'
import { useParams } from 'next/navigation'
import type { ReactNode } from 'react'
import { Rush } from '@/components/ui/atoms'
import { isLang, type Lang } from '@/lib/i18n'
import './closed.css'

/** Not-found and error screens get no params from Next, so they read the address. */
export function useLang(): Lang {
  const { lang } = useParams<{ lang?: string }>()
  return lang && isLang(lang) ? lang : 'es'
}

/** A shop shutter that is down, with a notice taped to it. `jam` leaves it stuck halfway. */
export function Closed({ word, title, text, jam, children }: { word: string; title: string; text: string; jam?: boolean; children: ReactNode }) {
  return (
    <main id="main" className="shut" data-jam={jam || undefined}>
      <div className="shut-roll" aria-hidden="true"><div className="shut-paint"><Rush text={word} max="66svh" hidden /></div><i /></div>
      <div className="shut-note"><h1>{title}</h1><p>{text}</p><div>{children}</div></div>
    </main>
  )
}

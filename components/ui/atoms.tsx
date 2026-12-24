import type { CSSProperties, ReactNode } from 'react'
import { fitted, rush } from '@/lib/type'

type IconName = 'search' | 'chev' | 'x' | 'plus' | 'minus' | 'pause' | 'play' | 'menu'
/** Icons are boxes and borders in CSS (globals.css). */
export const Icon = ({ i }: { i: IconName }) => <i className="ico" data-i={i} aria-hidden="true" />
export const Arrow = ({ up }: { up?: boolean }) => <i className={up ? 'arrow up' : 'arrow'} aria-hidden="true" />

/** One line of capitals that fills its container; by default the letters widen as they go. With `em` the word opens or closes to that length instead. */
export function Rush({ text, from = 62, to = 125, curve, em: len, max, hidden }: { text: string; from?: number; to?: number; curve?: number; em?: number; max?: string; hidden?: boolean }) {
  const { letters, em } = len ? fitted(text, len) : rush(text, from, to, curve)
  return (
    <span className="rush" style={{ '--em': em.toFixed(3), '--max': max } as CSSProperties}>
      {!hidden && <span className="vh">{text} </span>}
      <span aria-hidden="true">
        {letters.map((l, i) => <b key={i} className={l.ch === ' ' ? 'sp' : undefined} style={{ fontStretch: l.wdth + '%' }}>{l.ch === ' ' ? '\u00a0' : l.ch}</b>)}
      </span>
    </span>
  )
}

/** Slot for a picture that does not exist yet: says what it needs, never a broken image. */
export const Slot = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`slot ${className}`}><p>[FOTO: {children}]</p></div>
)

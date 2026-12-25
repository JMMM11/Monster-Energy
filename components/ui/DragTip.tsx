'use client'
import { useEffect, useRef } from 'react'

/** A word that follows the mouse over whatever has a grab cursor, and leaves for good after the first drag. */
export function DragTip({ children }: { children: string }) {
  const el = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const tip = el.current!, area = tip.parentElement!, off = new AbortController(), on = { signal: off.signal }
    area.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return
      const grab = getComputedStyle(e.target as Element).cursor.startsWith('grab')
      if (e.buttons && grab) { delete tip.dataset.on; off.abort(); return }
      const r = area.getBoundingClientRect()
      tip.style.translate = `${e.clientX - r.left}px ${e.clientY - r.top}px`
      tip.toggleAttribute('data-on', grab)
    }, on)
    area.addEventListener('pointerleave', () => { delete tip.dataset.on }, on)
    return () => off.abort()
  }, [])
  return <span ref={el} className="drag-tip" aria-hidden="true">{children}</span>
}

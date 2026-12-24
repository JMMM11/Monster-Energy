'use client'
import { useEffect, useRef, type ReactNode } from 'react'
import { Icon } from './atoms'
import './sheet.css'

/** Native modal dialog: focus trap, Escape and return of focus come from the browser. */
export function Sheet({ open, onClose, label, close, side, children }: { open: boolean; onClose(): void; label: string; close: string; side: 'right' | 'top' | 'bottom' | 'full' | 'center'; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} className={`sheet ${side}`} aria-label={label} onClose={onClose} onClick={e => { if (e.target === e.currentTarget) onClose() }} data-lenis-prevent>
      <div className="sheet-in">
        <button type="button" className="sheet-x" aria-label={close} onClick={onClose}><Icon i="x" /></button>
        {children}
      </div>
    </dialog>
  )
}

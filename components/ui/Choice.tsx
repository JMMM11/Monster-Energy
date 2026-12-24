'use client'
import { useEffect, useRef } from 'react'
import './choice.css'

/** A filter of one choice, written as big words. Each option says how many results it leaves. */
export function Choice({ legend, name, value, options, onChange }: { legend: string; name: string; value: string; options: { value: string; label: string; n?: number }[]; onChange(v: string): void }) {
  const ref = useRef<HTMLFieldSetElement>(null)
  // on phones the row scrolls: keep the chosen word in sight
  useEffect(() => { const f = ref.current, on = f?.querySelector<HTMLElement>('label:has(:checked)'); if (f && on && f.scrollWidth > f.clientWidth) f.scrollLeft = on.offsetLeft - 40 }, [value])
  return (
    <fieldset ref={ref} className="choice">
      <legend className="vh">{legend}</legend>
      {options.map(o => <label key={o.value} data-off={o.n === 0 ? '' : undefined}><input type="radio" name={name} checked={value === o.value} onChange={() => onChange(o.value)} />{o.label} {o.n !== undefined && <span>{o.n}</span>}</label>)}
    </fieldset>
  )
}

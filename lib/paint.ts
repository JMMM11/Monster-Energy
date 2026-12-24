import type { CSSProperties } from 'react'
import type { Stage } from '@/content/products'

/** Colours of one drink as the custom properties every product component reads. `highlight` is the tone that works on black. */
export const paint = (s: Stage) => ({
  '--product-background': s.stage, '--product-secondary': s.floor, '--product-text': s.ink, '--product-muted': s.muted,
  '--product-primary': s.accent, '--product-on-primary': s.accentInk, '--product-highlight': s.hot ?? (s.light ? s.stage : s.accent),
  '--product-glow': `color-mix(in srgb, ${s.hot ?? s.accent} 20%, transparent)`,
}) as CSSProperties

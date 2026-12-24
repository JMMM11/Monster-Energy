'use client'
import { useSyncExternalStore } from 'react'
import { PRODUCTS } from '../content/products.ts'

export type Cart = Readonly<Record<string, number>>
const KEY = 'monster-cart:1', MAX = 99, EMPTY: Cart = {}
let state: Cart | null = null
const subs = new Set<() => void>()

/** Storage is user-editable: keep known drinks with a whole quantity, drop the rest. */
export function parseCart(raw: string | null): Cart {
  try {
    const o: unknown = JSON.parse(raw ?? '{}')
    if (!o || typeof o !== 'object') return EMPTY
    return Object.fromEntries(Object.entries(o).filter(([k, n]) => Number.isInteger(n) && n > 0 && n <= MAX && PRODUCTS.some(p => p.slug === k)))
  } catch { return EMPTY }
}
const load = () => { try { return parseCart(localStorage.getItem(KEY)) } catch { return EMPTY } }
const get = () => (state ??= load())
const emit = () => subs.forEach(f => f())
function subscribe(f: () => void) {
  const other = (e: StorageEvent) => { if (e.key === KEY) { state = load(); emit() } }
  subs.add(f); addEventListener('storage', other)
  return () => { subs.delete(f); removeEventListener('storage', other) }
}

export function setQty(slug: string, n: number) {
  const next = { ...get() }
  if (n > 0) next[slug] = Math.min(MAX, n); else delete next[slug]
  state = next
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* private mode: the cart lives until the tab closes */ }
  emit()
}
export const add = (slug: string) => setQty(slug, (get()[slug] ?? 0) + 1)
export const useCart = () => useSyncExternalStore(subscribe, get, () => EMPTY)
export const count = (c: Cart) => Object.values(c).reduce((a, b) => a + b, 0)

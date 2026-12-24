'use client'
import { useSearchParams } from 'next/navigation'
import { addTransitionType, startTransition, useState, useSyncExternalStore } from 'react'

const never = () => () => {}
const useNone = () => ''
function useLive() { return useSearchParams().toString() }
// a static page has no query on the server, and asking Next for it there drops the list from the HTML to build it again in the browser
const useRaw = typeof window === 'undefined' ? useNone : useLive

/** The query string. Empty while the page wakes up, so the HTML is kept as it came; the filters apply right after. */
export function useSearch() {
  const live = useRaw()
  return useSyncExternalStore(never, () => live, useNone)
}

/** One filter kept in the address (?name=value): shareable, survives going back, and follows links that change it. */
export function useQuery(name: string, allowed: readonly string[]) {
  const raw = new URLSearchParams(useSearch()).get(name) ?? '', [seen, setSeen] = useState(raw), [value, setValue] = useState(raw)
  if (raw !== seen) { setSeen(raw); setValue(raw) }
  const set = (v: string) => {
    startTransition(() => { addTransitionType('filter'); setValue(v) })
    const q = new URLSearchParams(location.search)
    if (v) q.set(name, v); else q.delete(name)
    window.history.replaceState(null, '', location.pathname + (q.size ? `?${q}` : ''))
  }
  return [allowed.includes(value) ? value : '', set] as const
}

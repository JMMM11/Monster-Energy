'use client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { Hit } from '@/app/[lang]/search.json/route'
import { Sheet } from '@/components/ui/Sheet'
import { href, tx, type Lang } from '@/lib/i18n'

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export function Search({ lang, open, onClose }: { lang: Lang; open: boolean; onClose(): void }) {
  const t = tx(lang), router = useRouter()
  const [hits, setHits] = useState<Hit[] | 'error' | null>(null), [q, setQ] = useState(''), [tries, setTries] = useState(0)

  useEffect(() => {
    if (!open || Array.isArray(hits)) return
    const stop = new AbortController()
    fetch(`${lang === 'en' ? '/en' : ''}/search.json`, { signal: stop.signal })
      .then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setHits, e => { if ((e as Error).name !== 'AbortError') setHits('error') })
    return () => stop.abort()
  // eslint-disable-next-line react-hooks/exhaustive-deps -- hits only guards against a second download
  }, [open, lang, tries])

  const words = plain(q).split(/\s+/).filter(Boolean)
  const has = (s: string) => { const p = plain(s); return words.every(w => p.includes(w)) }
  // what is called that comes before what only mentions it
  const found = Array.isArray(hits) && words.length ? hits.filter(h => has(`${h.name} ${h.note} ${h.also} ${h.kind}`)).sort((a, b) => Number(has(b.name)) - Number(has(a.name))) : []
  const kinds = [...new Set(found.map(h => h.kind))]
  const chips = ['Mango Loco', 'Supercross', 'Lando Norris', t('Sin azúcares', 'Zero sugar')]

  return (
    <Sheet open={open} onClose={onClose} label={t('Buscar en la web', 'Search the site')} close={t('Cerrar el buscador', 'Close search')} side="top">
      <form className="find wrap" role="search" onSubmit={e => { e.preventDefault(); if (found[0]) { onClose(); router.push(found[0].url) } }}>
        <label className="vh" htmlFor="find-q">{t('Qué buscas', 'What are you looking for')}</label>
        <input id="find-q" type="search" autoComplete="off" enterKeyHint="search" placeholder={t('Lata, atleta, ciudad', 'Can, athlete, city')} value={q} onChange={e => setQ(e.target.value)} />
        <div className="find-out" aria-live="polite">
          {hits === 'error' ? (
            <p className="find-note">{t('No se ha podido cargar el buscador.', 'The search could not load.')} <button type="button" className="link" onClick={() => { setHits(null); setTries(tries + 1) }}>{t('Reintentar', 'Try again')}</button></p>
          ) : !words.length ? (
            <p className="find-note find-try">{t('Prueba con', 'Try')} {chips.map((c, i) => <button key={c} type="button" className="link" onClick={() => setQ(i === 3 ? 'ultra' : c)}>{c}</button>)}</p>
          ) : hits === null ? (
            <p className="find-note">{t('Cargando', 'Loading')}</p>
          ) : !found.length ? (
            <p className="find-note">{t(`Nada con «${q}». Mira el`, `Nothing for “${q}”. See the`)} <Link className="link" href={href(lang, 'bebidas')} onClick={onClose}>{t('catálogo completo', 'full range')}</Link></p>
          ) : kinds.map(k => (
            <section key={k}>
              <h2>{k}</h2>
              <ul>{found.filter(h => h.kind === k).slice(0, 6).map(h => <li key={h.url}><Link href={h.url} onClick={onClose}><b>{h.name}</b><span>{h.note}</span></Link></li>)}</ul>
            </section>
          ))}
        </div>
      </form>
    </Sheet>
  )
}

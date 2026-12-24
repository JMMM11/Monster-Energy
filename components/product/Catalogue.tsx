'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ViewTransition, addTransitionType, startTransition, useState, type ReactNode } from 'react'
import { Icon } from '@/components/ui/atoms'
import { Sheet } from '@/components/ui/Sheet'
import { FAMILIES, HUES, PRODUCTS, TASTES, caffeine, sugars, type Family, type Hue, type Product, type Taste } from '@/content/products'
import { matches, read, wides, write, type Filters } from '@/lib/filters'
import { href, num, tx, type Lang } from '@/lib/i18n'
import { paint } from '@/lib/paint'
import { Buy } from './Buy'
import { Card } from './Card'
import { Stand, World } from './World'
import './catalogue.css'

const keys = <K extends string>(o: Record<K, unknown>) => Object.keys(o) as K[]
const n = (f: Filters) => PRODUCTS.filter(p => matches(p, f)).length

/** Reads the filters from the address. The server renders <Wall> with the whole range instead, so the page also works without scripts. */
export function Catalogue({ lang }: { lang: Lang }) {
  const params = useSearchParams(), key = params.toString()
  const [seen, setSeen] = useState(key), [f, setF] = useState<Filters>(() => read(params, lang)), [sheet, setSheet] = useState(false), [quick, setQuick] = useState<{ p: Product; open: boolean } | null>(null)
  // the header links to a family while this page is already open
  if (key !== seen) { setSeen(key); setF(read(params, lang)) }
  const t = tx(lang), list = PRODUCTS.filter(p => matches(p, f)), used = Object.keys(f).length

  function change(next: Filters) {
    const clean = Object.fromEntries(Object.entries(next).filter(([, v]) => v !== undefined)) as Filters
    startTransition(() => { addTransitionType('filter'); setF(clean) })
    window.history.replaceState(null, '', location.pathname + write(clean, lang))
  }
  const reset = <button type="button" className="link" onClick={() => change({})}>{t('Quitar los filtros', 'Clear the filters')}</button>

  return (
    <>
      <form className="cat-bar wrap" onSubmit={e => e.preventDefault()} aria-label={t('Filtros del catálogo', 'Range filters')}>
        <Families lang={lang} f={f} change={change} id="bar" />
        <div className="cat-more"><More lang={lang} f={f} change={change} id="bar" /></div>
        <p className="cat-count" aria-live="polite"><b>{list.length}</b> {list.length === 1 ? t('lata', 'can') : t('latas', 'cans')} {used > 0 && reset}</p>
      </form>
      {list.length
        ? <Wall lang={lang} list={list} quick={p => setQuick({ p, open: true })} />
        : (
          <div className="cat-none wrap">
            <Image src="/media/cans/original-green.webp" alt="" width={520} height={1280} sizes="200px" />
            <h2>{t('Ninguna lata cumple todo eso', 'No can ticks all of that')}</h2>
            <p>{t('Quita algún filtro: la combinación que has elegido no existe en los catálogos de España y Estados Unidos.', 'Drop a filter: that combination does not exist in the Spanish or US range.')}</p>
            <button type="button" className="cta" onClick={() => change({})}>{t('Quitar los filtros', 'Clear the filters')}</button>
          </div>
        )}
      <button type="button" className="cta cat-open" aria-haspopup="dialog" onClick={() => setSheet(true)}>{t('Filtrar', 'Filter')}{used > 0 && <b>{used}</b>}</button>

      <Sheet open={sheet} onClose={() => setSheet(false)} label={t('Filtros', 'Filters')} close={t('Cerrar los filtros', 'Close the filters')} side="bottom">
        <form className="cat-sheet" onSubmit={e => { e.preventDefault(); setSheet(false) }}>
          <h2>{t('Filtrar', 'Filter')}</h2>
          <Families lang={lang} f={f} change={change} id="sheet" />
          <More lang={lang} f={f} change={change} id="sheet" />
          <p><button type="submit" className="cta" disabled={!list.length}>{list.length ? t(`Ver ${list.length} ${list.length === 1 ? 'lata' : 'latas'}`, `See ${list.length} ${list.length === 1 ? 'can' : 'cans'}`) : t('Ninguna lata', 'No cans')}</button>{used > 0 && reset}</p>
        </form>
      </Sheet>
      <Sheet open={quick?.open ?? false} onClose={() => setQuick(q => q && { ...q, open: false })} label={quick ? `Monster ${quick.p.name}` : ''} close={t('Cerrar la vista rápida', 'Close the quick view')} side="center">
        {quick && <Quick lang={lang} p={quick.p} />}
      </Sheet>
    </>
  )
}

export function Wall({ lang, list, quick }: { lang: Lang; list: Product[]; quick?: (p: Product) => void }) {
  const t = tx(lang), wide = wides(list.length)
  return (
    <ul className="cat-wall wrap">
      {list.map((p, i) => (
        <ViewTransition key={p.slug} name={`card-${p.slug}`} default="none" update={{ filter: 'card', default: 'none' }} enter={{ filter: 'card-in', default: 'none' }} exit={{ filter: 'card-out', default: 'none' }}>
          <li data-wide={wide.has(i) ? '' : undefined}>
            <Card lang={lang} p={p} wide={wide.has(i)} open={i % 4 === 0 || i % 4 === 3} morph eager={i < 4}>
              {quick && <button type="button" className="pc-quick" aria-haspopup="dialog" aria-label={t(`Vista rápida de ${p.name}`, `Quick view of ${p.name}`)} onClick={() => quick(p)}><Icon i="plus" /></button>}
            </Card>
          </li>
        </ViewTransition>
      ))}
    </ul>
  )
}

type Part = { lang: Lang; f: Filters; change(f: Filters): void; id: string }
function Families({ lang, f, change, id }: Part) {
  const t = tx(lang), row = (k: Family | undefined, label: string) => {
    const c = n({ ...f, family: k })
    return <label key={label} data-off={c ? undefined : ''}><input type="radio" name={`${id}-family`} checked={f.family === k} onChange={() => change({ ...f, family: k })} />{label} <span>{c}</span></label>
  }
  return <fieldset className="cat-fam"><legend className="vh">{t('Familia', 'Family')}</legend>{row(undefined, t('Todas', 'All'))}{keys(FAMILIES).map(k => row(k, FAMILIES[k][lang]))}</fieldset>
}
/** Checkbox that behaves like a choice of one: pressing the active one again clears it. */
function Pick({ on, set, children, title }: { on: boolean; set(on: boolean): void; children: ReactNode; title?: string }) {
  return <label title={title}><input type="checkbox" checked={on} onChange={e => set(e.target.checked)} />{children}</label>
}
function More({ lang, f, change }: Part) {
  const t = tx(lang)
  return (
    <>
      <fieldset><legend>{t('Sabor', 'Taste')}</legend><div className="cat-set">{keys(TASTES).map((k: Taste) => <Pick key={k} on={f.taste === k} set={on => change({ ...f, taste: on ? k : undefined })}>{TASTES[k][lang]}</Pick>)}</div></fieldset>
      <fieldset><legend>{t('Color de la lata', 'Colour of the can')}</legend><div className="cat-set hues">{keys(HUES).map((k: Hue) => <Pick key={k} title={HUES[k][lang]} on={f.hue === k} set={on => change({ ...f, hue: on ? k : undefined })}><i style={{ background: HUES[k].css }} /><span className="vh">{HUES[k][lang]}</span></Pick>)}</div></fieldset>
      <fieldset><legend>{t('Se vende en', 'Sold in')}</legend><div className="cat-set">{(['ES', 'US'] as const).map(k => <Pick key={k} on={f.market === k} set={on => change({ ...f, market: on ? k : undefined })}>{k === 'ES' ? t('España', 'Spain') : t('Estados Unidos', 'United States')}</Pick>)}</div></fieldset>
      <fieldset><legend>{t('Azúcares', 'Sugar')}</legend><div className="cat-set"><Pick on={!!f.free} set={on => change({ ...f, free: on || undefined })}>{t('Sin azúcares', 'Zero sugar')}</Pick></div></fieldset>
    </>
  )
}

function Quick({ lang, p }: { lang: Lang; p: Product }) {
  const t = tx(lang), c = caffeine(p), s = sugars(p)
  return (
    <div className="quick" data-can="" style={paint(p.stage)}>
      <div className="quick-set"><World slug={p.slug} layout={p.layout} eager /><Stand lang={lang} p={p} sizes="260px" eager alt /></div>
      <div className="quick-txt">
        <h2>{p.name}</h2>
        <p className="quick-taste">{p.flavour[lang]}</p>
        <p>{p.description[lang]}</p>
        <dl>
          {c?.caffeine != null && <div><dt>{t('Cafeína', 'Caffeine')}</dt><dd>{c.caffeine} mg</dd></div>}
          {s?.sugars != null && s.can === c?.can && <div><dt>{t('Azúcares', 'Sugars')}</dt><dd>{num(s.sugars, lang)} g</dd></div>}
          {c && <div><dt>{t('Lata', 'Can')}</dt><dd>{c.can}</dd></div>}
        </dl>
        <p className="quick-do"><Buy slug={p.slug} name={p.name} lang={lang} /><Link className="act" href={href(lang, 'bebidas', p.slug)}>{t('Ficha completa', 'Full details')}</Link></p>
      </div>
    </div>
  )
}

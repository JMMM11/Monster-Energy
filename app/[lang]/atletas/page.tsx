import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LOOK } from '@/components/athlete/look'
import { Wall, type Poster } from '@/components/athlete/Wall'
import { YourPoster } from '@/components/athlete/YourPoster'
import { Rush } from '@/components/ui/atoms'
import { ATHLETES } from '@/content/athletes'
import { OFFICIAL } from '@/content/links'
import { photo } from '@/content/photos'
import { SPORTS, sport } from '@/content/sports'
import { isLang, tx } from '@/lib/i18n'
import { meta } from '@/lib/seo'
import '@/components/product/catalogue.css'
import '@/components/athlete/athlete.css'

export async function generateMetadata({ params }: PageProps<'/[lang]/atletas'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = tx(lang)
  return meta(lang, { section: 'atletas', title: t('Atletas del equipo Monster', 'Monster athletes'), description: t('Norris, Medina, Harrison, Herlings, Force y seis más: sus títulos, sus récords y la fuente de cada dato.', 'Norris, Medina, Harrison, Herlings, Force and six more: their titles, their records and the source of every fact.'), image: '/media/og/atletas.jpg' })
}

export default async function Athletes({ params }: PageProps<'/[lang]/atletas'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = tx(lang)
  const items: Poster[] = ATHLETES.map(a => {
    const look = LOOK[a.slug]!, title = a.record.find(r => Number(r.year) >= 2025 && r.what.es.startsWith('Campe'))
    return { slug: a.slug, name: a.name, short: a.short, role: a.role[lang], sport: a.sport, country: a.country[lang], line: a.line[lang], slot: a.slot?.[lang], tone: look.tone, w: look.w, r: look.r, mark: title && t(`Título ${title.year}`, `${title.year} title`), pic: look.pic && { src: photo(look.pic).src, focus: look.focus ?? photo(look.pic).focus } }
  }).sort((a, b) => Object.keys(LOOK).indexOf(a.slug) - Object.keys(LOOK).indexOf(b.slug))
  const sports = SPORTS.filter(s => ATHLETES.some(a => a.sport === s.slug)).map(s => ({ slug: s.slug, name: s.name[lang] }))
  return (
    <main id="main">
      <header className="ath-top"><h1><Rush text="Monster" em={5.6} /><Rush text="Athletes" em={5.6} /></h1></header>
      <div className="ath-lead wrap"><p className="lead">{t('Once nombres del equipo oficial, con sus títulos y la página de donde sale cada dato. Cada cartel abre su ficha.', 'Eleven names from the official team, with their titles and the page every fact was read on. Each poster opens a profile.')}</p></div>
      <div className="ath-wall">
        <Wall lang={lang} items={items} sports={sports} />
        <p className="wrap ath-off"><a className="act" href={OFFICIAL.roster} target="_blank" rel="noreferrer">{t('El equipo completo, en la web oficial', 'The full team, on the official site')}</a></p>
      </div>
      <section className="army" aria-labelledby="army-h">
        <div className="wrap grid">
          <div className="army-txt">
            <h2 id="army-h">{t('Falta tu cartel', 'Your poster is missing')}</h2>
            <p className="lead">{t('Monster Army es el programa de la marca para deportistas que empiezan: moto, BMX, MTB, skate, surf, snowboard y esquí. La solicitud se hace en su web. El cartel, aquí.', 'Monster Army is the brand’s programme for athletes on the way up: moto, BMX, MTB, skate, surf, snowboard and ski. You apply on its site. The poster, you make here.')}</p>
            <a className="cta" href={OFFICIAL.army} target="_blank" rel="noreferrer">{t('Pedir plaza en Monster Army', 'Apply to Monster Army')}</a>
          </div>
          <YourPoster lang={lang} sports={(['motocross', 'bmx', 'mtb', 'skate', 'surf', 'snowboard'] as const).map(id => { const s = sport(id)!, p = photo(id === 'motocross' ? 'roost' : id === 'surf' ? 'surf-line' : s.photo); return { slug: id, name: s.name[lang], src: p.src, focus: p.focus } })} />
        </div>
      </section>
    </main>
  )
}

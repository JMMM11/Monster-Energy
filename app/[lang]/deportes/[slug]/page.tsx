import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Loop } from '@/components/ui/Loop'
import { Rush } from '@/components/ui/atoms'
import { Headlines, Pager, Strip } from '@/components/ui/blocks'
import { ATHLETES } from '@/content/athletes'
import { EVENTS, statusOf } from '@/content/events'
import { NEWS } from '@/content/news'
import { photo } from '@/content/photos'
import { SPORTS, sport, type Sport } from '@/content/sports'
import { day, href, isLang, tx } from '@/lib/i18n'
import { media } from '@/lib/media'
import { jsonLd, meta } from '@/lib/seo'
import '@/components/sport/sport.css'

export const revalidate = 3600
export const generateStaticParams = () => SPORTS.map(s => ({ slug: s.slug }))

export async function generateMetadata({ params }: PageProps<'/[lang]/deportes/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params, s = sport(slug)
  return isLang(lang) && s ? meta(lang, { section: 'deportes', slug, title: s.name[lang], description: `${s.line[lang]} ${s.facts.map(f => `${f.value[lang]} ${f.label[lang]}`).join('. ')}.`, image: `/media/og/sport-${slug}.jpg` }) : {}
}

/** Where each photograph leaves room for the name. */
const TOP = new Set(['surf', 'bmx', 'mtb', 'esports'])

export default async function SportPage({ params }: PageProps<'/[lang]/deportes/[slug]'>) {
  const { lang, slug } = await params, s = sport(slug)
  if (!isLang(lang) || !s) notFound()
  const t = tx(lang), now = new Date(), i = SPORTS.indexOf(s), n = SPORTS.length, main = photo(s.photo), clip = media(`/media/video/${slug}.mp4`), profile = (name: string) => ATHLETES.find(a => a.name === name)
  const dates = s.series ? EVENTS.filter(e => e.series === s.series && ['soon', 'live', 'rescheduled'].includes(statusOf(e, now))) : [], news = NEWS.filter(x => x.sport === slug).slice(0, 3)
  const side = (o: Sport) => ({ href: href(lang, 'deportes', o.slug), name: o.name[lang], photo: o.photo })
  return (
    <main id="main">
      <header className="sp-hero" data-at={TOP.has(slug) ? 'top' : undefined}>
        <div className="sp-shot"><Image src={main.src} alt={main.alt[lang]} fill sizes="100vw" quality={75} preload fetchPriority="high" style={{ objectPosition: main.focus }} />{clip && <Loop lang={lang} src={clip} />}</div>
        <h1><Rush text={s.name[lang]} em={6.4} /></h1>
        <p className="sp-line">{s.line[lang]}</p>
      </header>
      <p className="sp-cap wrap">{main.alt[lang]}.</p>

      <section className="sp-story" data-flip={i % 2 ? '' : undefined}>
        <div className="wrap grid">
          <dl className="sp-plates">{s.facts.map(f => <div key={f.label.es}><dt>{f.label[lang]}. <a className="link" href={f.source} target="_blank" rel="noreferrer">{t('Fuente', 'Source')}</a></dt><dd>{f.value[lang]}</dd></div>)}</dl>
          <div className="sp-text">{s.body.map(b => <p key={b.es}>{b[lang]}</p>)}</div>
        </div>
      </section>

      <Strip lang={lang} ids={s.more} />

      <section className="sp-names wrap" aria-labelledby="names-h">
        <h2 id="names-h">{t('En el equipo', 'On the team')}</h2>
        <ul>{s.riders.map(r => { const a = profile(r); return <li key={r}>{a ? <Link href={href(lang, 'atletas', a.slug)}>{r}</Link> : r}</li> })}</ul>
        {s.riders.some(profile) && <p>{t('Los nombres en verde tienen ficha.', 'Names in green have a profile.')}</p>}
      </section>

      {s.series && dates.length > 0 && (
        <section className="sp-dates paper" aria-labelledby="dates-h">
          <div className="wrap">
            <div><h2 id="dates-h">{t('Lo que viene', 'Coming up')}</h2><Link className="cta dark" href={`${href(lang, 'eventos')}?${t('serie', 'series')}=${s.series}`}>{t(`Las ${dates.length} fechas`, `All ${dates.length} dates`)}</Link></div>
            <ul>{dates.slice(0, 5).map(e => <li key={e.id}><Link href={`${href(lang, 'eventos')}#${e.id}`}><time dateTime={e.from}>{day(e.from, lang, { day: '2-digit', month: 'short' }).replace('.', '')}</time><b>{e.name[lang]}</b><span>{e.venue}</span></Link></li>)}</ul>
          </div>
        </section>
      )}

      <Headlines lang={lang} items={news} title={t('Últimas noticias', 'Latest news')} />
      <Pager lang={lang} label={t('Otros deportes', 'Other sports')} prev={side(SPORTS[(i + n - 1) % n]!)} next={side(SPORTS[(i + 1) % n]!)} />
      <script {...jsonLd({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[t('Deportes', 'Sports'), href(lang, 'deportes')], [s.name[lang], href(lang, 'deportes', slug)]].map(([name, path], k) => ({ '@type': 'ListItem', position: k + 1, name, item: new URL(path!, process.env.SITE_URL ?? 'http://localhost:3000').href })) })} />
    </main>
  )
}

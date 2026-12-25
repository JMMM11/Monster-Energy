import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LOOK } from '@/components/athlete/look'
import { Rush, Slot } from '@/components/ui/atoms'
import { Headlines, Pager, Strip } from '@/components/ui/blocks'
import { ATHLETES, athlete, type Athlete } from '@/content/athletes'
import { NEWS } from '@/content/news'
import { photo } from '@/content/photos'
import { sport } from '@/content/sports'
import { day, href, isLang, tx } from '@/lib/i18n'
import { jsonLd, meta } from '@/lib/seo'
import '@/components/athlete/athlete.css'

export const generateStaticParams = () => ATHLETES.map(a => ({ slug: a.slug }))

export async function generateMetadata({ params }: PageProps<'/[lang]/atletas/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params, a = athlete(slug)
  return isLang(lang) && a ? meta(lang, { section: 'atletas', slug, title: `${a.name}, ${a.role[lang]}`, description: `${a.line[lang]} ${a.bio[0]![lang]}`, image: a.photo ? `/media/og/atleta-${slug}.jpg` : '/media/og/atletas.jpg' }) : {}
}

export default async function Profile({ params }: PageProps<'/[lang]/atletas/[slug]'>) {
  const { lang, slug } = await params, a = athlete(slug)
  if (!isLang(lang) || !a) notFound()
  const t = tx(lang), i = ATHLETES.indexOf(a), n = ATHLETES.length, main = a.photo && photo(a.photo), s = sport(a.sport)!, tone = LOOK[a.slug]!.tone
  const side = (o: Athlete) => ({ href: href(lang, 'atletas', o.slug), name: o.short, photo: o.photo })
  return (
    <main id="main">
      <header className="ap" data-tone={tone}>
        <div className="ap-pic">{main ? <Image src={main.src} alt={main.alt[lang]} fill sizes="(max-width: 860px) 100vw, 60vw" quality={75} preload fetchPriority="high" style={{ objectPosition: main.focus }} /> : <Slot>{a.slot?.[lang]}</Slot>}</div>
        <div className="ap-txt">
          <p className="ap-first">{a.name}</p>
          <p className="ap-line">{a.line[lang]}</p>
          <dl>
            <div><dt>{t('Disciplina', 'Discipline')}</dt><dd><Link className="link" href={href(lang, 'deportes', a.sport)}>{a.role[lang] === s.name[lang] ? s.name[lang] : `${a.role[lang]}, ${s.name[lang].toLowerCase()}`}</Link></dd></div>
            <div><dt>{t('País', 'Country')}</dt><dd>{a.country[lang]}</dd></div>
            <div><dt>{t('Fecha de nacimiento', 'Date of birth')}</dt><dd><time dateTime={a.born}>{day(a.born, lang)}</time></dd></div>
          </dl>
        </div>
        <h1><span className="vh">{a.name}</span><Rush hidden text={a.short} em={5.2} /></h1>
      </header>
      <section className="ab">
        <div className="wrap grid">
          <div className="ab-bio">
            {a.bio.map(b => <p key={b.es}>{b[lang]}</p>)}
            <p className="ab-src">{t('Fuentes: ', 'Sources: ')}<a className="link" href={a.official} target="_blank" rel="noreferrer">Monster Energy</a>{a.sources.map(x => <span key={x}>, <a className="link" href={x} target="_blank" rel="noreferrer">Wikipedia</a></span>)}</p>
          </div>
          <div className="ab-rec">
            <h2>{t('Palmarés', 'Honours')}</h2>
            <ul>{a.record.map(r => <li key={r.year + r.what.es} data-long={r.year.length > 6 ? '' : undefined}><b>{lang === 'en' ? r.year.replace(',', '.').replace(/\. /g, ', ') : r.year}</b><span>{r.what[lang]}</span></li>)}</ul>
          </div>
        </div>
      </section>
      <Strip lang={lang} ids={a.gallery} />
      <Headlines lang={lang} title={t('En las noticias', 'In the news')} items={NEWS.filter(x => x.athletes?.includes(slug)).slice(0, 3)} />
      <Pager lang={lang} label={t('Otras fichas', 'Other profiles')} prev={side(ATHLETES[(i + n - 1) % n]!)} next={side(ATHLETES[(i + 1) % n]!)} />
      <script {...jsonLd({ '@context': 'https://schema.org', '@type': 'Person', name: a.name, birthDate: a.born, nationality: a.country[lang], jobTitle: a.role[lang], sameAs: a.sources })} />
    </main>
  )
}

import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Fragment } from 'react'
import { Slot } from '@/components/ui/atoms'
import { Headlines } from '@/components/ui/blocks'
import { athlete } from '@/content/athletes'
import { NEWS, TOPICS, article } from '@/content/news'
import { photo } from '@/content/photos'
import { SPORTS } from '@/content/sports'
import { LANGS, day, href, isLang, tx } from '@/lib/i18n'
import { jsonLd, meta } from '@/lib/seo'
import '@/components/news/news.css'

export const generateStaticParams = () => LANGS.flatMap(lang => NEWS.map(n => ({ lang, slug: n.slug })))

export async function generateMetadata({ params }: PageProps<'/[lang]/noticias/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params, n = article(slug)
  if (!isLang(lang) || !n) return {}
  return meta(lang, { section: 'noticias', slug, title: n.title[lang], description: n.lead[lang], article: n.date, image: n.photo ? `/media/og/noticia-${slug}.jpg` : undefined })
}

export default async function Story({ params }: PageProps<'/[lang]/noticias/[slug]'>) {
  const { lang, slug } = await params, n = article(slug)
  if (!isLang(lang) || !n) notFound()
  const t = tx(lang), p = n.photo && photo(n.photo), sport = SPORTS.find(s => s.slug === n.sport), people = (n.athletes ?? []).map(a => athlete(a)).filter(a => !!a)
  const next = [...NEWS.filter(x => x !== n && x.topic === n.topic), ...NEWS.filter(x => x !== n && x.topic !== n.topic)].slice(0, 3)
  return (
    <main id="main">
      <article>
        <header className="art-top">
          <div className="wrap">
            <h1>{n.title[lang]}</h1>
            <p className="lead">{n.lead[lang]} <time dateTime={n.date}>{day(n.date, lang)}</time></p>
          </div>
        </header>
        <div className="art-sheet paper">
          <figure className="art-pic">
            <div>{p ? <Image src={p.src} alt={p.alt[lang]} fill sizes="(max-width: 860px) 100vw, 92vw" quality={75} loading="eager" fetchPriority="high" style={{ objectPosition: p.focus }} /> : <Slot>{n.title[lang]}</Slot>}</div>
            {n.caption && <figcaption>{n.caption[lang]}</figcaption>}
          </figure>
          <div className="wrap art-in">
            <aside className="art-side">
              <p className="art-fig"><b>{n.figure.n[lang]}</b><span>{n.figure.what[lang]}</span></p>
              <ul className="art-with">
                {people.map(a => <li key={a.slug}><Link className="link" href={href(lang, 'atletas', a.slug)}>{a.name}</Link></li>)}
                <li>{sport ? <Link className="link" href={href(lang, 'deportes', sport.slug)}>{sport.name[lang]}</Link> : <Link className="link" href={`${href(lang, 'noticias')}?${t('tema', 'topic')}=${n.topic}`}>{TOPICS[n.topic][lang]}</Link>}</li>
              </ul>
            </aside>
            <div className="art-text">
              {n.body.map((b, i) => {
                const g = n.gallery?.[i], q = g && photo(g)
                return <Fragment key={i}><p>{b[lang]}</p>{q && <figure><div><Image src={q.src} alt="" fill sizes="(max-width: 860px) 100vw, 640px" quality={75} style={{ objectPosition: q.focus }} /></div><figcaption>{q.alt[lang]}.</figcaption></figure>}</Fragment>
              })}
              <p className="art-src">{t('Resumen propio. La noticia completa está en ', 'Our own summary. The full story is at ')}<a className="link" href={n.source} target="_blank" rel="noreferrer">{new URL(n.source).hostname.replace('www.', '')}</a></p>
            </div>
          </div>
        </div>
      </article>
      <Headlines lang={lang} items={next} title={t('Sigue leyendo', 'Keep reading')} />
      <script {...jsonLd({ '@context': 'https://schema.org', '@type': 'Article', headline: n.title[lang], description: n.lead[lang], datePublished: n.date, inLanguage: lang, isBasedOn: n.source, ...(p ? { image: p.src } : {}) })} />
    </main>
  )
}

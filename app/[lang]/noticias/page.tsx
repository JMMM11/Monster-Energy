import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Stories } from '@/components/news/Stories'
import { Rush } from '@/components/ui/atoms'
import { COVER, NEWS } from '@/content/news'
import { photo } from '@/content/photos'
import { day, href, isLang, tx } from '@/lib/i18n'
import { meta } from '@/lib/seo'
import '@/components/news/news.css'

export async function generateMetadata({ params }: PageProps<'/[lang]/noticias'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = tx(lang)
  return meta(lang, { section: 'noticias', title: t('Noticias de motor, tabla, bici y arena', 'Racing, board, bike and arena news'), description: t(`${COVER.title.es}. Y ${NEWS.length - 1} historias más del equipo Monster Energy, cada una con su fuente.`, `${COVER.title.en}. And ${NEWS.length - 1} more stories from the Monster Energy team, each with its source.`), image: '/media/og/noticias.jpg' })
}

export default async function News({ params }: PageProps<'/[lang]/noticias'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = tx(lang), c = COVER.cover!, p = photo(c.photo), inside = NEWS.filter(n => n !== COVER)
  return (
    <main id="main">
      <header className="nc">
        <h1 className="nc-mast"><Rush text={t('Noticias', 'The news')} em={4.7} /></h1>
        <div className="nc-fig nc-print"><Image src={p.src} alt={p.alt[lang]} fill sizes="(max-width: 860px) 132vw, 67vw" quality={75} loading="eager" fetchPriority="high" /></div>
        <div className="nc-fig nc-head" aria-hidden="true"><Image src={c.cut} alt="" width={672} height={1056} sizes="(max-width: 860px) 47vw, 24vw" quality={75} loading="eager" /></div>
        <article className="nc-lead">
          <h2><Link href={href(lang, 'noticias', COVER.slug)}>{COVER.title[lang]}</Link></h2>
          <p>{COVER.lead[lang]} <time dateTime={COVER.date}>{day(COVER.date, lang)}</time></p>
        </article>
        <ul className="nc-side">{inside.slice(0, 2).map(n => <li key={n.slug}><Link href={href(lang, 'noticias', n.slug)}><b>{n.figure.n[lang]}</b><h3>{n.title[lang]}</h3></Link></li>)}</ul>
      </header>
      <section className="nw-in" aria-label={t('Todas las noticias', 'All the news')}>
        <Stories lang={lang} />
      </section>
    </main>
  )
}

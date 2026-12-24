import Image from 'next/image'
import Link from 'next/link'
import { Slot } from '@/components/ui/atoms'
import { NEWS, TOPICS } from '@/content/news'
import { photo } from '@/content/photos'
import { day, href, tx, type Lang } from '@/lib/i18n'
import './news-home.css'

/** Magazine spread: one story takes the picture and the headline, three run beside it at different sizes. */
export function NewsHome({ lang }: { lang: Lang }) {
  const t = tx(lang), [lead, second, ...more] = NEWS
  if (!lead || !second) return null
  const cover = lead.photo && photo(lead.photo), side = second.photo && photo(second.photo)
  return (
    <section className="mag" aria-labelledby="mag-h">
      <article className="mag-lead">
        {cover ? <div className="mag-cover" data-in="cut"><Image src={cover.src} alt={cover.alt[lang]} fill sizes="100vw" quality={75} style={{ objectPosition: cover.focus }} /></div> : <Slot>{lead.title[lang]}</Slot>}
        <div className="wrap">
          <h2 id="mag-h" className="vh">{t('Noticias', 'News')}</h2>
          <h3 data-in="lines"><Link href={href(lang, 'noticias', lead.slug)}>{lead.title[lang]}</Link></h3>
          <p>{lead.lead[lang]} <time dateTime={lead.date}>{day(lead.date, lang)}</time></p>
        </div>
      </article>
      <div className="mag-rest wrap">
        <article className="mag-second">
          <Link href={href(lang, 'noticias', second.slug)}>
            {side ? <div className="mag-pic"><Image src={side.src} alt="" fill sizes="(max-width: 860px) 100vw, 50vw" quality={75} style={{ objectPosition: side.focus }} /></div> : null}
            <h3>{second.title[lang]}</h3>
          </Link>
          <p>{second.lead[lang]}</p>
        </article>
        <div className="mag-short">
          {more.slice(0, 3).map(n => (
            <article key={n.slug}>
              <h3><Link href={href(lang, 'noticias', n.slug)}>{n.title[lang]}</Link></h3>
              <p>{TOPICS[n.topic][lang]}, <time dateTime={n.date}>{day(n.date, lang, { day: 'numeric', month: 'long' })}</time></p>
            </article>
          ))}
          <Link className="cta ghost" href={href(lang, 'noticias')}>{t('Todas las noticias', 'All the news')}</Link>
        </div>
      </div>
    </section>
  )
}

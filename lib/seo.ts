import type { Metadata } from 'next'
import { href, type Lang, type Section } from './i18n.ts'

/** Search pages cut near 160 characters: stop before that, at a whole sentence if there is one, else at a word. */
export function brief(s: string, max = 160) {
  if (s.length <= max) return s
  const cut = s.slice(0, max), stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '))
  return stop > max / 3 ? cut.slice(0, stop + 1) : cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '…'
}

/** Metadata of one page: its own address, the same page in the other language and a share picture. */
export function meta(lang: Lang, o: { title: string; description: string; section?: Section; slug?: string; image?: string; absolute?: boolean; article?: string }): Metadata {
  const url = href(lang, o.section, o.slug), description = brief(o.description), images = [{ url: o.image ?? '/media/og/home.jpg', width: 1200, height: 630 }]
  return {
    title: o.absolute || o.title.length > 50 ? { absolute: o.title } : o.title, description, // the brand's name only where it fits
    alternates: { canonical: url, languages: { es: href('es', o.section, o.slug), en: href('en', o.section, o.slug), 'x-default': href('es', o.section, o.slug) } },
    openGraph: { ...(o.article ? { type: 'article' as const, publishedTime: o.article } : { type: 'website' as const }), siteName: 'Monster Energy', locale: lang === 'es' ? 'es_ES' : 'en_GB', title: o.title, description, url, images },
    twitter: { card: 'summary_large_image', title: o.title, description, images: images.map(i => i.url) },
  }
}
/** Structured data, only for things that really exist. */
export const jsonLd = (data: object) => ({ type: 'application/ld+json', dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, '\\u003c') } })

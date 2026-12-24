import type { Metadata } from 'next'
import { href, type Lang, type Section } from './i18n'

/** Metadata of one page: its own address, the same page in the other language and a share picture. */
export function meta(lang: Lang, o: { title: string; description: string; section?: Section; slug?: string; image?: string; absolute?: boolean; article?: string }): Metadata {
  const url = href(lang, o.section, o.slug), images = [{ url: o.image ?? '/media/og/home.jpg', width: 1200, height: 630 }]
  return {
    title: o.absolute ? { absolute: o.title } : o.title, description: o.description,
    alternates: { canonical: url, languages: { es: href('es', o.section, o.slug), en: href('en', o.section, o.slug), 'x-default': href('es', o.section, o.slug) } },
    openGraph: { ...(o.article ? { type: 'article' as const, publishedTime: o.article } : { type: 'website' as const }), siteName: 'Monster Energy', locale: lang === 'es' ? 'es_ES' : 'en_GB', title: o.title, description: o.description, url, images },
    twitter: { card: 'summary_large_image', title: o.title, description: o.description, images: images.map(i => i.url) },
  }
}
/** Structured data, only for things that really exist. */
export const jsonLd = (data: object) => ({ type: 'application/ld+json', dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, '\\u003c') } })

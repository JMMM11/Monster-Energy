import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { mono } from '@/components/ui/mono'
import { CAN_SOURCES, FONTS, LOGO, SCANS } from '@/content/credits'
import { PHOTOS, type Photo } from '@/content/photos'
import { product } from '@/content/products'
import { href, isLang, tx } from '@/lib/i18n'
import { meta } from '@/lib/seo'
import '@/components/help/help.css'

export async function generateMetadata({ params }: PageProps<'/[lang]/creditos'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = tx(lang)
  return meta(lang, { section: 'creditos', title: t('Créditos de fotos, latas y tipografías', 'Photo, can and typeface credits'), description: t('Autor, licencia y enlace original de cada fotografía de la web, de las latas y de las tipografías.', 'Author, licence and original link for every photograph on the site, for the cans and for the typefaces.') })
}

export default async function Credits({ params }: PageProps<'/[lang]/creditos'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = tx(lang), photos = Object.values(PHOTOS) as Photo[], out = (to: string, label: string) => <a className="link" href={to} target="_blank" rel="noreferrer">{label}</a>
  return (
    <main id="main" className={`cr ${mono.variable}`}>
      <header className="wrap cr-top">
        <h1>{t('Hoja de contactos', 'Contact sheet')}</h1>
        <p className="lead">{t(`Las ${photos.length} fotografías de esta web vienen de Wikimedia Commons, y estas son las personas que las hicieron. Se han recortado, cambiado de tamaño, silueteado o pasado a una tinta.`, `The ${photos.length} photographs on this site come from Wikimedia Commons, and these are the people who took them. They have been cropped, resized, cut out or printed in one ink.`)}</p>
      </header>
      <ul className="cr-film">
        {photos.map((p, i) => (
          <li key={p.src}>
            <a href={p.page} target="_blank" rel="noreferrer" aria-label={t(`Original de «${p.title}» en Wikimedia Commons`, `Original of “${p.title}” on Wikimedia Commons`)}><Image src={p.src} alt={p.alt[lang]} fill sizes="(max-width: 640px) 50vw, (max-width: 1100px) 25vw, 17vw" quality={60} style={{ objectPosition: p.focus }} /></a>
            <p><span aria-hidden="true">{i + 1}{i % 2 ? 'A' : ''}</span><b>{p.author}</b>{p.licenceUrl ? out(p.licenceUrl, p.licence) : p.licence === 'Public domain' ? t('Dominio público', 'Public domain') : p.licence}</p>
          </li>
        ))}
      </ul>
      <section className="wrap cr-rest" aria-labelledby="cr-cans">
        <h2 id="cr-cans">{t('Las latas', 'The cans')}</h2>
        <div>
          <p>{t('Ninguna etiqueta está dibujada. Cada una se desenrolló de una fotografía real y se volvió a montar sobre una lata en 3D. Las que salen de fotos CC BY-SA 4.0 se comparten con esa misma licencia.', 'No label is drawn. Each one was unrolled from a real photograph and wrapped again around a 3D can. The ones taken from CC BY-SA 4.0 photos are shared under that same licence.')}</p>
          <ul>{CAN_SOURCES.map(s => <li key={s.page}>{out(s.page, s.title)}, {s.author}, {out(s.licenceUrl, s.licence)}: {s.cans.map((c, i) => <span key={c}>{i > 0 && ', '}<Link href={href(lang, 'bebidas', c)}>{product(c)?.name}</Link></span>)}.</li>)}</ul>
          <p>{t('Ultra Blue y Ultra Violet no tienen foto libre todavía, así que su lata queda en blanco. El ', 'Ultra Blue and Ultra Violet have no free photograph yet, so their can stays blank. The ')}{out(LOGO, t('logotipo', 'logo'))}{t(' es el de Wikimedia Commons, sin cambios, y es una marca registrada.', ' is the one on Wikimedia Commons, unchanged, and is a registered trademark.')}</p>
        </div>
        <h2>{t('Objetos y texturas', 'Objects and textures')}</h2>
        <p>{t('Escaneados en 3D de Poly Haven, CC0: ', '3D scans from Poly Haven, CC0: ')}{SCANS.map((s, i) => <span key={s.id}>{i > 0 && ', '}{out(s.url, s.id)}</span>)}. {t('El hielo, los vasos, los decorados, la persiana y el papel están hechos para esta web.', 'The ice, the glasses, the sets, the shutter and the paper were made for this site.')}</p>
        <h2>{t('Tipografías', 'Typefaces')}</h2>
        <ul>{FONTS.map(f => <li key={f.name}>{out(f.url, f.name)}, {f.author}, {f.licence}.</li>)}</ul>
      </section>
    </main>
  )
}

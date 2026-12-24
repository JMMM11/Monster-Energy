import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ViewTransition } from 'react'
import { Buy } from '@/components/product/Buy'
import { Card } from '@/components/product/Card'
import { Facts } from '@/components/product/Facts'
import { Turn } from '@/components/product/Turn'
import { Stand, World } from '@/components/product/World'
import { Icon, Rush } from '@/components/ui/atoms'
import { FAMILIES, PRODUCTS, product, type Product } from '@/content/products'
import { href, isLang, tx } from '@/lib/i18n'
import { paint } from '@/lib/paint'
import { jsonLd, meta } from '@/lib/seo'
import '@/components/product/product.css'

export const generateStaticParams = () => PRODUCTS.map(p => ({ slug: p.slug }))

export async function generateMetadata({ params }: PageProps<'/[lang]/bebidas/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params, p = product(slug)
  return isLang(lang) && p ? meta(lang, { section: 'bebidas', slug, title: `Monster ${p.name}`, description: `${p.flavour[lang]}. ${p.description[lang]}`, image: `/media/og/${slug}.jpg` }) : {}
}

/** Closest cans first: same family, then shared tastes, then same sugar. */
function related(p: Product) {
  const score = (o: Product) => (o.family === p.family ? 4 : 0) + 2 * o.tastes.filter(x => p.tastes.includes(x)).length + (o.sugarFree === p.sugarFree ? 1 : 0)
  return PRODUCTS.filter(o => o !== p && o.photo).sort((a, b) => score(b) - score(a)).slice(0, 4)
}

export default async function Drink({ params }: PageProps<'/[lang]/bebidas/[slug]'>) {
  const { lang, slug } = await params, p = product(slug)
  if (!isLang(lang) || !p) notFound()
  const t = tx(lang), i = PRODUCTS.indexOf(p), n = PRODUCTS.length, near = [PRODUCTS[(i + n - 1) % n]!, PRODUCTS[(i + 1) % n]!] as const, more = related(p)
  const go = (o: Product, back: boolean) => (
    <Link className={back ? 'back' : undefined} href={href(lang, 'bebidas', o.slug)} rel={back ? 'prev' : 'next'}>
      <ViewTransition name={`can-${o.slug}`} share="can" default="none"><span className="pd-thumb">{o.photo && <Image src={`/media/cans/${o.slug}.webp`} alt="" width={52} height={128} loading="eager" />}</span></ViewTransition>
      <span><span className="vh">{back ? t('Anterior: ', 'Previous: ') : t('Siguiente: ', 'Next: ')}</span>{o.name}</span><Icon i="chev" />
    </Link>
  )
  const url = (path: string) => new URL(path, process.env.SITE_URL ?? 'http://localhost:3000').href
  return (
    <main id="main" data-ink={p.stage.light ? 'dark' : undefined} style={paint(p.stage)}>
      <section className="pd" data-layout={p.layout} data-can="" key={p.slug}>
        <World slug={p.slug} layout={p.layout} eager alt={p.set[lang]} />
        <h1 className="pd-title"><Rush text={p.title[0]} em={4.4} /><Rush text={p.title[1]} em={4.4} /></h1>
        <Stand lang={lang} p={p} sizes="(max-width: 860px) 40vw, 24vw" eager morph alt />
        <div className="pd-copy">
          <p className="pd-taste">{p.flavour[lang]}</p>
          <p>{p.description[lang]}</p>
          <div className="pd-do"><Buy slug={p.slug} name={p.name} lang={lang} /><a className="act" href="#ficha">{t('Información nutricional', 'Nutrition facts')}</a></div>
        </div>
        <nav className="pd-pager" aria-label={t('Otras latas', 'Other cans')}>{go(near[0], true)}{go(near[1], false)}</nav>
      </section>

      <Facts lang={lang} p={p} />

      <section className="pt" aria-labelledby="pt-h">
        <div className="wrap grid">
          <div className="pt-txt">
            <h2 id="pt-h">{t('Dale la vuelta', 'Turn it round')}</h2>
            <p className="lead">{p.photo
              ? t('Arrastra la lata: gira 32 grados a cada lado. La etiqueta es la de verdad, con su letra pequeña y sus gotas.', 'Drag the can: it turns 32 degrees each way. The label is the real one, small print and droplets included.')
              : t('Falta la foto de su etiqueta. En cuanto llegue, esta lata girará como las demás.', 'The photograph of its label is missing. Once it arrives, this can will turn like the others.')}</p>
            <dl>
              <div><dt>{t('Familia', 'Family')}</dt><dd>{FAMILIES[p.family][lang]}</dd></div>
              <div><dt>{t('Envases', 'Packs')}</dt><dd>{p.sizes.join(', ')}</dd></div>
            </dl>
            <a className="act" href={p.source} target="_blank" rel="noreferrer">{t('Ficha oficial', 'Official page')}</a>
          </div>
          {p.photo ? <Turn lang={lang} slug={p.slug} name={p.name} rim={p.stage.hot ?? p.stage.accent} /> : <div className="turn none"><Stand lang={lang} p={p} sizes="260px" /></div>}
        </div>
      </section>

      <section className="pr" aria-labelledby="pr-h">
        <div className="wrap pr-head"><h2 id="pr-h">{more.every(o => o.family === p.family) ? t('Su familia', 'Its family') : t('Se le parecen', 'Close relatives')}</h2><Link className="act" href={href(lang, 'bebidas')}>{t('Todo el catálogo', 'The full range')}</Link></div>
        <ul className="pr-shelf">{more.map(o => <li key={o.slug}><Card lang={lang} p={o} open level="h3" /></li>)}</ul>
      </section>
      <script {...jsonLd({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[t('Bebidas', 'Drinks'), href(lang, 'bebidas')], [p.name, href(lang, 'bebidas', slug)]].map(([name, path], k) => ({ '@type': 'ListItem', position: k + 1, name, item: url(path!) })) })} />
    </main>
  )
}

import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { Catalogue, Wall } from '@/components/product/Catalogue'
import { Rush } from '@/components/ui/atoms'
import { PRODUCTS } from '@/content/products'
import { isLang, tx } from '@/lib/i18n'
import { meta } from '@/lib/seo'

export async function generateMetadata({ params }: PageProps<'/[lang]/bebidas'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = tx(lang)
  return meta(lang, { section: 'bebidas', title: t('Bebidas: encuentra tu Monster', 'Drinks: find your Monster'), description: t(`${PRODUCTS.length} latas con su cafeína, sus azúcares y su fuente. Filtra por familia, sabor, color, país o sin azúcares.`, `${PRODUCTS.length} cans with their caffeine, sugar and source. Filter by family, taste, colour, country or zero sugar.`) })
}

const BACK = ['monarch', 'ultra-fiesta-mango', 'ultra-strawberry-dreams', 'nitro-super-dry', 'java-mean-bean', 'ultra-watermelon', 'rehab-tea-lemonade', 'reserve-white-pineapple']
const FRONT = ['khaotic', 'ultra-gold', 'ultra-white', 'mango-loco', 'original-green', 'ultra-red', 'ultra-paradise', 'pipeline-punch', 'pacific-punch']

export default async function Drinks({ params }: PageProps<'/[lang]/bebidas'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = tx(lang)
  const row = (slugs: string[], name: string) => <ul className={name}>{slugs.map(s => <li key={s}><Image src={`/media/cans/${s}.webp`} alt="" width={260} height={640} sizes="(max-width: 860px) 110px, 12vw" loading="eager" /></li>)}</ul>
  return (
    <main id="main">
      <div className="cat-top">
        <h1 className="wrap"><Rush text={t('Encuentra', 'Find your')} em={5.6} /><Rush text={t('tu Monster', 'Monster')} em={5.6} /></h1>
        <div className="cat-team" aria-hidden="true">{row(BACK, 'back')}{row(FRONT, 'front')}</div>
      </div>
      <div className="cat-lead wrap">
        <p className="lead">{t('Diecinueve latas de los catálogos de España y Estados Unidos. Cada una trae la cafeína y los azúcares que publica la marca, con enlace a la página de donde salen.', 'Nineteen cans from the Spanish and US ranges. Each one comes with the caffeine and sugar the brand publishes, linked to the page they were read on.')}</p>
      </div>
      <Suspense fallback={<Wall lang={lang} list={PRODUCTS} />}><Catalogue lang={lang} /></Suspense>
    </main>
  )
}

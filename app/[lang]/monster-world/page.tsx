import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Activity } from 'react'
import { Loop } from '@/components/ui/Loop'
import { Rush } from '@/components/ui/atoms'
import { Odometer } from '@/components/world/Odometer'
import { Shutter } from '@/components/world/Shutter'
import { OFFICIAL } from '@/content/links'
import { photo } from '@/content/photos'
import { PRODUCTS } from '@/content/products'
import { BILL } from '@/content/world'
import { href, isLang, tx } from '@/lib/i18n'
import { media } from '@/lib/media'
import { meta } from '@/lib/seo'
import { rush } from '@/lib/type'
import '@/components/world/world.css'

// only for the names written on the "hello" stickers
const marker = localFont({ src: '../../fonts/marker.woff2', variable: '--font-marker', display: 'swap', preload: false })

export async function generateMetadata({ params }: PageProps<'/[lang]/monster-world'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = tx(lang)
  return meta(lang, { section: 'monster-world', title: t('Monster World: música, calle e historia', 'Monster World: music, street and history'), description: t('Doce músicos en el cartel, artistas de calle, una empresa que empezó vendiendo zumo en 1935 y una lata que vuelve a ser lata.', 'Twelve musicians on the bill, street artists, a company that started out selling juice in 1935 and a can that becomes a can again.'), image: '/media/og/monster-world.jpg' })
}

export default async function World({ params }: PageProps<'/[lang]/monster-world'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = tx(lang), stage = photo('st-stage'), bass = photo('st-bass'), green = 'original-green', clip = media('/media/video/escenario.mp4')
  return (
    <main id="main" className={marker.variable}>
      <Shutter lang={lang}>
        <Image src={stage.src} alt={stage.alt[lang]} fill sizes="100vw" quality={75} style={{ objectPosition: stage.focus }} />
        {clip && <Loop lang={lang} src={clip} />}
        <div className="wrap">
          <h2>{t('Doce nombres en el cartel', 'Twelve names on the bill')}</h2>
          <p className="lead">{t('Thrash, hardcore, rap y reggae: es la música que la marca lleva de gira, con los nombres de su equipo oficial.', 'Thrash, hardcore, rap and reggae: this is the music the brand takes on tour, with the names on its official roster.')}</p>
        </div>
      </Shutter>

      <Activity><section className="bill" aria-label={t('El cartel', 'The bill')}>
        <ul data-in="lines">
          {BILL.map((row, i) => (
            <li key={i} style={{ '--i': i } as React.CSSProperties}><ul>{row.map(n => <li key={n} style={{ flexGrow: rush(n).em }}><Rush text={n} /></li>)}</ul></li>
          ))}
        </ul>
        <div className="bill-pic"><Image src={bass.src} alt={bass.alt[lang]} fill sizes="100vw" quality={75} style={{ objectPosition: bass.focus }} /></div>
      </section></Activity>

      <Activity><Odometer lang={lang} title={t('Del zumo a la garra', 'From juice to claw')} /></Activity>

      <Activity><section className="alu" aria-labelledby="alu-h">
        <div className="wrap alu-in">
          <div className="alu-can"><Image src={`/media/cans/${green}.webp`} alt="" width={520} height={1280} sizes="(max-width: 860px) 56vw, 26vw" /><Image src={`/media/cans/${green}.webp`} alt={t('Una lata Monster con siete décimas partes en color', 'A Monster can with seven tenths of it in colour')} width={520} height={1280} sizes="(max-width: 860px) 56vw, 26vw" /><p>68–73 %</p></div>
          <div className="alu-txt">
            <h2 id="alu-h"><Rush text={t('La lata', 'The can')} em={4.4} /><Rush text={t('vuelve', 'comes back')} em={4.4} /></h2>
            <p className="lead">{t('Entre el 68 y el 73 % del aluminio de una lata Monster es reciclado. Así lo cuenta la marca:', 'Between 68 and 73% of the aluminium in a Monster can is recycled. This is how the brand puts it:')}</p>
            <ul>
              <li><b>97 %</b> {t('de los productos van en latas que se pueden reciclar enteras.', 'of its products come in cans that can be recycled whole.')}</li>
              <li><b>90 %</b> {t('menos de energía que si la lata se hiciera con aluminio nuevo.', 'less energy than making the can from new aluminium.')}</li>
              <li><b>{t('100.000', '100,000')}</b> {t('árboles pagados para tierras quemadas por incendios.', 'trees paid for, for land burned by wildfires.')}</li>
            </ul>
            <p className="alu-do"><Link className="cta dark" href={href(lang, 'bebidas')}>{t(`Ver las ${PRODUCTS.length} latas`, `See the ${PRODUCTS.length} cans`)}</Link><a className="act" href={OFFICIAL.sustainability} target="_blank" rel="noreferrer">{t('Leer la página oficial', 'Read the official page')}</a></p>
            <p className="alu-src">{t('Fechas de la historia: Wikipedia, ', 'Dates in the history: Wikipedia, ')}<a className="link" href={OFFICIAL.history} target="_blank" rel="noreferrer">Monster Beverage</a> {t('y', 'and')} <a className="link" href={OFFICIAL.brand} target="_blank" rel="noreferrer">Monster Energy</a>.</p>
          </div>
        </div>
      </section></Activity>
    </main>
  )
}

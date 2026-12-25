import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Rush } from '@/components/ui/atoms'
import { OFFICIAL } from '@/content/links'
import { href, isLang, tx } from '@/lib/i18n'
import { meta } from '@/lib/seo'
import '@/components/help/help.css'

export async function generateMetadata({ params }: PageProps<'/[lang]/legal'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = tx(lang)
  return meta(lang, { section: 'legal', title: t('Información legal', 'Legal information'), description: t('Qué es esta web, de quién son las marcas, qué guarda en tu navegador y dónde están los textos legales de Monster Energy.', 'What this site is, who owns the trademarks, what it keeps in your browser and where Monster Energy’s own legal texts are.') })
}

export default async function Legal({ params }: PageProps<'/[lang]/legal'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = tx(lang), out = (to: string, label: string) => <a className="link" href={to} target="_blank" rel="noreferrer">{label}</a>
  return (
    <main id="main" className="lg">
      <h1><Rush text={t('La letra', 'The small')} em={4.6} /><span className="outline"><Rush text={t('pequeña', 'print')} em={4.6} /></span></h1>
      <div className="paper lg-sheet">
        <div className="wrap lg-in">
          <p className="lg-first">{t('Esta web es un proyecto conceptual independiente, hecho sin relación con Monster Energy Company.', 'This website is an independent concept project, made with no connection to Monster Energy Company.')}</p>
          <section><h2>{t('Marcas', 'Trademarks')}</h2><p>{t('Monster Energy, la garra, Unleash the Beast y los nombres de las bebidas son marcas de Monster Energy Company. Los demás nombres de equipos, series y competiciones pertenecen a sus dueños. Las personas que aparecen no tienen relación con esta web.', 'Monster Energy, the claw, Unleash the Beast and the drink names are trademarks of Monster Energy Company. Other team, series and competition names belong to their owners. The people shown have no connection with this website.')}</p></section>
          <section><h2>{t('Datos', 'Facts')}</h2><p>{t('La cafeína, los azúcares y los ingredientes se copiaron el 24 de diciembre de 2026 de las páginas oficiales y de la base de datos de alimentos del USDA. Cambian de un país a otro y con el tiempo: manda lo que ponga tu lata.', 'Caffeine, sugar and ingredients were copied on 24 December 2026 from the official pages and the USDA food database. They change from country to country and over time: what your can says is what counts.')}</p></section>
          <section><h2>{t('Tu navegador', 'Your browser')}</h2><p>{t('Esta web no usa cookies ni analítica, y ningún formulario envía nada. El carrito se guarda en tu propio navegador, en el almacenamiento local, y se borra si lo vacías o limpias los datos del sitio.', 'This site uses no cookies or analytics, and no form sends anything. The cart is kept in your own browser, in local storage, and goes away when you empty it or clear the site data.')}</p></section>
          <section><h2>{t('Fotografías', 'Photographs')}</h2><p>{t('Todas tienen licencia libre o son de dominio público. Autores, licencias y enlaces, en ', 'All of them are freely licensed or in the public domain. Authors, licences and links are in ')}<Link className="link" href={href(lang, 'creditos')}>{t('créditos', 'credits')}</Link>.</p></section>
          <section><h2>{t('Textos legales de la marca', 'The brand’s own legal texts')}</h2><p>{out(OFFICIAL.privacy, t('Privacidad', 'Privacy'))}, {out(OFFICIAL.cookies, t('cookies', 'cookies'))} {t('y', 'and')} {out(OFFICIAL.terms, t('condiciones de uso', 'terms of use'))}. {t('Valen para monsterenergy.com, que es otra web.', 'They apply to monsterenergy.com, which is a different website.')}</p></section>
        </div>
      </div>
    </main>
  )
}

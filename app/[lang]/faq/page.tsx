import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Rush } from '@/components/ui/atoms'
import { OFFICIAL } from '@/content/links'
import { PRODUCTS, caffeine } from '@/content/products'
import { href, isLang, tx } from '@/lib/i18n'
import { meta } from '@/lib/seo'
import '@/components/help/help.css'

export async function generateMetadata({ params }: PageProps<'/[lang]/faq'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = tx(lang)
  return meta(lang, { section: 'faq', title: t('Preguntas frecuentes', 'Frequently asked questions'), description: t('Cafeína, azúcares, gluten, compras, patrocinios y qué es esta web. Respuestas cortas con las palabras de la propia marca.', 'Caffeine, sugar, gluten, shopping, sponsorship and what this website is. Short answers in the brand’s own terms.') })
}

export default async function Faq({ params }: PageProps<'/[lang]/faq'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = tx(lang), mg = PRODUCTS.map(p => ({ p, f: caffeine(p) })).filter(x => x.f).sort((a, b) => a.f!.caffeine! - b.f!.caffeine!), low = mg[0]!, high = mg.at(-1)!, free = PRODUCTS.filter(p => p.sugarFree)
  const out = (to: string, label: string) => <a className="link" href={to} target="_blank" rel="noreferrer">{label}</a>
  // question, the answer in two or three words, and the sentence that backs it up
  const groups: [string, [string, string, ReactNode][]][] = [
    [t('La lata', 'The can'), [
      [t('¿Cuánta cafeína lleva?', 'How much caffeine is in it?'), `${low.f!.caffeine}–${high.f!.caffeine} mg`, t(`Por lata, según cuál abras. La que más lleva es ${high.p.name}. Cada ficha dice la cifra, el tamaño y de dónde sale.`, `Per can, depending on which one you open. ${high.p.name} has the most. Each page gives the figure, the size and where it comes from.`)],
      [t('¿Hay sin azúcar?', 'Is there a sugar-free one?'), t(`${free.length} de ${PRODUCTS.length}`, `${free.length} of ${PRODUCTS.length}`), <><Link className="link" href={`${href(lang, 'bebidas')}?${t('sin-azucares', 'zero-sugar')}=1`}>{t('Míralas juntas', 'See them together')}</Link>.</>],
      [t('¿Quién no debería beberla?', 'Who should not drink it?'), t('Niños y embarazadas', 'Children, pregnant women'), t('Tampoco mujeres en periodo de lactancia ni personas sensibles a la cafeína. Así lo avisa la marca.', 'Nor breastfeeding women or people sensitive to caffeine. That is the brand’s own warning.')],
      [t('¿Lleva gluten?', 'Does it contain gluten?'), 'No', t('La marca dice que sus productos no contienen ingredientes de tipo gluten.', 'The brand says its products contain no gluten-type ingredients.')],
      [t('¿Es vegana?', 'Is it vegan?'), t('Sin certificar', 'Not certified'), t('Ningún producto tiene el sello vegano. Las líneas Java y Muscle llevan lácteos.', 'No product carries a vegan certificate. The Java and Muscle lines contain dairy.')],
      [t('¿De dónde sale la taurina?', 'Where does the taurine come from?'), t('Es sintética', 'It is synthetic'), t('No viene de ningún animal.', 'It does not come from any animal.')],
      [t('Mi lata está mal, ¿qué hago?', 'My can is wrong. What now?'), t('Busca el código', 'Find the code'), <>{t('El de producción, impreso en la lata. Con él, cuéntale a la marca si sabe raro, no tiene gas, está hinchada o golpeada: ', 'The production code, printed on the can. Give it to the brand and say whether it tastes odd, is flat, swollen or damaged: ')}<Link className="link" href={href(lang, 'contacto')}>{t('contacto', 'contact')}</Link>.</>],
    ]],
    [t('Comprar', 'Buying'), [
      [t('¿Puedo pagar aquí?', 'Can I pay here?'), 'No', <>{t('El carrito guarda tu lista para llevártela a la tienda. ', 'The cart keeps your list so you can take it to the shop. ')}{out(OFFICIAL.buy, t('El buscador oficial', 'The official store finder'))}{t(' dice dónde hay.', ' tells you who stocks it.')}</>],
      [t('¿Dónde se compra por cajas?', 'Where can I buy it by the case?'), t('En Estados Unidos', 'In the United States'), t('En Sam’s Club, Costco, BJ’s, Target, Walmart y Amazon.', 'At Sam’s Club, Costco, BJ’s, Target, Walmart and Amazon.')],
    ]],
    [t('La marca', 'The brand'), [
      [t('¿Me pagan por llevar la garra en el coche?', 'Will they pay me to wrap my car?'), t('Oferta falsa', 'Fake offer'), t('Los vehículos de promoción son de la empresa y los conducen sus empleados.', 'Promotional vehicles belong to the company and are driven by its employees.')],
      [t('Tengo una idea para un sabor', 'I have an idea for a flavour'), t('No la mandes', 'Do not send it'), t('La marca no acepta ideas que no ha pedido. Así nadie discute después de quién era.', 'The brand does not accept ideas it did not ask for. That way nobody argues later about whose it was.')],
      [t('¿Cómo consigo patrocinio?', 'How do I get sponsored?'), 'Monster Army', <>{t('Es la puerta si compites en moto, BMX, MTB, skate, surf o nieve. ', 'That is the door if you compete in moto, BMX, MTB, skate, surf or snow. ')}{out(OFFICIAL.army, t('Pide plaza', 'Apply'))}{t('. Para gaming hay un apartado en el formulario de contacto.', '. For gaming, the contact form has its own section.')}</>],
    ]],
    [t('Esta web', 'This website'), [
      [t('¿Es la web oficial?', 'Is this the official site?'), 'No', <>{t('Es un proyecto conceptual independiente. La oficial es ', 'It is an independent concept project. The official one is ')}{out('https://www.monsterenergy.com/', 'monsterenergy.com')}.</>],
      [t('¿De dónde salen los datos y las fotos?', 'Where do the facts and photos come from?'), t('Todo enlazado', 'All linked'), <>{t('Cada ficha y cada noticia lleva a su fuente. Las fotos, con autor y licencia, están en ', 'Every drink and every story leads to its source. The photos, with author and licence, are in ')}<Link className="link" href={href(lang, 'creditos')}>{t('créditos', 'credits')}</Link>.</>],
    ]],
  ]
  return (
    <main id="main" className="fq">
      <div className="wrap fq-in">
        <div className="fq-can" aria-hidden="true"><Image src="/media/cans/original-green.webp" alt="" width={520} height={1280} sizes="(max-width: 860px) 34vw, 24vw" loading="eager" /></div>
        <div className="fq-label">
          <h1><Rush text={t('¿Dudas?', 'Questions?')} em={lang === 'es' ? 4.2 : 5.6} /></h1>
          <p className="fq-n"><span>{t('Respuestas por envase', 'Answers per container')}</span><b>{groups.reduce((n, [, l]) => n + l.length, 0)}</b></p>
          {groups.map(([name, list]) => (
            <section key={name} aria-label={name}>
              <h2>{name}</h2>
              {list.map(([q, short, a]) => <div key={q} className="fq-row"><h3>{q}</h3><b>{short}</b><p>{a}</p></div>)}
            </section>
          ))}
          <p className="fq-end"><Link className="cta dark" href={href(lang, 'contacto')}>{t('Preguntar a la marca', 'Ask the brand')}</Link><a className="act" href={OFFICIAL.faq} target="_blank" rel="noreferrer">{t('Preguntas en la web oficial', 'Questions on the official site')}</a></p>
        </div>
      </div>
    </main>
  )
}

import { Rush } from '@/components/ui/atoms'
import { FAMILIES, caffeine, sugars, type Facts as Row, type Product } from '@/content/products'
import { num, tx, type Lang } from '@/lib/i18n'

const ROWS = [
  ['kcal', 'Energía', 'Energy', 'kcal'], ['fat', 'Grasas', 'Fat', 'g'], ['saturated', 'de ellas, saturadas', 'of which saturates', 'g'], ['carbs', 'Hidratos', 'Carbohydrate', 'g'],
  ['sugars', 'de ellos, azúcares', 'of which sugars', 'g'], ['protein', 'Proteínas', 'Protein', 'g'], ['sodium', 'Sodio', 'Sodium', 'mg'], ['caffeine', 'Cafeína', 'Caffeine', 'mg'],
] as const satisfies readonly (readonly [keyof Row, string, string, string])[]

/** Published figures only: one column per market and pack, each with its source. Nothing is converted between them. */
export function Facts({ lang, p }: { lang: Lang; p: Product }) {
  const t = tx(lang), c = caffeine(p), s = sugars(p), place = (f: Row) => (f.market === 'ES' ? t('España', 'Spain') : t('Estados Unidos', 'United States'))
  const spain = p.facts.find(f => f.market === 'ES'), per100 = spain?.caffeine ? num(spain.caffeine / 5, lang) : null
  const big = (n: number, unit: string, what: string, f: Row) => <p className="pf-n"><b>{num(n, lang)}<small> {unit}</small></b><span>{what} {f.per[lang]}, {place(f)}</span></p>
  return (
    <section id="ficha" className="pf" aria-labelledby="pf-h">
      <div className="pf-word outline" data-bleed="" aria-hidden="true"><Rush hidden text={FAMILIES[p.family].es.replace('Monster', '').trim().split(' ')[0]!} /></div>
      <div className="wrap grid">
        <div className="pf-big">
          <h2 id="pf-h">{t('Lo que lleva', 'What is in it')}</h2>
          {c?.caffeine != null && big(c.caffeine, 'mg', t('de cafeína', 'of caffeine'), c)}
          {s?.sugars != null && big(s.sugars, 'g', t('de azúcares', 'of sugar'), s)}
        </div>
        <div className="pf-side">
          <div className="pf-scroll" tabIndex={0} role="region" aria-label={t('Tabla nutricional', 'Nutrition table')}>
            <table>
              <thead><tr><td />{p.facts.map((f, i) => <th key={i} scope="col">{place(f)}<span>{f.per[lang]}</span></th>)}</tr></thead>
              <tbody>
                {ROWS.filter(([k]) => p.facts.some(f => f[k] != null)).map(([k, es, en, unit]) => (
                  <tr key={k} data-sub={k === 'sugars' || k === 'saturated' ? '' : undefined}>
                    <th scope="row">{t(es, en)}</th>
                    {p.facts.map((f, i) => <td key={i}>{f[k] != null ? `${num(f[k], lang)} ${unit}` : <span className="missing">{t('sin publicar', 'not published')}</span>}</td>)}
                  </tr>
                ))}
              </tbody>
              <tfoot><tr><th scope="row">{t('Fuente', 'Source')}</th>{p.facts.map((f, i) => <td key={i}><a className="link" href={f.source} target="_blank" rel="noreferrer">{new URL(f.source).hostname.replace('www.', '')}</a></td>)}</tr></tfoot>
            </table>
          </div>
          <h3>{t('Ingredientes', 'Ingredients')}</h3>
          <p>{p.ingredients ? <>{p.ingredients[lang]} <span className="missing">{t('Según el envase de Estados Unidos.', 'As printed on the US pack.')}</span></> : <span className="missing">[FALTA: {t('lista de ingredientes, copiada de la lata', 'list of ingredients, copied from the can')}]</span>}</p>
          <p className="pf-warn">{per100
            ? t(`Contenido elevado de cafeína: no recomendado para niños ni mujeres embarazadas o en período de lactancia (${per100} mg/100 ml).`, `High caffeine content. Not recommended for children or pregnant or breast-feeding women (${per100} mg/100 ml).`)
            : t('Contenido elevado de cafeína: no recomendado para niños, personas sensibles a la cafeína ni mujeres embarazadas o en período de lactancia.', 'High caffeine content. Not recommended for children, people sensitive to caffeine, pregnant women or women who are nursing.')}</p>
        </div>
      </div>
    </section>
  )
}

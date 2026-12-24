import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { OfficeNow } from '@/components/help/OfficeNow'
import { Rush } from '@/components/ui/atoms'
import { OFFICIAL } from '@/content/links'
import { isLang, tx } from '@/lib/i18n'
import { meta } from '@/lib/seo'
import '@/components/help/help.css'

export async function generateMetadata({ params }: PageProps<'/[lang]/contacto'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = tx(lang)
  return meta(lang, { section: 'contacto', title: t('Contacto', 'Contact'), description: t('Teléfono, horario y dirección de Monster Energy, y qué tener a mano antes de abrir el formulario oficial.', 'Phone, hours and address of Monster Energy, and what to have ready before opening the official form.') })
}

export default async function Contact({ params }: PageProps<'/[lang]/contacto'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = tx(lang)
  // the ten subjects of the official form, each with what the brand asks for
  const topics: [string, string][] = [
    [t('Mi lata tiene un problema', 'My can has a problem'), t('Ten la lata delante: el código de producción va impreso en ella. Di si es el sabor, el gas, una lata hinchada o un golpe.', 'Keep the can in front of you: the production code is printed on it. Say whether it is the taste, the fizz, a swollen can or a dent.')],
    [t('Una pregunta sobre una bebida', 'A question about a drink'), t('Pregunta por una bebida concreta. En ingredientes y alérgenos la respuesta cambia de una lata a otra.', 'Ask about one drink. For ingredients and allergens the answer changes from can to can.')],
    [t('Quiero vender Monster', 'I want to sell Monster'), t('El formulario de ventas es la vía para tiendas. Responden en tres a cinco días laborables.', 'The sales form is the way in for shops. They answer within three to five business days.')],
    [t('Una promoción', 'A promotion'), t('Di cómo se llama la promoción y en qué país la has visto.', 'Say what the promotion is called and which country you saw it in.')],
    [t('Un negocio', 'A business proposal'), t('Propuestas para la empresa. Los sabores y anuncios que nadie ha pedido no los aceptan.', 'Proposals for the company. They do not accept unsolicited flavours or adverts.')],
    [t('Prensa', 'Press'), t('Explica para qué medio trabajas y qué necesitas exactamente.', 'Explain which outlet you work for and exactly what you need.')],
    [t('Un evento', 'An event'), t('Avisa con diez a doce semanas. El público tiene que ser mayor de 18 años y no puede ser en un instituto ni para recaudar fondos.', 'Give ten to twelve weeks’ notice. The audience must be over 18, and it cannot be at a high school or a fundraiser.')],
    [t('Patrocinio de gaming', 'Gaming sponsorship'), t('Equipos, torneos y creadores tienen su propio apartado en el formulario.', 'Teams, tournaments and creators have their own section in the form.')],
    [t('Un fallo en monsterenergy.com', 'A fault on monsterenergy.com'), t('Di qué página fallaba y qué navegador usabas.', 'Say which page failed and which browser you were using.')],
    [t('Otra cosa', 'Something else'), t('Consulta general. Cuanto más concreta, antes llega a quien sabe la respuesta.', 'General enquiry. The more specific it is, the sooner it reaches someone who knows.')],
  ]
  return (
    <main id="main">
      <header className="ct-top">
        <h1>{t('Llama a la bestia', 'Call the beast')}</h1>
        <a className="ct-tel" href="tel:+18663224466" aria-label={t('Llamar al 1-866-322-4466', 'Call 1-866-322-4466')}><Rush text="1-866-322-4466" hidden /></a>
        <div className="wrap ct-how">
          <OfficeNow lang={lang} />
          <p>{t('Oficina de Estados Unidos, en inglés. También en el ', 'United States office. Also on ')}<a className="link" href="tel:+18554881212">1-855-488-1212</a>.</p>
          <address>Monster Energy<br />1 Monster Way<br />Corona, CA 92879<br />{t('Estados Unidos', 'United States')}</address>
        </div>
      </header>
      <section className="wrap ct-in" aria-labelledby="ct-h">
        <h2 id="ct-h">{t('O escribe. ¿De qué va?', 'Or write. What is it about?')}</h2>
        <div className="ct-list">
          {topics.map(([q, a], i) => (
            <details key={q} name="ct" open={i === 0}>
              <summary>{q}</summary>
              <div><p>{a}</p><a className="cta" href={OFFICIAL.contact} target="_blank" rel="noreferrer">{t('Abrir el formulario oficial', 'Open the official form')}</a></div>
            </details>
          ))}
        </div>
      </section>
    </main>
  )
}

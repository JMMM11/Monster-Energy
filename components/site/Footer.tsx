import Image from 'next/image'
import Link from 'next/link'
import { Arrow, Rush } from '@/components/ui/atoms'
import { OFFICIAL, SOCIAL } from '@/content/links'
import { FAMILIES, type Family } from '@/content/products'
import { SPORTS } from '@/content/sports'
import { href, tx, type Lang } from '@/lib/i18n'
import './footer.css'

export function Footer({ lang }: { lang: Lang }) {
  const t = tx(lang)
  const groups: { title: string; links: { name: string; to: string; out?: boolean }[] }[] = [
    { title: t('Bebidas', 'Drinks'), links: [...(Object.keys(FAMILIES) as Family[]).map(f => ({ name: FAMILIES[f][lang], to: `${href(lang, 'bebidas')}?${t('familia', 'family')}=${f}` })), { name: t('Dónde comprar', 'Where to buy'), to: OFFICIAL.buy, out: true }] },
    { title: t('Deportes', 'Sports'), links: SPORTS.map(s => ({ name: s.name[lang], to: href(lang, 'deportes', s.slug) })) },
    { title: t('El mundo Monster', 'The Monster world'), links: [{ name: t('Atletas', 'Athletes'), to: href(lang, 'atletas') }, { name: t('Eventos', 'Events'), to: href(lang, 'eventos') }, { name: t('Noticias', 'News'), to: href(lang, 'noticias') }, { name: 'Monster World', to: href(lang, 'monster-world') }, { name: 'Monster Army', to: OFFICIAL.army, out: true }] },
    { title: t('Ayuda', 'Help'), links: [{ name: t('Preguntas frecuentes', 'FAQ'), to: href(lang, 'faq') }, { name: t('Contacto', 'Contact'), to: href(lang, 'contacto') }, { name: t('Información legal', 'Legal'), to: href(lang, 'legal') }, { name: t('Créditos', 'Credits'), to: href(lang, 'creditos') }] },
    { title: t('Perfiles oficiales', 'Official profiles'), links: SOCIAL.map(([name, to]) => ({ name, to, out: true })) },
  ]
  return (
    <footer className="foot">
      <div className="foot-top">
        <p className="foot-cry"><Rush text="Unleash" from={75} /><Rush text="The Beast" from={62} /></p>
        <Link className="foot-logo" href={href(lang)} aria-label={t('Monster Energy, inicio', 'Monster Energy, home')}><Image src="/media/brand/monster-energy.webp" alt="" width={881} height={400} sizes="(max-width: 700px) 70vw, 36vw" quality={85} /></Link>
      </div>
      {/* the credits at the foot of a film poster: small labels, tall narrow names, all in one block */}
      <nav className="foot-bill wrap" aria-label={t('Pie de página', 'Footer')}>
        {groups.map(g => (
          <ul key={g.title} aria-label={g.title}>
            {g.links.map((l, i) => <li key={l.name}>{i === 0 && <span aria-hidden="true">{g.title}</span>}{l.out ? <a href={l.to} target="_blank" rel="noreferrer">{l.name}</a> : <Link href={l.to}>{l.name}</Link>}</li>)}
          </ul>
        ))}
      </nav>
      <div className="foot-end wrap">
        <p>
          {t('Proyecto conceptual independiente, sin afiliación con Monster Energy Company ni con los atletas y competiciones que aparecen. Monster Energy, la garra y los nombres de las bebidas son marcas de sus propietarios. ', 'Independent concept project, not affiliated with Monster Energy Company or with the athletes and competitions shown. Monster Energy, the claw and the drink names are trademarks of their owners. ')}
          <a className="link" href={OFFICIAL.privacy} target="_blank" rel="noreferrer">{t('Privacidad', 'Privacy')}</a>, <a className="link" href={OFFICIAL.cookies} target="_blank" rel="noreferrer">cookies</a> {t('y', 'and')} <a className="link" href={OFFICIAL.terms} target="_blank" rel="noreferrer">{t('condiciones de la marca', 'the brand’s terms')}</a>.
        </p>
        <a className="foot-up" href="#top"><span>{t('Volver arriba', 'Back to top')}</span><i aria-hidden="true" /><Arrow up /></a>
      </div>
    </footer>
  )
}

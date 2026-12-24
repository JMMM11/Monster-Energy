'use client'
import Link from 'next/link'
import { Closed, useLang } from '@/components/ui/Closed'
import { href, tx } from '@/lib/i18n'

export default function NotFound() {
  const lang = useLang(), t = tx(lang)
  return (
    <Closed word="404" title={t('Aquí no hay nada', 'Nothing in here')} text={t('Esa dirección no existe o ha cambiado de sitio. Las latas siguen donde estaban.', 'That address does not exist, or it has moved. The cans are where they always were.')}>
      <Link className="cta dark" href={href(lang, 'bebidas')}>{t('Ver las bebidas', 'See the drinks')}</Link>
      <Link className="act" href={href(lang)}>{t('Ir a la portada', 'Go to the home page')}</Link>
    </Closed>
  )
}

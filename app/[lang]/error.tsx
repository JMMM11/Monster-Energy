'use client'
import Link from 'next/link'
import { useEffect } from 'react'
import { Closed, useLang } from '@/components/ui/Closed'
import { href, tx } from '@/lib/i18n'

export default function Failed({ error, retry }: { error: unknown; retry: () => void }) {
  const lang = useLang(), t = tx(lang)
  useEffect(() => { console.error(error) }, [error])
  return (
    <Closed jam word={t('Atasco', 'Jammed')} title={t('Se ha atascado', 'It got stuck')} text={t('Esta página no ha podido abrirse. Prueba otra vez.', 'This page could not open. Try again.')}>
      <button type="button" className="cta dark" onClick={() => retry()}>{t('Volver a intentarlo', 'Try again')}</button>
      <Link className="act" href={href(lang)}>{t('Ir a la portada', 'Go to the home page')}</Link>
    </Closed>
  )
}

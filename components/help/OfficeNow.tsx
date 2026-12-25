'use client'
import { useNow } from '@/components/ui/Clock'
import { office } from '@/lib/hours'
import { dates, tx, type Lang } from '@/lib/i18n'

/** Whether somebody picks up right now, in the reader's own time. */
export function OfficeNow({ lang }: { lang: Lang }) {
  const t = tx(lang), now = useNow()
  if (now === null) return <p className="ct-now">{t('De lunes a viernes, de 8:00 a 17:00 en California.', 'Monday to Friday, 8:00 to 17:00 in California.')}</p>
  const { open, next } = office(new Date(now)), locale = lang === 'es' ? 'es-ES' : 'en-GB', clock = dates(locale, { hour: '2-digit', minute: '2-digit' }).format(next)
  const when = new Date(now).toDateString() === next.toDateString() ? t(`hoy a las ${clock}`, `today at ${clock}`) : `${t('el', 'on')} ${dates(locale, { weekday: 'long' }).format(next)} ${t('a las', 'at')} ${clock}`
  return <p className="ct-now"><span className="status" data-s={open ? 'soon' : 'done'}>{open ? t('Abierto ahora', 'Open now') : t('Cerrado ahora', 'Closed now')}</span> {open ? t(`Cierran ${when}, hora tuya, salvo festivos.`, `They close ${when}, your time, public holidays aside.`) : t(`Abren ${when}, hora tuya, salvo festivos.`, `They open ${when}, your time, public holidays aside.`)}</p>
}

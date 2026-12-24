import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isLang, tx } from '@/lib/i18n'

export async function generateMetadata({ params }: PageProps<'/[lang]/[...rest]'>): Promise<Metadata> {
  const { lang } = await params
  return isLang(lang) ? { title: tx(lang)('Página no encontrada', 'Page not found') } : {}
}
/** Any address that no other route claims. */
export default function Rest() { notFound() }

import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { notFound } from 'next/navigation'
import { Activity } from 'react'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { Motion } from '@/components/site/Motion'
import { LANGS, isLang, tx } from '@/lib/i18n'
import { navData } from '@/lib/nav'
import 'lenis/dist/lenis.css'
import '../globals.css'

const archivo = localFont({ src: '../fonts/archivo.woff2', variable: '--font-archivo', weight: '600 900', declarations: [{ prop: 'font-stretch', value: '62% 125%' }], display: 'swap', adjustFontFallback: 'Arial' })
const inter = localFont({ src: '../fonts/inter.woff2', variable: '--font-inter', weight: '400 700', display: 'swap', adjustFontFallback: 'Arial' })

export const generateStaticParams = () => LANGS.map(lang => ({ lang }))
export const viewport: Viewport = { themeColor: '#050604', viewportFit: 'cover' }

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = tx(lang)
  return {
    metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3000'),
    title: { default: t('Monster Energy: Unleash the Beast', 'Monster Energy: Unleash the Beast'), template: '%s | Monster Energy' },
    description: t('Latas, deportes, atletas y calendario del universo Monster Energy. Proyecto conceptual independiente, sin afiliación con la marca.', 'Cans, sports, athletes and calendar from the Monster Energy universe. Independent concept project, not affiliated with the brand.'),
    openGraph: { type: 'website', siteName: 'Monster Energy', locale: lang === 'es' ? 'es_ES' : 'en_GB' },
    twitter: { card: 'summary_large_image' },
  }
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  return (
    <html lang={lang} className={`${archivo.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* entrances start hidden only when scripts run */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body id="top">
        <a className="skip" href="#main">{tx(lang)('Saltar al contenido', 'Skip to content')}</a>
        <Header lang={lang} data={navData(lang)} />
        {children}
        <Activity><Footer lang={lang} /></Activity>
        <Motion />
      </body>
    </html>
  )
}

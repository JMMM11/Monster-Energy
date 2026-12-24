import Link from 'next/link'
import { notFound } from 'next/navigation'
import { HeroSlider } from '@/components/hero/HeroSlider'
import { Band } from '@/components/home/Band'
import { CanStory } from '@/components/home/CanStory'
import { Names } from '@/components/home/Names'
import { NewsHome } from '@/components/home/NewsHome'
import { Panels } from '@/components/home/Panels'
import { Picker } from '@/components/home/Picker'
import { Starts } from '@/components/home/Starts'
import { Rush } from '@/components/ui/atoms'
import { ATHLETES } from '@/content/athletes'
import { HERO } from '@/content/hero'
import { photo } from '@/content/photos'
import { PRODUCTS, caffeine, sugars } from '@/content/products'
import { SPORTS, sport } from '@/content/sports'
import { href, isLang, tx } from '@/lib/i18n'
import { media } from '@/lib/media'

// the next race depends on the date: rebuilt at most once an hour
export const revalidate = 3600

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = tx(lang), withPhoto = PRODUCTS.filter(p => p.photo)
  return (
    <main id="main">
      <HeroSlider lang={lang} slides={HERO.map(s => ({ ...s, clip: media(`/media/hero/${s.slug}/entrance.mp4`) !== null }))} />
      <Band lang={lang} words={SPORTS.map(s => s.name[lang])} cans={['original-green', 'mango-loco', 'ultra-gold', 'ultra-red', 'ultra-white', 'ultra-paradise', 'pipeline-punch', 'java-mean-bean', 'khaotic', 'ultra-watermelon']} />
      <Picker lang={lang} items={withPhoto.map(p => {
        const c = caffeine(p), s = sugars(p)
        return { slug: p.slug, name: p.name, title: p.title, flavour: p.flavour[lang], text: p.description[lang], stage: p.stage, caffeine: c?.caffeine, sugars: s?.can === c?.can ? s?.sugars : undefined, can: c ? t(`Lata de ${c.can}, ${c.market === 'ES' ? 'España' : 'Estados Unidos'}`, `${c.can} can, ${c.market === 'ES' ? 'Spain' : 'United States'}`) : p.sizes[0]! }
      })} />
      <CanStory lang={lang} />
      <section className="sport-home" aria-labelledby="sport-h">
        <div className="sport-head"><h2 id="sport-h"><Rush text={t('Donde la garra', 'Where the claw')} /><Rush text={t('se ensucia', 'gets dirty')} /></h2></div>
        <div className="sport-sub wrap">
          <p className="lead">{t('Barro, humo, sal y serrín. Estos son los deportes en los que la marca pone casco, tabla o lona.', 'Mud, smoke, salt and sawdust. These are the sports where the brand puts up a helmet, a board or a mat.')}</p>
          <Link className="act" href={href(lang, 'deportes')}>{t('Los diez deportes', 'All ten sports')}</Link>
        </div>
        <Panels lang={lang} items={['motocross', 'automovilismo', 'surf', 'skate', 'bull-riding', 'snowboard', 'mma'].map(id => { const s = sport(id)!, p = photo(s.photo); return { slug: s.slug, name: s.name[lang], line: s.line[lang], src: p.src, focus: p.focus } })} />
      </section>
      <Names lang={lang} items={ATHLETES.flatMap(a => a.photo ? [{ slug: a.slug, name: a.name, short: a.short, note: a.role[lang], line: a.line[lang], src: photo(a.photo).src, focus: photo(a.photo).focus, alt: photo(a.photo).alt[lang] }] : [])} />
      <Starts lang={lang} />
      <NewsHome lang={lang} />
    </main>
  )
}

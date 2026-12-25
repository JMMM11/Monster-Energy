'use client'
import Image from 'next/image'
import { useEffect, useRef, type ReactNode } from 'react'

/** A rider cut out of the sky flies across the headline: the title sits between the sky and the bike. */
export function Flight({ title, src, alt, caption, children }: { title: ReactNode; src: string; alt: string; caption: string; children?: ReactNode }) {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let off = () => {}, gone = false
    void import('@/lib/gsap').then(({ gsap }) => {
      if (gone) return
      const ctx = gsap.context(() => {
        // the jump keeps going while the page leaves: rider up and round, headline slower than the page
        gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
          .to('.fl-move', { yPercent: -26, xPercent: 7, rotation: -9 }, 0)
          .to('.fl-title', { yPercent: 16 }, 0)
      }, root)
      off = () => ctx.revert()
    })
    return () => { gone = true; off() }
  }, [])
  return (
    <header ref={root} className="flight">
      <div className="fl-title">{title}</div>
      <figure>
        <div className="fl-move"><Image src={src} alt={alt} width={1920} height={1280} sizes="(max-width: 860px) 150vw, 100vw" quality={75} preload fetchPriority="high" /></div>
        <figcaption>{caption}</figcaption>
      </figure>
      {children}
    </header>
  )
}

'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/** Smooth wheel for mice (Lenis on GSAP's clock) and one-time entrances for [data-in]. Renders nothing. */
export function Motion() {
  const path = usePathname()

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.setAttribute('data-seen', ''); io.unobserve(e.target) }
    }), { rootMargin: '0px 0px -12% 0px' })
    document.querySelectorAll('[data-in]:not([data-seen])').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [path])

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    let off = () => {}, gone = false
    void Promise.all([import('lenis'), import('@/lib/gsap')]).then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
      if (gone) return
      const lenis = new Lenis({ autoRaf: false, anchors: true, autoToggle: true, allowNestedScroll: true, stopInertiaOnNavigate: true, lerp: 0.12 })
      const tick = (s: number) => lenis.raf(s * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
      off = () => { gsap.ticker.remove(tick); lenis.destroy() }
    })
    return () => { gone = true; off() }
  }, [])

  // While cards glide to a new place the browser hides them from the pointer: end the glide and hand the press over.
  useEffect(() => {
    const stop = new AbortController(), on = { capture: true, signal: stop.signal }
    let late = false
    addEventListener('pointerdown', () => { const v = document.activeViewTransition; late = !!v; v?.skipTransition() }, on)
    addEventListener('click', e => {
      const lost = late && e.detail > 0
      late = false
      const el = lost && document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('a, button, label')
      if (el && !el.contains(e.target as Node)) el.click()
    }, on)
    return () => stop.abort()
  }, [])
  return null
}

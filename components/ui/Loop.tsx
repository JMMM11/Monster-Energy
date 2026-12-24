'use client'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Icon } from '@/components/ui/atoms'
import { tx, type Lang } from '@/lib/i18n'
import './loop.css'

const QUIET = '(prefers-reduced-motion: reduce)'
const watch = (f: () => void) => { const m = matchMedia(QUIET); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }
const calm = () => matchMedia(QUIET).matches || !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData

/** Silent footage over the still it was cut from. It downloads and plays only while on screen, and waits for a tap under reduced motion or data saving. */
export function Loop({ lang, src }: { lang: Lang; src: string }) {
  const t = tx(lang), video = useRef<HTMLVideoElement>(null), still = useSyncExternalStore(watch, calm, () => true)
  const [want, setWant] = useState<boolean | null>(null), [seen, setSeen] = useState(false), run = want ?? !still
  useEffect(() => {
    const v = video.current!
    if (!run) { v.pause(); return }
    const io = new IntersectionObserver(([e]) => { if (e!.isIntersecting) v.play().catch(() => {}); else v.pause() })
    io.observe(v)
    return () => io.disconnect()
  }, [run])
  return (
    <>
      <video ref={video} className="loop" data-on={seen || undefined} src={src} muted loop playsInline preload="none" disablePictureInPicture aria-hidden="true" onPlaying={() => setSeen(true)} />
      <button type="button" className="loop-do" aria-label={run ? t('Parar el vídeo', 'Stop the video') : t('Reproducir el vídeo', 'Play the video')} onClick={() => setWant(!run)}><Icon i={run ? 'pause' : 'play'} /></button>
    </>
  )
}

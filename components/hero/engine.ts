/* Slide switch, entrance clips and inputs of the opening slider. Plain DOM: React renders the markup once and
   everything that changes per frame is written here. Distances are design pixels of a 1440 x 900 frame. */

const K = 2302, P = 2.4, OLD_COPY = 1.13 // outgoing: x = K * t^P
const A = 214, T0 = 0.533, TAU = 0.197, CAP = 900, IN_ART = 0.47 // incoming: exponential settle
const F0 = 0.18, F1 = 0.82, END = 1.7 // dissolve window and total length, in seconds
const V0 = 750, KS = 0.07, STREAK = 220 // smear: length from speed
const AUTOPLAY = 4500, STEP_GAP = 1100

const smooth = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c) }

export type HeroApi = { go(i: number): void; step(d: 1 | -1, wrap?: boolean): void; setPlaying(on: boolean): void; poke(): void; destroy(): void }

/** Decides when a stream of wheel deltas means "one more slide". Pure, so it can be tested without a browser. */
export function wheelGate() {
  let last = 0, dir = 0, armed = true, run: number[] = []
  return (delta: number, now: number, sinceStep: number) => {
    const a = Math.abs(delta), d = Math.sign(delta)
    const fresh = now - last > (sinceStep < STEP_GAP ? 400 : 180) || d !== dir
    if (fresh) { run = []; armed = true }
    const prev = run.at(-1) ?? 0, recent = run.slice(-4), avg = recent.length ? recent.reduce((x, y) => x + y, 0) / recent.length : 0
    if (prev && a < prev * 0.97) armed = true // the tail of an inertia scroll: the next push counts
    const impulse = armed && (!run.length || (a > avg * 1.35 + 2 && a > prev * 1.1))
    const sustained = run.length >= 2 && a >= avg * 0.98 && a >= 8 && sinceStep >= STEP_GAP
    if (impulse) armed = false
    run = [...run, a].slice(-8); last = now; dir = d
    return { step: impulse || sustained, fresh }
  }
}

type Layer = { main: HTMLElement; ghosts: HTMLElement[]; text: boolean; rest: boolean }

export function mountHero(root: HTMLElement): HeroApi {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
  const slides = [...root.querySelectorAll<HTMLElement>('.slide')].map(el => ({
    el,
    art: el.querySelector<HTMLElement>('.art')!, mv: el.querySelector<HTMLElement>('.mv')!, copy: el.querySelector<HTMLElement>('.copy')!,
    img: el.querySelector<HTMLImageElement>('.plate')!, vid: el.querySelector<HTMLElement>('.vid'), video: el.querySelector('video'),
    ink: el.style.getPropertyValue('--navInk'),
  }))
  type Slide = (typeof slides)[number]
  const dots = [...root.querySelectorAll<HTMLElement>('[role="tab"]')]
  const listen = new AbortController(), on = { signal: listen.signal }

  let cur = 0, unit = 1, playing = true, seen = true, dead = false
  let timer = 0, raf = 0, lastStep = -1e9, queued: { d: 1 | -1; at: number } | null = null, queueTimer = 0
  let next: { i: number; d: 1 | -1 } | null = null
  let sw: null | { t0: number; d: 1 | -1; from: Slide; to: Slide; carry: number; ix: number; flipped: boolean; gone: boolean; layers: Layer[] } = null

  const measure = () => {
    unit = slides[0]!.art.offsetWidth / 1440
    root.style.setProperty('--copyH', Math.max(240, ...slides.map(s => s.copy.offsetHeight)) + 'px')
  }

  function setUi(i: number) {
    dots.forEach((b, n) => { b.setAttribute('aria-selected', String(n === i)); b.tabIndex = n === i ? 0 : -1 })
    const ink = slides[i]!.ink
    root.style.setProperty('--navInk', ink)
    document.documentElement.style.setProperty('--nav-ink', ink)
  }

  /* entrance clips */
  function playClip(s: Slide) {
    const { vid, video: v } = s
    if (!vid || !v || reduced.matches || saveData) return
    vid.classList.add('on'); v.classList.remove('on')
    v.currentTime = 0; v.defaultPlaybackRate = v.playbackRate = 1.5
    const show = () => { if (vid.classList.contains('on')) v.classList.add('on') }
    if ('requestVideoFrameCallback' in v) v.requestVideoFrameCallback(show); else (v as HTMLVideoElement).addEventListener('playing', show, { once: true })
    v.play().catch(e => { if ((e as DOMException).name !== 'AbortError') stopClip(s) }) // refused or missing: the finished plate stays
  }
  function stopClip(s: Slide) { s.video?.pause(); s.vid?.classList.remove('on'); s.video?.classList.remove('on') }

  /* motion smear: copies spread along the streak; opacities make an exact average of the pictures */
  function ghostsOf(s: Slide, small: boolean) {
    const plates = Array.from({ length: small ? 2 : 3 }, () => {
      const g = s.mv.cloneNode(false) as HTMLElement
      for (const c of s.mv.children) if (!c.classList.contains('vid')) g.append(c.cloneNode(true))
      if (s.vid?.classList.contains('on')) {
        const shot = document.createElement('canvas'), src = s.video?.classList.contains('on') ? s.video : s.vid.querySelector('img')
        shot.width = 960; shot.height = 540
        try {
          if (src instanceof HTMLImageElement) { if (src.naturalWidth) shot.getContext('2d')!.drawImage(src, 0, 0, src.naturalWidth, src.naturalWidth * 9 / 16, 0, 0, 960, 540) }
          else if (src) shot.getContext('2d')!.drawImage(src, 0, 0, 960, 540)
          const box = document.createElement('div'); box.className = 'vid on'; box.append(shot)
          g.insertBefore(box, g.querySelector('.seam'))
        } catch { /* frame not ready: the plate below is enough */ }
      }
      g.querySelectorAll('img').forEach(i => { i.alt = '' })
      return g
    })
    const texts = Array.from({ length: small ? 5 : 9 }, () => {
      const g = s.copy.cloneNode(true) as HTMLElement
      g.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'))
      return g
    })
    for (const g of [...plates, ...texts]) { g.classList.add('ghost'); g.inert = true; g.setAttribute('aria-hidden', 'true'); g.style.opacity = '.001' }
    s.art.append(...plates); s.el.append(...texts)
    return [{ main: s.mv, ghosts: plates, text: false, rest: false }, { main: s.copy, ghosts: texts, text: true, rest: false }] satisfies Layer[]
  }
  function put(l: Layer, x: number, v: number) {
    const L = Math.min(STREAK, Math.max(0, v - V0) * KS), streak = L >= 1.5, n = l.ghosts.length
    l.main.style.transform = `translate3d(${(x - (streak ? L / 2 : 0)) * unit}px,0,0)`
    if (!streak && l.rest) return
    const w = 1 - 0.75 * Math.min(1, L / 20)
    l.main.style.opacity = streak && l.text ? String(w) : ''
    l.ghosts.forEach((g, j) => {
      g.style.transform = `translate3d(${(x + (streak ? ((j + 1) / n - 0.5) * L : 0)) * unit}px,0,0)`
      g.style.opacity = String(streak ? (l.text ? w : 1 / (j + 2)) : 0.001)
    })
    l.rest = !streak
  }

  function finish() {
    if (!sw) return
    const { from, to, layers } = sw
    cancelAnimationFrame(raf)
    for (const l of layers) { l.ghosts.forEach(g => g.remove()); l.main.style.transform = l.main.style.opacity = '' }
    from.el.classList.remove('is-on')
    for (const s of [from, to]) for (const k of ['z-index', 'opacity', 'visibility']) s.el.style.removeProperty(k)
    if (!sw.flipped) setUi(cur)
    stopClip(from); sw = null
  }

  function frame(now: number) {
    if (!sw) return
    const s = sw, t = Math.max(0, (now - s.t0) / 1000), f = smooth((t - F0) / (F1 - F0)), [oa, ot, ia, it] = s.layers as [Layer, Layer, Layer, Layer]
    s.to.el.style.opacity = String(Math.max(f, 0.001))
    if (f >= 0.5 && !s.flipped) { s.flipped = true; setUi(cur) }
    if (f < 1) {
      const x = K * t ** P, v = K * P * t ** (P - 1)
      put(oa, -s.d * x + s.carry * IN_ART, v); put(ot, -s.d * x * OLD_COPY + s.carry, v * OLD_COPY)
    } else if (!s.gone) { s.gone = true; s.from.el.style.visibility = 'hidden' }
    const raw = A * Math.exp(-(t - T0) / TAU), ix = Math.min(CAP, raw), vi = raw >= CAP ? 0 : ix / TAU
    s.ix = s.d * ix
    put(ia, s.ix * IN_ART, vi * IN_ART); put(it, s.ix, vi)
    if (next && f >= 0.6) { const n = next; next = null; start(n.i, n.d); return }
    if (t >= END) { finish(); return }
    raf = requestAnimationFrame(frame)
  }

  let soon = false
  function start(i: number, d: 1 | -1) {
    if (i === cur || dead) return
    if (reduced.matches) {
      slides[cur]!.el.classList.remove('is-on'); slides[cur]!.el.inert = true
      cur = i; slides[i]!.el.classList.add('is-on'); slides[i]!.el.inert = false; setUi(i)
      return
    }
    // Before the dissolve is past its middle the old slide still shows: remember the last request and serve it then.
    if (soon || (sw && smooth(((performance.now() - sw.t0) / 1000 - F0) / (F1 - F0)) < 0.6)) { next = { i, d }; return }
    // Making the copies takes longer than a press may wait for an answer: paint the pressed button, then make them.
    soon = true
    requestAnimationFrame(() => setTimeout(() => { soon = false; if (!dead) launch(i, d) }))
  }
  function launch(i: number, d: 1 | -1) {
    const carry = sw?.ix ?? 0
    finish()
    const from = slides[cur]!, to = slides[i]!, small = root.clientWidth <= 820
    cur = i
    slides.forEach(s => { s.el.inert = s !== to; if (s !== from && s !== to) s.el.classList.remove('is-on') })
    from.el.style.zIndex = '1'; to.el.style.zIndex = '2'; to.el.style.opacity = '.001'
    to.el.classList.add('is-on')
    playClip(to)
    const layers = [...ghostsOf(from, small), ...ghostsOf(to, small)]
    sw = { t0: performance.now(), d, from, to, carry, ix: 0, flipped: false, gone: false, layers }
    raf = requestAnimationFrame(frame)
  }

  /* autoplay */
  const busy = () => document.querySelector('dialog[open], .mega') !== null
  const idle = () => playing && seen && !document.hidden && !reduced.matches && !busy() && !root.querySelector('.copy :focus-visible')
  function poke() {
    clearTimeout(timer)
    timer = window.setTimeout(() => { if (idle()) start((cur + 1) % slides.length, 1); poke() }, AUTOPLAY)
  }
  const go = (i: number) => { const now = next?.i ?? cur; if (i !== now) start(i, i < now ? -1 : 1); poke() }
  const arrows = (d: 1 | -1, wrap = true) => {
    const at = next?.i ?? cur, i = at + d
    if (!wrap && (i < 0 || i >= slides.length)) return
    start((i + slides.length) % slides.length, d); poke()
  }
  /** wheel, keys and swipes: one slide at a time, never past the ends, one request kept while the last is running */
  function step(d: 1 | -1, now = performance.now()) {
    const i = cur + d
    if (i < 0 || i >= slides.length) return
    const wait = lastStep + STEP_GAP - now
    if (wait > 0) {
      queued = { d, at: now }; clearTimeout(queueTimer)
      queueTimer = window.setTimeout(() => { const q = queued; queued = null; if (q && performance.now() - q.at < 1600) step(q.d) }, wait)
      return
    }
    lastStep = now; start(i, d); poke()
  }

  /* wheel: the slider owns it at the top of the page while there is a slide left in that direction */
  const gate = wheelGate()
  let free = false // the current push belongs to the page
  addEventListener('scroll', () => { if (scrollY > 4) free = true }, { passive: true, ...on })
  addEventListener('wheel', e => {
    if (e.ctrlKey || scrollY > 4 || busy()) return
    let delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    delta *= e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1
    if (Math.abs(delta) < 1) return
    const now = performance.now(), since = now - lastStep, d = delta > 0 ? 1 : -1, left = cur + d >= 0 && cur + d < slides.length
    const r = gate(delta, now, since)
    if (r.fresh) free = false
    if (!left && d > 0 && since >= STEP_GAP && (r.fresh || r.step)) free = true // past the last slide a new push scrolls the page
    if (free || (!left && d < 0)) return
    e.preventDefault(); e.stopImmediatePropagation()
    if (left && r.step) step(d, now)
  }, { passive: false, capture: true, ...on })

  /* sideways swipes; vertical ones belong to the page (touch-action: pan-y) */
  let x0 = 0, y0 = 0
  root.addEventListener('touchstart', e => { x0 = e.touches[0]!.clientX; y0 = e.touches[0]!.clientY }, { passive: true, ...on })
  root.addEventListener('touchend', e => {
    const dx = e.changedTouches[0]!.clientX - x0, dy = e.changedTouches[0]!.clientY - y0
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
  }, { passive: true, ...on })

  addEventListener('keydown', e => {
    const at = document.activeElement, tab = dots.includes(at as HTMLElement)
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || scrollY > 4 || !(at === document.body || root.contains(at)) || busy()) return
    const d = ['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && at === document.body) ? 1 : ['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key) ? -1 : 0
    if (!d || cur + d < 0 || cur + d >= slides.length) return
    e.preventDefault(); step(d)
    if (tab) dots[cur]?.focus()
  }, on)

  document.addEventListener('visibilitychange', () => {
    const v = slides[cur]!.video
    if (document.hidden) v?.pause()
    else if (v?.classList.contains('on') && !v.ended) void v.play().catch(() => {})
    poke()
  }, on)
  const io = new IntersectionObserver(([e]) => {
    seen = e!.intersectionRatio > 0.35
    document.documentElement.toggleAttribute('data-hero-off', !e!.isIntersecting)
  }, { threshold: [0, 0.35] })
  io.observe(root)
  // the observer reports right after the first layout and again if a font changes the height of a text, so nothing here forces one
  const ro = new ResizeObserver(measure)
  for (const el of [root, ...slides.map(s => s.copy)]) ro.observe(el)

  /* first load: every plate decoded, then the first clip, then the other decoders one by one so no switch waits for them */
  async function warm(s: Slide) {
    const v = s.video
    if (!v || s === slides[cur]) return
    try { await v.play(); await new Promise(r => setTimeout(r, 120)); if (s !== slides[cur]) { v.pause(); v.currentTime = 0 } } catch { /* it will load when its turn comes */ }
  }
  setUi(0)
  slides.forEach((s, i) => { s.el.inert = i > 0; s.video?.addEventListener('error', () => stopClip(s), { capture: true, ...on }) })
  void Promise.all(slides.map(s => s.img.decode().catch(() => {}))).then(() => {
    if (dead) return
    const s = slides[0]!
    if (cur === 0) {
      s.video?.addEventListener('playing', async () => { for (const o of slides) if (!dead) await warm(o) }, { once: true, ...on })
      playClip(s)
    }
    s.vid?.classList.remove('boot')
    poke()
  })

  return {
    go, step: arrows, poke,
    setPlaying(on) { playing = on; poke() },
    destroy() {
      dead = true; finish(); clearTimeout(timer); clearTimeout(queueTimer); listen.abort(); io.disconnect(); ro.disconnect()
      slides.forEach(stopClip)
      document.documentElement.style.removeProperty('--nav-ink'); document.documentElement.removeAttribute('data-hero-off')
    },
  }
}

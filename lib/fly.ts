import { add } from './cart'

/** Can seen from the front, as a share of its box: neck, shoulders, straight wall and base. */
const CAN = 'polygon(11% 0,89% 0,91% 1.2%,90% 2.6%,97% 6.6%,100% 9%,100% 92.5%,97.5% 95.8%,90% 99%,84% 100%,16% 100%,10% 99%,2.5% 95.8%,0 92.5%,0 9%,3% 6.6%,10% 2.6%,9% 1.2%)'

/** Sends a copy of a can in an arc into the cart pill. `sheet` is a picture and the box of the can inside it, in picture pixels. */
export function flyToCart(from: DOMRect, sheet: { src: string; width: number; x: number; y: number; w: number; cut?: boolean }): Promise<void> {
  const pill = document.querySelector('[data-cart]')
  if (!pill || matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve()
  const to = pill.getBoundingClientRect(), k = from.width / sheet.w
  const box = document.createElement('div'), can = document.createElement('i')
  box.className = 'fly'
  box.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px`
  can.style.cssText = `background:url("${sheet.src}") ${-sheet.x * k}px ${-sheet.y * k}px / ${sheet.width * k}px auto no-repeat;${sheet.cut ? '' : `clip-path:${CAN}`}`
  box.append(can); document.body.append(box)

  const sx = from.left + from.width / 2, sy = from.top + from.height / 2
  const ex = to.left + to.width / 2, ey = to.top + to.height * 0.55
  const cx = sx + 0.8 * (ex - sx), cy = Math.max(6, ey - 80)
  const end = (0.95 * to.height) / from.height, side = Math.sign(ex - sx) || 1
  // The curve is sampled once into keyframes so the flight runs on the compositor.
  const frames = Array.from({ length: 43 }, (_, i) => {
    const p = i / 42, t = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2, q = 1 - t
    const x = q * q * sx + 2 * q * t * cx + t * t * ex - sx, y = q * q * sy + 2 * q * t * cy + t * t * ey - sy
    const lift = 1 + 0.06 * (p < 0.14 ? Math.sin((p / 0.14) * (Math.PI / 2)) : 1)
    const s = lift * (1 + (end - 1) * t ** 0.6)
    return { offset: p, transform: `translate(${x}px,${y}px) rotate(${14 * side * Math.sin(Math.PI * t)}deg) scale(${s})`, opacity: p > 0.9 ? (1 - p) * 10 : 1 }
  })
  return box.animate(frames, { duration: 1050 }).finished.then(() => {}, () => {}).finally(() => box.remove())
}

/** Sends the can photo in `box` to the cart and adds one. Its own size is used, not its box: some cans stand tilted. */
export async function buy(slug: string, box: Element | null) {
  const img = box?.querySelector<HTMLImageElement>('.stand img, .pk-can.now img')
  if (img) {
    const r = img.getBoundingClientRect(), w = img.offsetWidth, h = img.offsetHeight
    await flyToCart(new DOMRect(r.x + (r.width - w) / 2, r.y + (r.height - h) / 2, w, h), { src: img.currentSrc, width: 520, x: 0, y: 0, w: 520, cut: true })
  }
  add(slug)
}

/* Archivo, weight 900: advance of each capital in thousandths of an em at widths 62, 100 and 125, read from the font file.
   Knowing them lets a headline fill its container exactly with plain CSS (font-size = container / width in em). */
const ADV: Record<string, [number, number, number]> = Object.fromEntries(
  'A530|778|954 B498|778|930 C513|778|939 D509|778|933 E462|722|860 F402|667|807 G543|833|1012 H513|833|1009 I263|369|395 J453|667|764 K510|833|988 L432|667|786 M705|972|1178 N518|833|1007 O554|833|1008 P485|722|865 Q554|833|1008 R509|778|943 S469|722|882 T475|722|877 U503|833|989 V490|778|938 W729|1000|1230 X500|778|961 Y481|778|966 Z475|722|877 Á530|778|954 É462|722|860 Í263|369|395 Ó554|833|1008 Ú503|833|989 Ñ518|833|1007 Ü503|833|989 0444|667|811 1371|667|731 2427|667|809 3440|667|813 4435|667|819 5437|667|813 6445|667|815 7396|667|755 8432|667|828 9445|667|815 &566|889|1065 .222|333|381 ,222|333|381 -240|333|416 +528|660|750 ’204|278|324 /278|306|309 :222|333|371'
    .split(' ').map(s => [s[0], s.slice(1).split('|').map(Number)]),
)
ADV[' '] = [190, 260, 370] // the space itself plus the .08em the .sp class adds

const TRACK = -0.012 // letter-spacing of .rush, in em
export const advance = (ch: string, wdth: number) => {
  const [a, b, c] = ADV[ch] ?? ADV.O!
  return (wdth <= 100 ? a + ((b - a) * (wdth - 62)) / 38 : b + ((c - b) * (wdth - 100)) / 25) / 1000
}

/** Letter widths that open up along the word, like a rev counter: slow at first, then all at once. */
export function rush(text: string, from = 62, to = 125, curve = 1.7) {
  const chars = [...text.toUpperCase()], n = Math.max(1, chars.length - 1)
  const letters = chars.map((ch, i) => ({ ch, wdth: Math.round((from + (to - from) * (i / n) ** curve) * 10) / 10 }))
  return { letters, em: letters.reduce((s, l) => s + advance(l.ch, l.wdth) + TRACK, 0) }
}

/** Same word at a chosen length: short names open up, long ones close, so every product title gets the same height. */
export function fitted(text: string, em: number) {
  let lo = 0, hi = 1, best = rush(text, 125, 125)
  for (let i = 0; i < 12; i++) {
    const s = (lo + hi) / 2
    best = rush(text, 62 + 63 * Math.max(0, 2 * s - 1), 62 + 63 * Math.min(1, 2 * s))
    if (best.em < em) lo = s; else hi = s
  }
  return best
}

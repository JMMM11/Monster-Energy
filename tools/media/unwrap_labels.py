"""Turns licensed photographs of real cans into flat front labels (180 degrees) for the 3D can.
Nothing is drawn or invented: every pixel comes from the photo, the unseen back half is never produced.
Usage: python unwrap_labels.py <photo_dir> <out_dir> [slug ...]"""
import sys, os, numpy as np, cv2
R, ZT, ZB = 33.1, 163.0, 9.5                       # can radius, label top and bottom in mm (500 ml can)
PROF = np.array([(31.8, 9.5), (32.7, 11.6), (R, 15), (R, 139), (32.95, 143), (32.2, 147), (30.6, 152), (28.7, 157), (27.2, 160.6), (26.1, 163)])
ROW = 'Monster_Energy_drinks_09.jpg'
def row(k, top, mid, bot, yt, yb):     # one can of Oto Zapletal's photo: edges at three heights, label limits at the centre
    return dict(photo=ROW, zx=[132, 86, 40], xl=[top[0], mid[0], bot[0]], xr=[top[1], mid[1], bot[1]], yt=yt, yb=yb, sag=(15, 18), eps=.015, ppmm=8)
CANS = {
 'original-green': dict(photo='Monster_Basic.jpg', zx=[135, 80, 25], xl=[940, 914, 899], xr=[3139, 3062, 2985], yt=728, yb=6704, sag=(-258, 338), eps=.10, ppmm=13),
 'ultra-white': dict(photo='Monster_Zero_Sucre.jpg', zx=[135, 80, 25], xl=[418, 402, 391], xr=[1399, 1384, 1365], yt=832, yb=3531, sag=(-109, 115), eps=.0986, ppmm=13),
 'mango-loco': dict(photo='Monster_Mango_Loco.jpg', zx=[135, 80, 25], xl=[549, 566, 583], xr=[1670, 1584, 1498], yt=609, yb=3333, sag=(-5, 189), eps=.082, ppmm=13),
 'ultra-strawberry-dreams': dict(photo='Monster_Energy_Ultra_Strawberry_Dreams.jpg', zx=[135, 80, 25], xl=[62, 99, 135], xr=[844, 828, 812], yt=186, yb=2135, sag=(28, 91), eps=.037, ppmm=11),
 'pacific-punch': row(1, (311, 609), (307, 605), (303, 602), 1048, 1762),
 'khaotic': row(2, (611, 901), (607, 898), (604, 898), 1050, 1757),
 'monarch': row(3, (903, 1193), (900, 1191), (900, 1189), 1053, 1763),
 'pipeline-punch': row(4, (1195, 1478), (1193, 1477), (1191, 1475), 1055, 1766),
 'ultra-watermelon': row(5, (1481, 1770), (1480, 1769), (1478, 1767), 1064, 1773),
 'lewis-hamilton': row(6, (1772, 2051), (1771, 2051), (1769, 2048), 1058, 1769),
 'ultra-paradise': row(7, (2054, 2344), (2053, 2344), (2051, 2343), 1067, 1777),
 'ultra-fiesta-mango': row(8, (2346, 2633), (2346, 2628), (2345, 2627), 1068, 1775),
 'lewis-hamilton-zero': row(10, (2922, 3206), (2921, 3205), (2921, 3205), 1069, 1770),
 'nitro-super-dry': row(11, (3214, 3498), (3212, 3498), (3212, 3501), 1071, 1776),
}
def snap(img, p, reach):                               # refines the hand-measured edges on the photo itself (strongest colour change)
    g = cv2.GaussianBlur(cv2.cvtColor(img, cv2.COLOR_BGR2LAB).astype('f'), (0, 0), 3); z = np.linspace(30, 130, 60)
    y = p['yb'] + (p['yt'] - p['yb']) * (z - ZB) / (ZT - ZB) - np.interp(z, [ZB, ZT], p['sag'][::-1])   # silhouette rows
    for key, sgn in (('xl', 1), ('xr', -1)):
        x0 = np.polyval(np.polyfit(p['zx'], p[key], 1), z); best = []
        for yy, xx in zip(y, x0):
            a = int(xx) - reach; line = g[int(yy), a:a + 2 * reach]; d = np.abs(line[6:] - line[:-6]).sum(1); best.append(a + 3 + int(d.argmax()))
        best = np.array(best, float); keep = np.ones(len(z), bool)
        for _ in range(6): f = np.polyfit(z[keep], best[keep], 1); e = np.abs(np.polyval(f, z) - best); keep = e <= max(2.5, 1.6 * np.median(e[keep]))
        p[key] = list(np.polyval(f, p['zx']) + sgn * 2)
    return p
SHELF = 'Collectionofmonsterenergyinkherson.jpg'
def shelf(xl, xr, yt, yb, sag=(5, 9)):             # one can of the Kherson collection photo (smaller, so it is cleaned of sensor noise)
    return dict(photo=SHELF, zx=[135, 80, 25], xl=xl, xr=xr, yt=yt, yb=yb, sag=sag, eps=.02, ppmm=6, noisy=True)
CANS.update({
 'ultra-red': shelf([504, 504, 504], [685, 684, 683], 1160, 1600), 'ultra-gold': shelf([2036, 2035, 2035], [2231, 2230, 2229], 1074, 1568),
 'java-mean-bean': shelf([2459, 2457, 2459], [2663, 2662, 2660], 1584, 2064), 'reserve-white-pineapple': shelf([3121, 3120, 3121], [3347, 3347, 3346], 1589, 2071),
 'rehab-tea-lemonade': shelf([301, 302, 302], [491, 490, 489], 1607, 2069)})
def unwrap(img, p):
    pp = p['ppmm']; W = int(np.pi * R * pp); H = int((ZT - ZB) * pp)
    th = np.radians(np.linspace(-86.5, 86.5, W))[None, :]; z = np.linspace(ZT, ZB, H)[:, None]
    r = np.interp(z, PROF[:, 1], PROF[:, 0]) / R; e = p['eps']
    fit = lambda v: np.polyval(np.polyfit(p['zx'], v, 1), z)                     # edges vary linearly with height
    xl, xr = fit(p['xl']), fit(p['xr']); cx, rx = (xl + xr) / 2, (xr - xl) / 2
    w = 1 / (1 - e * r * np.cos(th)); x = cx + rx * r * np.sin(th) * w * np.sqrt(1 - e * e)
    k = (z - ZB) / (ZT - ZB); sag = p['sag'][1] + (p['sag'][0] - p['sag'][1]) * k
    c = lambda rr: rr * (1 - e) / (1 - e * rr)                                    # centre-line drop of a ring of relative radius rr
    at, ab = p['yt'] - p['sag'][0] * c(PROF[-1, 0] / R), p['yb'] - p['sag'][1] * c(PROF[0, 0] / R)
    y = ab + (at - ab) * k + sag * r * np.cos(th) * (1 - e) * w
    s = cv2.remap(img, x.astype('f'), y.astype('f'), cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE)
    return s
def clean(t, slug):
    h, w = t.shape[:2]; th = np.abs(np.linspace(-86.5, 86.5, w)); t = t.astype('f')
    if slug == 'original-green':                                                   # black lacquer: sink the street reflections, keep print
        t = np.clip((t - 62) / (232 - 62), 0, 1) ** .92 * 255
        zz = np.linspace(0, 1, h)[:, None]; lim = np.where(zz < .085, 57, np.where((zz > .72) & (zz < .825), 80, np.where(zz > .9, 48, 71)))
        t *= np.clip((lim - th[None, :]) / 5, 0, 1)[..., None]
        green = cv2.morphologyEx(((t[..., 1] - t[..., 0] > 38) & (t[..., 1] > 60)).astype('u1'), cv2.MORPH_CLOSE, np.ones((9, 9), 'u1')) > 0
        keep = green | (zz < .085) | ((zz > .72) & (zz < .825)) | (zz > .93); k = cv2.GaussianBlur(keep.astype('f'), (0, 0), 1.6)[..., None]
        g = t.mean(2, keepdims=True); t = np.where((zz < .085)[..., None], g * .95 + t * .05, t)   # neutral ring at the shoulder
        return np.clip(t * k + 5 * (1 - k), 0, 255).astype('u1')
    lo, hi = {'ultra-white': (80, 76), 'mango-loco': (82, 72)}.get(slug, (64, 64) if CANS[slug]['photo'] == SHELF else (78, 78))   # extend the last clean column to the edge
    a, b = int(np.argmax(np.linspace(-86.5, 86.5, w) > -lo)), int(np.argmax(np.linspace(-86.5, 86.5, w) > hi))
    t[:, :a], t[:, b:] = t[:, a:a + 1], t[:, b - 1:b]
    n = int(h * .012); t[:n] = t[n]; t[-n:] = t[-n - 1]
    return np.clip(t, 0, 255).astype('u1')
if __name__ == '__main__':
    src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True); cache = {}
    for slug in sys.argv[3:] or CANS:
        p = CANS[slug]; f = os.path.join(src, p['photo'])
        if not os.path.exists(f): print('missing photo', p['photo'], 'for', slug); continue
        if f not in cache: cache[f] = cv2.imread(f)                               # applies the EXIF rotation
        p = snap(cache[f], p, 34) if p['ppmm'] > 10 else p; print([round(v) for v in p['xl'] + p['xr']])
        t = unwrap(cache[f], p)
        if p.get('noisy'): t = cv2.fastNlMeansDenoisingColored(t, None, 5, 7, 5, 15); t = cv2.addWeighted(t, 1.35, cv2.GaussianBlur(t, (0, 0), 2.2), -.35, 0)
        t = clean(t, slug); cv2.imwrite(os.path.join(out, slug + '.png'), t); print(slug, t.shape[1::-1])

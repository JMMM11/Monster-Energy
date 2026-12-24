# python tools/media/textures.py  -> public/media/tex/{tear,brush,grain,paper}.webp
# Printed-matter textures drawn from noise once, so the page only ever loads small pictures.
import os
import cv2
import numpy as np

OUT = 'public/media/tex'
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(2002)


def noise1(n, step):
    """Smooth 1-D noise with one control point every `step` pixels."""
    k = rng.random(n // step + 3)
    x = np.arange(n) / step
    i = x.astype(int); f = x - i; f = f * f * (3 - 2 * f)
    return k[i] * (1 - f) + k[i + 1] * f


def wrap_blur(img, sx, sy=0):
    """Blur that keeps the tile seamless."""
    p = 80
    return cv2.GaussianBlur(np.pad(img, p, mode='wrap'), (0, 0), sx, sigmaY=sy or sx)[p:-p, p:-p]


def save(name, img, q=82):
    cv2.imwrite(f'{OUT}/{name}.webp', img, [cv2.IMWRITE_WEBP_QUALITY, q])
    print(name, img.shape, os.path.getsize(f'{OUT}/{name}.webp') // 1024, 'KB')


# torn edge: printed face of the sheet, then the white core that shows where it ripped
W, H = 2600, 120
def edge(rough):
    return sum(noise1(W, s) * a for s, a in rough)
face = 44 + edge(((420, 26), (120, 16), (34, 9), (9, 5), (3, 2.4)))
core = face - 7 - 13 * noise1(W, 60) - 9 * noise1(W, 12) - 4 * noise1(W, 3)
y = np.arange(H)[:, None]
a_face = np.clip(y - face[None], 0, 1); a_core = np.clip(y - core[None], 0, 1)
paper = np.array([214, 224, 223], float); white = np.array([240, 246, 246], float)
fibre = cv2.GaussianBlur(rng.normal(0, 1, (H, W)), (0, 0), 1.1); fibre /= fibre.std()
rgb = (white + fibre[..., None] * 7) * (1 - a_face[..., None]) + paper * a_face[..., None]
under = np.exp(-np.clip(y - face[None], 0, None) / 3.0) * a_face  # the face curls over the core
rgb = rgb * (1 - .22 * under[..., None])
save('tear', np.dstack([np.clip(rgb, 0, 255), a_core * 255]).astype(np.uint8), 86)

# dry brush: long streaks that run out of paint towards the right
W, H = 1700, 330
st = cv2.GaussianBlur(rng.random((H, W)), (0, 0), sigmaX=70, sigmaY=.9); st = (st - st.min()) / (st.max() - st.min())
gr = cv2.GaussianBlur(rng.random((H, W)), (0, 0), 1.0); gr = (gr - gr.min()) / (gr.max() - gr.min())
x = np.linspace(0, 1, W)[None]; v = np.linspace(-1, 1, H)[:, None]
wob = (noise1(W, 260) - .5) * .16
body = 1 - np.abs(v + wob[None]) ** 7
need = .16 + .62 * np.clip((x - .42) / .58, 0, 1) ** 1.5 + .5 * np.clip((.03 - x) / .03, 0, 1) + .42 * (1 - np.clip(body * 1.15, 0, 1))
a = np.clip((st * .78 + gr * .22 - need) * 9, 0, 1)
a = cv2.GaussianBlur(a, (0, 0), .6)
a = cv2.resize(a, (1000, 194), interpolation=cv2.INTER_AREA)
save('brush', np.dstack([np.zeros((194, 1000, 3)), np.round(a * 31) * 8.2]).astype(np.uint8), 70)

# film grain tile, neutral grey around 50% so it can sit on any colour
g = wrap_blur(rng.normal(0, 1, (140, 140)), .55); g /= g.std()
save('grain', np.dstack([np.where(g > 0, 255, 0)] * 3 + [np.round(np.clip(np.abs(g) * 60, 0, 255) / 36) * 36]).astype(np.uint8), 60)

# paper tile: fibres and a faint fold
n = 512
p = sum(wrap_blur(rng.normal(0, 1, (n, n)), sx, sy) * w * np.sqrt(sx * sy) for sx, sy, w in ((6, .8, 1), (.8, 5, 1), (24, 24, .5)))
p /= p.std()
save('paper', np.clip(np.array([214, 224, 223]) + p[..., None] * 2.6, 0, 255).astype(np.uint8), 80)

# condensation: spherical caps of water written as a normal map, seamless
n = 768
hgt = np.zeros((n, n)); yy, xx = np.mgrid[-26:27, -26:27]
for _ in range(900):
    r = min(24, 2.2 + rng.gamma(1.5, 2.6)); cx, cy = rng.integers(0, n, 2); k = 1 + rng.random() * .35
    cap = np.sqrt(np.clip(r * r - xx ** 2 - (yy / k) ** 2, 0, None)) * .62
    ix, iy = (cx + xx) % n, (cy + yy) % n
    if hgt[iy, ix][cap > 0].max(initial=0) == 0:
        hgt[iy, ix] = np.maximum(hgt[iy, ix], cap)
hgt = wrap_blur(hgt, .8)
gx = (np.roll(hgt, -1, 1) - np.roll(hgt, 1, 1)) / 2; gy = (np.roll(hgt, -1, 0) - np.roll(hgt, 1, 0)) / 2
N = np.dstack([np.ones_like(hgt), gy, -gx]); N /= np.linalg.norm(N, axis=2, keepdims=True)  # BGR order for OpenCV
save('drops', np.round((N * .5 + .5) * 255).astype(np.uint8), 88)

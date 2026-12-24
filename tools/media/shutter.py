# python tools/media/shutter.py  -> public/media/tex/{shutter,alu}.webp
# A roll-up shutter lit from the top left. It is saved as light and shade only (black or white with transparency),
# so whatever the page paints underneath takes the shape of the slats.
import os
import cv2
import numpy as np
from PIL import Image

OUT = 'public/media/tex'
rng = np.random.default_rng(1935)
W, S, N = 1440, 72, 9
H = S * N
y, x = np.mgrid[:H, :W].astype('f')


def soft(sx, sy, amp):
    """Tiling noise of one size."""
    p = int(max(sx, sy) * 3)
    n = cv2.GaussianBlur(np.pad(rng.normal(0, 1, (H, W)).astype('f'), p, mode='wrap'), (0, 0), sx, sigmaY=sy)[p:-p, p:-p]
    return n / n.std() * amp


v = (y % S) / S
bulge = 15 * np.sqrt(np.clip(1 - ((v - .47) / .5) ** 2, 0, 1))                     # rounded slat
lip = -9 * np.exp(-((v - .975) / .018) ** 2)                                       # groove where two slats hook together
h = bulge + lip + soft(150, 26, 1.1) + soft(34, 9, .35)
for _ in range(9):                                                                  # knocks from boots and bumpers
    cx, cy, r = rng.uniform(0, W), rng.uniform(0, H), rng.uniform(26, 78)
    dx = np.minimum(abs(x - cx), W - abs(x - cx)); dy = np.minimum(abs(y - cy), H - abs(y - cy))
    h -= rng.uniform(3, 8) * np.exp(-(dx ** 2 / (2 * (r * 1.7) ** 2) + dy ** 2 / (2 * r ** 2 * .3)))
gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / 2; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) / 2
n = np.dstack([-gx, -gy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
L = np.array([-.32, -.62, .72]); L /= np.linalg.norm(L); Hv = L + np.array([0, 0, 1]); Hv /= np.linalg.norm(Hv)
d = np.clip(n @ L, 0, 1) / L[2]                                                    # 1 = a flat sheet
spec = np.clip(n @ Hv, 0, 1) ** 60
s = .16 + .84 * d + .34 * spec
s *= 1 - .8 * np.exp(-((v - .985) / .02) ** 2) - .45 * np.exp(-((v - .02) / .05) ** 2)   # shade inside the groove
drip = np.clip(soft(5, 190, 1) - 1.25, 0, 2) * .16 + np.clip(soft(60, 60, 1), 0, 2) * .05
s *= 1 - drip
# paint rubs off along the crest each time the shutter rolls
crest = np.exp(-((v - .40) / .085) ** 2)
rub = np.clip((soft(16, 1.6, 1) * .7 + soft(3, 1.1, 1) * .5 + crest * 1.05 - 2.05) * 2.2, 0, 1) * .72
a = np.where(s < 1, 1 - s, np.clip(s - 1, 0, 1) * .62); c = np.where(s < 1, 0, 255)
c = np.where(rub > .04, c * (1 - np.clip(rub * 2, 0, 1)), c); a = np.maximum(a, rub)
for _ in range(18):                                                                # scratches
    p = np.array([rng.uniform(0, W), rng.uniform(0, H)]); an = rng.normal(.35, .7); q = p + rng.uniform(14, 120) * np.array([np.cos(an), np.sin(an)])
    m = np.zeros((H, W), 'u1'); cv2.line(m, tuple(int(k) for k in p), tuple(int(k) for k in q), 255, 1, cv2.LINE_AA); m = m / 255 * rng.uniform(.06, .2)
    c = np.where(m > .03, 255, c); a = np.maximum(a, m)
a = cv2.GaussianBlur(a.astype('f'), (0, 0), .5)
img = np.dstack([c, c, c, np.round(np.clip(a, 0, .96) * 255)]).astype('u1')
Image.fromarray(img[..., [2, 1, 0, 3]], 'RGBA').save(f'{OUT}/shutter.webp', quality=45, alpha_quality=88, method=6); print('shutter', img.shape, os.path.getsize(f'{OUT}/shutter.webp') // 1024, 'KB')

# brushed aluminium: long horizontal hairlines on a light sheet
A = 208 + soft(170, .7, 7)[:512, :1024 if W >= 1024 else W] + soft(24, .6, 3.2)[:512, :1024]
A = cv2.resize(A, (1024, 512)); blend = np.linspace(0, 1, 128)[None]
A[:, :128] = A[:, :128] * blend + np.roll(A, 0, 1)[:, -128:][:, ::-1] * (1 - blend)                                    # hide the horizontal seam
alu = np.dstack([A * .985, A, A * .99]).clip(0, 255).astype('u1')
cv2.imwrite(f'{OUT}/alu.webp', alu, [cv2.IMWRITE_WEBP_QUALITY, 60]); print('alu', alu.shape, os.path.getsize(f'{OUT}/alu.webp') // 1024, 'KB')

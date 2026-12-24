"""Lifts the head off a black and white portrait shot against a white sky, printed in the brand green,
so the masthead of /noticias can pass behind it. The page lays it over the same photograph.
python tools/media/cutout_white.py public/media/photos/medina-portrait.jpg public/media/cutouts/medina.webp"""
import sys, numpy as np, cv2
src, out = sys.argv[1:3]
im = cv2.imread(src); h, w = im.shape[:2]; L = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY) / 255.
s = 960 / w; sm = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); H, W = sm.shape[:2]
m = np.full((H, W), cv2.GC_PR_BGD, 'u1')                                                                                   # hints for GrabCut: sky above and beside the head
m[:int(.235 * H)] = cv2.GC_BGD; m[:int(.7 * H), :int(.3 * W)] = cv2.GC_BGD; m[:int(.7 * H), int(.74 * W):] = cv2.GC_BGD
cv2.ellipse(m, (int(.52 * W), int(.52 * H)), (int(.11 * W), int(.17 * H)), 0, 0, 360, cv2.GC_FGD, -1); m[int(.8 * H):, int(.35 * W):int(.72 * W)] = cv2.GC_FGD
cv2.grabCut(sm, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK)
_, lab, st, _ = cv2.connectedComponentsWithStats(((m == 1) | (m == 3)).astype('u1')); fg = (lab == 1 + st[1:, 4].argmax()).astype('u1')
up = lambda a, blur=0: (lambda b: cv2.GaussianBlur(b, (0, 0), blur) if blur else b)(cv2.resize(a * 255, (w, h), interpolation=cv2.INTER_LINEAR)) / 255.
disc = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
bg = cv2.GaussianBlur(np.where(up(fg, 2) < .02, L, .965).astype('f'), (0, 0), 40)
hair = np.clip((bg - .03 - L) / .52, 0, 1) * up(cv2.dilate(fg, disc(31)))                                                  # dark hair on white: darkness is the matte
a = np.maximum(np.maximum(hair, up(fg, 2) * np.clip((bg - .02 - L) / .1, 0, 1)), up(cv2.erode(fg, disc(13)), 4))
a *= np.clip((.8 * h - np.arange(h)) / (.06 * h), 0, 1)[:, None]                                                           # only the head hides letters
rgba = np.dstack([L[..., None] * np.array([0, 214, 149], 'f'), a * 255]).round().clip(0, 255).astype('u1')
x0, x1, y0, y1 = (int(v * w) for v in (.35, .7, .25, .8))                                                                  # news.css places this window back over the photograph
cv2.imwrite(out, rgba[y0:y1, x0:x1], [cv2.IMWRITE_WEBP_QUALITY, 86]); print(out, x1 - x0, y1 - y0)

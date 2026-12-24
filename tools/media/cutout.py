"""Lifts a subject off a plain sky so a headline can pass behind it.
python tools/media/cutout.py public/media/photos/fmx.jpg public/media/cutouts/fmx.webp"""
import sys, numpy as np, cv2
src, out = sys.argv[1:3]
im = cv2.imread(src).astype('f') / 255; h, w = im.shape[:2]
Y, X = np.mgrid[:h, :w].astype('f'); X, Y = X / w - .5, Y / h - .5
hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); sky = (hsv[..., 0] > 195) & (hsv[..., 0] < 225) & (hsv[..., 1] > .35) & (hsv[..., 2] > .4)
sky = cv2.erode(sky.astype('u1'), np.ones((9, 9))) > 0
A = np.stack([np.ones_like(X), X, Y, X * Y, X * X, Y * Y], -1)                 # the sky is a smooth ramp: fit it, then measure how far each pixel is from it
C, *_ = np.linalg.lstsq(A[sky][::50], im[sky][::50], rcond=None); bg = (A @ C).astype('f')
d = np.linalg.norm(im - bg, axis=2); a = np.clip((d - .055) / .13, 0, 1)
core = cv2.morphologyEx((a > .5).astype('u1'), cv2.MORPH_CLOSE, np.ones((5, 5)))
n, lab, st, _ = cv2.connectedComponentsWithStats(core, 8); keep = np.isin(lab, [i for i in range(1, n) if st[i, 4] > 900])   # drop specks
a *= cv2.dilate(keep.astype('u1'), np.ones((7, 7)))
a = np.maximum(a, cv2.erode(cv2.morphologyEx(keep.astype('u1'), cv2.MORPH_CLOSE, np.ones((3, 3))), np.ones((3, 3))).astype('f') * (d > .03))
fg = np.clip((im - bg * (1 - a[..., None])) / np.maximum(a[..., None], .08), 0, 1)                                         # take the blue out of the soft edge
fg = np.where(a[..., None] > .97, im, fg)
cv2.imwrite(out, np.dstack([(fg * 255).round(), (a * 255).round()]).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 86])
print(out, w, h, 'covered', round(float(a.mean()) * 100, 1), '%')

"""Builds the hero media of one slide from the Blender layers: plate, before still and the 130-frame entrance clip.
python compose_clip.py <slide> <render_dir> <out_dir>   (needs ffmpeg on PATH)"""
import sys, os, subprocess, numpy as np, cv2
slide, src, out = sys.argv[1:4]; N = 130; W, H = 1920, 1080; K = 1920 / 2048
rd = lambda *p: cv2.imread(os.path.join(src, slide, *p), cv2.IMREAD_UNCHANGED)
def ripe(img, x0, k):                                                 # mango juice comes out of the renderer greenish: turn its yellow towards orange, only inside the glass and its reflection
    if slide != 'mango-loco': return img
    h, w = img.shape[:2]; hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV); hue = hsv[..., 0]; X = (np.arange(w) / k + x0)[None]; Y = (np.arange(h) / k)[:, None]
    box = np.clip((X - 1050) / 14, 0, 1) * np.clip((1290 - X) / 14, 0, 1) * np.clip((Y - 180) / 30, 0, 1) * np.clip((1010 - Y) / 60, 0, 1)
    hit = np.clip((hue - 36) / 6, 0, 1) * np.clip((82 - hue) / 8, 0, 1) * np.clip((hsv[..., 1] - .25) / .2, 0, 1)
    hsv[..., 0] = hue - (box * hit * np.clip(hue - 35, 0, 16)).astype('f'); hsv[..., 2] *= (1 + .06 * box * hit).astype('f'); return cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
base = ripe(rd('base.png')[..., :3].astype('f') / 255, 0, 1)
def layer(kind, f):                                                   # nearest existing frame, so still stretches need no render
    fs = sorted(int(x[:3]) for x in os.listdir(os.path.join(src, slide, kind)) if x.endswith('.png')); g = max([x for x in fs if x <= f] or [fs[0]]); return rd(kind, f'{g:03d}.png').astype('f') / 255
def paste_drop(img, f, k=1.0):                                        # mouth of the glass, feathered into the still
    d = ripe(layer('drop', f)[..., :3], 1030, K)
    if k != 1: d = cv2.resize(d, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC)
    h, w = d.shape[:2]; x = round(1030 * K * k); m = np.ones((h, w), 'f'); e = max(6, round(14 * k)); r = np.linspace(0, 1, e); m[:, :e] *= r; m[:, -e:] *= r[::-1]; m[-3 * e:] *= np.linspace(1, 0, 3 * e)[:, None]; m = m[..., None]
    img[:h, x:x + w] = img[:h, x:x + w] * (1 - m) + d * m; return img
PIECES = sorted(int(x[:3]) for x in os.listdir(os.path.join(src, slide, 'pieces')) if x.endswith('.png')); KEY = {}; FLOW = {}
def key(f):                                                           # rendered frame at clip size, premultiplied
    if f not in KEY:
        p = rd('pieces', f'{f:03d}.png').astype('f') / 255; p[..., :3] *= p[..., 3:]; KEY[f] = p if p.shape[1] == W else cv2.resize(p, (W, H), interpolation=cv2.INTER_CUBIC).clip(0, 1)
    return KEY[f]
ease = lambda f: 1 - (1 - min(1, max(0, (f - 10) / 96))) ** 4         # same curve the pieces follow in studio.py
def pieces(f):                                                        # frames that were not rendered are warped from both neighbours along the optical flow
    if f <= PIECES[0]: return key(PIECES[0]) * (f == PIECES[0])
    if f in PIECES or f > PIECES[-1]: return key(min(f, PIECES[-1]))
    a, b = max(x for x in PIECES if x < f), min(x for x in PIECES if x > f); A, B = key(a), key(b)
    if (a, b) not in FLOW:
        g = lambda p: ((p[..., :3].mean(2) * .7 + p[..., 3] * .3) * 255).clip(0, 255).astype('u1'); dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); FLOW[a, b] = dis.calc(g(A), g(B), None), dis.calc(g(B), g(A), None)
        for old in [x for x in KEY if x < a]: del KEY[old]
    t = (ease(f) - ease(a)) / (ease(b) - ease(a)); fw, bw = FLOW[a, b]; Y, X = np.mgrid[:H, :W].astype('f')
    at = lambda p, d, s: cv2.remap(p, X + d[..., 0] * s, Y + d[..., 1] * s, cv2.INTER_CUBIC)
    return (at(A, bw, t) * (1 - t) + at(B, fw, 1 - t) * t).clip(0, 1).astype('f')
def paste_pieces(img, f, k=1.0):
    p = pieces(f).copy(); p[..., :3] /= np.maximum(p[..., 3:], 1e-4)
    if k != 1: p = cv2.resize(p, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC)
    h, w = min(p.shape[0], img.shape[0]), min(p.shape[1], img.shape[1]); a = np.clip(p[:h, :w, 3:], 0, 1); img[:h, :w] = img[:h, :w] * (1 - a) + p[:h, :w, :3] * a; return img
rng = np.random.default_rng(7)
DRIPS = [dict(x=rng.uniform(815, 1012) if i % 2 else rng.uniform(1062, 1258), y0=rng.uniform(210, 430), f0=int(rng.uniform(30, 74)), v=rng.uniform(4.0, 8.5), r=rng.uniform(2.1, 3.5), ph=rng.uniform(0, 6)) for i in range(16)]
def drips(img, f):                                                    # running condensation: a small lens that slides down and leaves a wet track
    h, w = img.shape[:2]
    for d in DRIPS:
        t = f - d['f0']
        if t <= 0: continue
        y = (d['y0'] + d['v'] * t * (0.55 + .45 * np.sin(t * .13 + d['ph']) ** 2)) * K; x = (d['x'] + 1.6 * np.sin(t * .09 + d['ph'])) * K; r = d['r'] * K * 1.25
        if y > 668 * K: continue
        fade = min(1, t / 6) * min(1, (668 * K - y) / 26); R = int(r * 3); xi, yi = int(x), int(y)
        if yi - R < 0 or yi + R * 2 >= h or xi - R < 0 or xi + R >= w: continue
        Y, X = np.mgrid[-R:R + 1, -R:R + 1].astype('f'); dx, dy = (X - (x - xi)) / r, (Y - (y - yi)) / (r * 1.45); q = dx * dx + dy * dy; a = np.clip((1.05 - q) * 3, 0, 1)[..., None] * fade
        sx, sy = np.clip(xi - X * 1.1 + 0, 0, w - 1), np.clip(yi - Y * 1.1, 0, h - 1); lens = cv2.remap(img, sx.astype('f'), sy.astype('f'), cv2.INTER_LINEAR); shade = (.86 + .30 * np.clip(dy, -1, 1))[..., None]; spec = np.exp(-((dx + .35) ** 2 + (dy + .42) ** 2) * 14)[..., None] * .75
        s = np.s_[yi - R:yi + R + 1, xi - R:xi + R + 1]; img[s] = img[s] * (1 - a) + np.clip(lens * shade + spec, 0, 1) * a
    return img
os.makedirs(out, exist_ok=True); q = [cv2.IMWRITE_PNG_COMPRESSION, 6]
plate = paste_pieces(paste_drop(base.copy(), N, 1 / K), N, 1 / K); before = paste_drop(base.copy(), 0, 1 / K)
u8 = lambda a: (np.clip(a, 0, 1) * 255 + .5).astype('u1')
cv2.imwrite(os.path.join(out, 'plate.png'), u8(plate), q); cv2.imwrite(os.path.join(out, 'before.png'), u8(before), q)
small = cv2.resize(base, (1920, 1275), interpolation=cv2.INTER_AREA)[:H]
ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '25', '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '19', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-movflags', '+faststart', os.path.join(out, 'entrance.mp4')], stdin=subprocess.PIPE)
for f in range(N): ff.stdin.write(u8(drips(paste_pieces(paste_drop(small.copy(), f), f), f if f < N - 1 else 0)).tobytes())
ff.stdin.close(); ff.wait(); print(slide, 'ok', round(os.path.getsize(os.path.join(out, 'entrance.mp4')) / 1e6, 2), 'MB')

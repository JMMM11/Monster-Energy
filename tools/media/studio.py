"""Studio scenes for the hero slider. 1 Blender unit = 100 mm. Labels come from unwrap_labels.py (real photographs).
blender -b --factory-startup -P studio.py -- <slide> <base|plate|pieces|drop|cut|set> <out> [scale] [samples] [first] [last]
`set` is the scene behind the can on its product page: the can only leaves shadow and reflection, the site puts its cut-out on top."""
import bpy, math, random, sys, os, numpy as np
from mathutils import Vector, noise
S = .01; R = 33.1; UP = 11                                     # mm -> units, can radius, extra height of the 500 ml can
A = sys.argv[sys.argv.index('--') + 1:]; SLIDE, WHAT, OUT = A[:3]; SCALE = float(A[3]) if len(A) > 3 else 1; SPP = int(A[4]) if len(A) > 4 else 64
LAB = os.environ.get('LABELS', 'labels'); W, H = 2048, 1360
sc = None
# ---------------------------------------------------------------- helpers
def spline(pts, n=8):
    P = np.array(pts, float); P = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); out = []
    for i in range(1, len(P) - 2):
        for t in np.linspace(0, 1, n, endpoint=False):
            a, b, c, d = P[i - 1:i + 3]; out.append(.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t ** 3))
    return out + [P[-2]]
def link(o, m=None):
    bpy.context.collection.objects.link(o)
    if m: o.data.materials.append(m)
    return o
def mesh(name, vs, fs, m=None, smooth=True, uv=None):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in vs], [], fs)
    if uv is not None: me.uv_layers.new(name='UVMap').data.foreach_set('uv', np.array(uv, 'f').ravel())
    me.polygons.foreach_set('use_smooth', [smooth] * len(me.polygons)); me.update(); return link(bpy.data.objects.new(name, me), m)
def lathe(name, prof, m, seg=160, label=False, closed=False):
    vs, fs, uv = [], [], []; n = len(prof); rows = n if closed else n - 1
    for r, y in prof: vs += [(r * S * math.sin(2 * math.pi * s / seg), -r * S * math.cos(2 * math.pi * s / seg), y * S) for s in range(seg)]
    th = lambda s: ((s / seg * 360 + 180) % 360 - 180 + 90) / 180; v = lambda y: (y - 9.5) / 153.5
    for i in range(rows):
        j = (i + 1) % n
        for s in range(seg):
            t = (s + 1) % seg; fs.append((i * seg + s, i * seg + t, j * seg + t, j * seg + s))
            if label:
                a, b = th(s), th(s) + 2 / seg; uv += [(a, v(prof[i][1])), (b, v(prof[i][1])), (b, v(prof[j][1])), (a, v(prof[j][1]))]
    return mesh(name, vs, fs, m, uv=uv if label else None)
def node(nt, t, **kw):
    n = nt.nodes.new(t)
    for k, v in kw.items(): n.inputs[k.replace('_', ' ')].default_value = v
    return n
def mat(name, color=(1, 1, 1), bump=0, scale=900, tex=None, **kw):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value = (*color, 1)
    for k, v in kw.items(): b.inputs[k.replace('_', ' ')].default_value = v
    if tex:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.abspath(tex), check_existing=True); t.extension = 'EXTEND'; nt.links.new(t.outputs['Color'], b.inputs['Base Color'])
    if bump:
        t = node(nt, 'ShaderNodeTexNoise', Scale=scale, Detail=3); u = node(nt, 'ShaderNodeBump', Strength=bump, Distance=.002); c = nt.nodes.new('ShaderNodeTexCoord')
        nt.links.new(c.outputs['Object'], t.inputs['Vector']); nt.links.new(t.outputs[0], u.inputs['Height']); nt.links.new(u.outputs[0], b.inputs['Normal'])
    return m
def surface(m, folder, name, size, gain):                            # CC0 Poly Haven photo texture as relief and tone of the wall
    nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); c = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1 / size,) * 3; nt.links.new(c.outputs['Object'], mp.inputs['Vector'])
    def img(k, data):
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(os.environ.get('TEXTURES', folder), f'{name}_{k}.jpg'), check_existing=True); t.projection = 'BOX'; t.projection_blend = .3; nt.links.new(mp.outputs[0], t.inputs['Vector'])
        if data: t.image.colorspace_settings.name = 'Non-Color'
        return t
    d, r = img('diff', False), img('disp', True); x = nt.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; x.inputs[6].default_value = (*[g * gain for g in b.inputs['Base Color'].default_value[:3]], 1)
    nt.links.new(d.outputs[0], x.inputs[7]); nt.links.new(x.outputs[2], b.inputs['Base Color']); u = node(nt, 'ShaderNodeBump', Strength=.9, Distance=.06); nt.links.new(r.outputs[0], u.inputs['Height']); nt.links.new(u.outputs[0], b.inputs['Normal'])
def area(loc, look, size, power, color=(1, 1, 1), size_y=None, spread=180, cam=False):
    l = bpy.data.lights.new('L', 'AREA'); l.energy = power; l.color = color; l.size = size; l.spread = math.radians(spread)
    if size_y: l.shape = 'RECTANGLE'; l.size_y = size_y
    o = link(bpy.data.objects.new('L', l)); o.location = loc; o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = cam; return o
def lit(m, tint=(1, 1, 1)):                                          # clear materials let light through their shadow (no black drops, bright drink)
    nt = m.node_tree; out = next(q for q in nt.nodes if q.type == 'OUTPUT_MATERIAL'); b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); x = nt.nodes.new('ShaderNodeMixShader'); t = nt.nodes.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value = (*tint, 1); p = nt.nodes.new('ShaderNodeLightPath')
    nt.links.new(p.outputs['Is Shadow Ray'], x.inputs[0]); nt.links.new(b.outputs[0], x.inputs[1]); nt.links.new(t.outputs[0], x.inputs[2]); nt.links.new(x.outputs[0], out.inputs[0]); return m
def fade(light, low):                                                # area light that is full up to the drink level and falls to `low` in the empty part of the glass
    l = light.data; l.use_nodes = True; nt = l.node_tree; e = next(n for n in nt.nodes if n.type == 'EMISSION'); g = nt.nodes.new('ShaderNodeNewGeometry'); x = nt.nodes.new('ShaderNodeSeparateXYZ')
    r = node(nt, 'ShaderNodeMapRange', From_Min=1.10, From_Max=1.20, To_Min=1, To_Max=low); nt.links.new(g.outputs['Position'], x.inputs[0]); nt.links.new(x.outputs[2], r.inputs[0]); nt.links.new(r.outputs[0], e.inputs['Strength']); return light
def spare(light, objs):                                             # keeps a light off some objects (no light bars mirrored in the floor)
    c = bpy.data.collections.new('Spare'); [c.objects.link(o) for o in objs]; light.light_linking.receiver_collection = c
    for co in c.collection_objects: co.light_linking.link_state = 'EXCLUDE'
def droplets(m, prof, n, seed=4, rmin=.22, rmax=1.5, span=(12, 160), front=True):
    rng = np.random.default_rng(seed); U, V = 10, 5; th = np.linspace(0, 2 * np.pi, U, endpoint=False); ph = np.linspace(0, np.pi / 2, V)
    base = np.array([(math.cos(t) * math.cos(p), math.sin(t) * math.cos(p), math.sin(p) * .5) for p in ph for t in th]); faces = [(i * U + j, i * U + (j + 1) % U, (i + 1) * U + (j + 1) % U, (i + 1) * U + j) for i in range(V - 1) for j in range(U)]
    P = np.array(prof); o = np.argsort(P[:, 1]); py, pr = P[o, 1], P[o, 0]; vs, fs, placed = [], [], []
    for _ in range(n * 3):
        if len(placed) >= n: break
        y = rng.uniform(*span); a = rng.uniform(-1.75, 1.75) if front else rng.uniform(0, 2 * np.pi); r = rmin + (rmax - rmin) * rng.random() ** 5.5
        if any(abs(y - Y) < (r + Q) * .95 and abs(a - B) * R < (r + Q) * .95 for Y, B, Q in placed[-700:] if Q + r > .6): continue
        placed.append((y, a, r)); rad = np.interp(y, py, pr); dr = np.interp(y + .5, py, pr) - np.interp(y - .5, py, pr); nr = np.array([math.sin(a), -math.cos(a), -dr]); nr /= np.linalg.norm(nr)
        t1 = np.array([math.cos(a), math.sin(a), 0]); t2 = np.cross(nr, t1); st = 1 + rng.random() * (.9 if r > .9 else .25); k = len(vs) * len(base)
        vs.append((np.array([rad * math.sin(a), -rad * math.cos(a), y]) + np.outer(base[:, 0] * r, t1) + np.outer(base[:, 1] * r * st, t2) + np.outer(base[:, 2] * r, nr)) * S); fs += [tuple(k + i for i in f) for f in faces]
    return mesh('Drops', np.vstack(vs), fs, m)
# ---------------------------------------------------------------- the can (500 ml, 66 x 168 mm)
BASE = spline([(0, 9.5), (12, 8.3), (19, 5.2), (22.6, 1.6), (24.2, 0), (25.8, 1.2), (28.6, 4.4), (30.6, 7.2), (31.8, 9.5)], 6)
BODY = [(31.8, 9.5), (32.3, 10.5), (32.7, 11.6), (32.95, 13), (R, 15)] + [(R, y) for y in np.linspace(20, 139, 24)] + spline([(R, 140), (32.95, 143), (32.2, 147), (30.6, 152), (28.7, 157), (27.2, 160.6), (26.1, 163)], 7)
LID = [(r, y + UP) for r, y in spline([(26.1, 152), (25.6, 153.3), (26.6, 154.2), (27.05, 155.2), (26.95, 156.4), (26.3, 157), (25.6, 156.5), (25.1, 155), (24.4, 152.4), (23.6, 150.2), (22.9, 149.4), (22.2, 149.9), (21.8, 151.4), (21.1, 152.3), (20.2, 152.4)], 5)] + [(16, 163.35), (8, 163.3), (0, 163.3)]
def curve(name, loops, m, z, depth, extrude=0, fill=False):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '2D' if fill else '3D'; cu.bevel_depth = depth; cu.extrude = extrude
    if fill: cu.fill_mode = 'BOTH'
    for pts in loops:
        s = cu.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1); s.use_cyclic_u = True
        for p, (x, y) in zip(s.bezier_points, pts): p.co = (x * S, y * S, 0); p.handle_left_type = p.handle_right_type = 'AUTO'
    o = link(bpy.data.objects.new(name, cu), m); o.location.z = z; return o
def can(slug, loc, yaw=0, drops=0, tab=None, paint={}):
    alu = mat('Alu', (.78, .79, .78), bump=.25, scale=160, Metallic=1, Roughness=.24); lab = mat('Label', tex=os.path.join(LAB, slug + '.png'), bump=.05, **{**dict(Metallic=.0, Roughness=.34, Coat_Weight=1, Coat_Roughness=.06), **paint})
    root = link(bpy.data.objects.new('Can', None)); parts = [lathe('Base', BASE, alu), lathe('Body', BODY, lab, label=True), lathe('Lid', LID, alu)]
    tm = alu if not tab else mat('Tab', tab, Metallic=.9, Roughness=.3)
    t = curve('Tab', [[(0, 12.6), (6.2, 11), (8, 5.5), (7.6, -1), (6.6, -8), (0, -10.4), (-6.6, -8), (-7.6, -1), (-8, 5.5), (-6.2, 11)], [(0, 9.4), (3.9, 8.4), (4.9, 5), (3.6, 2), (0, 1.2), (-3.6, 2), (-4.9, 5), (-3.9, 8.4)]], tm, 1.655, .0042, .0045, True); t.location.y = .035; t.rotation_euler.x = math.radians(3.5); parts.append(t)
    if drops: parts.append(droplets(lit(mat('Water', Transmission_Weight=1, IOR=1.33, Roughness=0)), BASE[-6:] + BODY, drops))
    for p in parts: p.parent = root
    root.location = loc; root.rotation_euler.z = math.radians(yaw); return root
# ---------------------------------------------------------------- ice, glass, floating pieces
def lump(name, size, m, seed, cuts=5, bev=.16, rough=.06, squash=(1, 1, 1)):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.name = name; o.data.materials.clear(); o.data.materials.append(m)
    b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = 4; s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = 3; bpy.context.view_layer.objects.active = o
    for md in ('b', 's'): bpy.ops.object.modifier_apply(modifier=md)
    off = Vector((seed * 7.13, seed * 3.7, seed * 1.9))
    for v in o.data.vertices:
        c = v.co.copy(); d = noise.noise(c * 2.1 + off) * rough * 1.6 + noise.noise(c * 5.5 + off) * rough * .55; v.co = Vector((c.x * squash[0], c.y * squash[1], c.z * squash[2])) * (1 + d)
    o.scale = (size,) * 3; o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons)); return o
def ice(size, seed, clear=.5):
    m = bpy.data.materials.get('Ice') or lit(mat('Ice', (.97, .99, 1), Transmission_Weight=1, IOR=1.31, Roughness=.015, bump=.35, scale=9), (.94, .97, .98))
    o = lump('Ice', size, m, seed); c = bpy.data.materials.get('Core') or mat('Core', (.95, .98, 1), Transmission_Weight=.75, Roughness=.55, IOR=1.12)
    k = lump('Core', clear, c, seed + 40, rough=.55, bev=.3, squash=(1, .55, .8)); k.parent = o; return o
def shard(size, seed):                                            # curled strip of torn can: black lacquer outside, bare aluminium inside
    rng = random.Random(seed); n, k = 90, 7; vs, fs = [], []; turns = rng.uniform(.75, 1.25); w0 = rng.uniform(.55, .75)
    for i in range(n + 1):
        t = i / n; a = t * turns * 2 * math.pi; r = .42 + .30 * t; w = w0 * math.sin(math.pi * min(1, .12 + t * .95)) ** .7
        for j in range(k + 1):
            e = (j / k - .5) * w; jag = (noise.noise(Vector((t * 21, seed, j // k))) * .26 if j in (0, k) else 0); vs.append((r * math.cos(a), r * math.sin(a), e + jag + t * .55 - .25))
    for i in range(n):
        for j in range(k): q = i * (k + 1) + j; fs.append((q, q + 1, q + k + 2, q + k + 1))
    m = bpy.data.materials.get('Torn')
    if not m:
        m = mat('Torn', (.82, .83, .82), Metallic=1, Roughness=.2, bump=.3, scale=60); nt = m.node_tree; b1 = next(x for x in nt.nodes if x.type == 'BSDF_PRINCIPLED'); b2 = nt.nodes.new('ShaderNodeBsdfPrincipled'); b2.inputs['Base Color'].default_value = (.006, .007, .006, 1); b2.inputs['Roughness'].default_value = .22; b2.inputs['Coat Weight'].default_value = 1
        g = nt.nodes.new('ShaderNodeNewGeometry'); x = nt.nodes.new('ShaderNodeMixShader'); out = next(q for q in nt.nodes if q.type == 'OUTPUT_MATERIAL'); nt.links.new(g.outputs['Backfacing'], x.inputs[0]); nt.links.new(b2.outputs[0], x.inputs[1]); nt.links.new(b1.outputs[0], x.inputs[2]); nt.links.new(x.outputs[0], out.inputs[0])
    o = mesh('Shard', vs, fs, m); sd = o.modifiers.new('t', 'SOLIDIFY'); sd.thickness = .006; o.scale = (size,) * 3; return o
def chrome(size, seed): return lump('Chrome', size, bpy.data.materials.get('Chrome') or mat('Chrome', (.93, .95, .97), Metallic=1, Roughness=.03), seed, bev=.5, rough=.16, squash=(1, 1, 1.12))
def mango(size, seed): return lump('Mango', size, bpy.data.materials.get('Mango') or mat('Mango', (1, .56, .025), Subsurface_Weight=.35, Subsurface_Radius=(.6, .25, .05), Subsurface_Scale=.08, Roughness=.32, Coat_Weight=.5, Coat_Roughness=.12, bump=.55, scale=16), seed, bev=.17, rough=.10, squash=(1, .92, .95))
def petal(size, seed):
    rng = random.Random(seed); n, k = 14, 12; vs, fs = [], []
    for i in range(n + 1):
        t = i / n
        for j in range(k + 1):
            s = j / k * 2 - 1; w = .46 * math.sin(math.pi * (.10 + .74 * t)) ** .8; r = .05 * math.sin(s * 9 + seed) * t; vs.append((s * w, t - .5 + (.05 * math.cos(s * 7) if t == 1 else 0), .30 * t * t + .22 * s * s * (1 - .4 * t) + r))
    for i in range(n):
        for j in range(k): q = i * (k + 1) + j; fs.append((q, q + 1, q + k + 2, q + k + 1))
    m = bpy.data.materials.get('Petal') or mat('Petal', (1, .60, .015), Roughness=.55, Subsurface_Weight=.4, Subsurface_Scale=.03, Sheen_Weight=.3, bump=.4, scale=22)
    o = mesh('Petal', vs, fs, m); o.scale = (size,) * 3; return o
KIND = dict(ice=ice, shard=shard, chrome=chrome, mango=mango, petal=petal)
G = Vector((.43, 0, 0)); LEVEL = 118                                # glass position and drink level (mm)
def glass(drink, seed, top=True):
    gm = lit(mat('Glass', (.985, .995, .99), Transmission_Weight=1, IOR=1.47, Roughness=0), (.96, .97, .965)); inner = lambda y: 27.4 + 3.9 * (y - 9) / 141
    out = spline([(0, 1.2), (18, .8), (26.5, 0), (28.6, 1.6), (29.4, 6)], 5) + [(29.6 + 3.9 * (y - 9) / 141, y) for y in np.linspace(9, 147, 20)]; rim = [(33.5, 149.2), (32.9, 150.2), (32.1, 149.6)]; ins = [(inner(y), y) for y in np.linspace(147, 15, 20)] + spline([(26.6, 11.4), (23, 9.4), (12, 9), (0, 9)], 5)
    g = lathe('Glass', out + rim + ins, gm); g.location = G
    lq = lit(mat('Drink', drink['color'], IOR=1.33, **drink['mat']), [.35 + .65 * c for c in drink['color']]); pr = [(0, 9.02)] + [(12, 9.02), (23, 9.45), (26.65, 11.5)] + [(inner(y) + .12, y) for y in np.linspace(15, LEVEL, 18)] + [(inner(LEVEL) - .8, LEVEL - .7)] + [(r, LEVEL - 1.1) for r in np.linspace(29, 0, 14)]
    d = lathe('Drink', pr, lq); d.location = G; rng = random.Random(seed); cubes = []
    spots = [(-.12, .05, .24), (.13, -.04, .26), (-.03, -.12, .47), (.10, .12, .50), (-.13, .04, .72), (.12, -.08, .75), (-.02, .12, .95), (.02, -.14, .98)] + ([(-.12, -.02, 1.19), (.12, .03, 1.26)] if top else [])
    for i, (x, y, z) in enumerate(spots):
        c = ice(.235 + rng.random() * .03, seed + i, .5); c.location = G + Vector((x, y, z)); c.rotation_euler = [rng.uniform(-.7, .7) for _ in range(3)]; cubes.append(c)
    droplets(lit(mat('Dew', Transmission_Weight=1, IOR=1.33, Roughness=0)), [(29.6 + 3.9 * (y - 9) / 141 + .02, y) for y in np.linspace(6, 147, 20)], 1500, seed + 3, .2, 1.15, (10, 126)).location = G
    return g, d, cubes
# ---------------------------------------------------------------- slides
SLIDES = {
 'original-green': dict(stage=(.0016, .0026, .0016), wall=(.030, .042, .026), glow=(.42, 1, .06), rim=(.70, 1, .34), key=1.0, spot=(4200, 31), texture=('textures', 'concrete_wall_006', 3.2, 6), drink=dict(color=(.98, .70, .12), mat=dict(Transmission_Weight=1, Roughness=.0)), tab=(.02, .02, .02), floor=.30, spec=.22, yaw=7, expo=.1,
   pieces=[('ice', .30, (-1.62, -.3, 1.18), (.5, .3, .8)), ('shard', .30, (-1.08, .5, 1.50), (.9, .2, 2.1)), ('ice', .20, (-1.02, -.7, .42), (.2, .9, .3)), ('shard', .24, (-1.95, .3, .52), (2.0, .6, .4)), ('ice', .25, (1.42, .3, 1.50), (1.1, .2, .5)), ('shard', .36, (1.72, -.3, .92), (1.2, 2.4, .3)), ('ice', .17, (1.16, -.6, .30), (.4, .3, 1.3)), ('shard', .19, (1.02, .6, 1.72), (.3, 1.2, .9)), ('ice', .15, (-1.34, .4, 1.86), (.8, .1, .2))]),
 'ultra-white': dict(stage=(.32, .35, .385), wall=(.355, .39, .425), glow=(.93, .97, 1), rim=(1, 1, 1), key=1.5, drink=dict(color=(.94, .97, .96), mat=dict(Transmission_Weight=1, Roughness=.0)), tab=None, floor=.30, yaw=0, expo=0,
   pieces=[('ice', .32, (-1.60, -.3, 1.24), (.3, .6, .2)), ('chrome', .17, (-1.08, .4, 1.60), (0, 0, 0)), ('ice', .20, (-1.95, .4, .60), (1.2, .3, .7)), ('chrome', .11, (-1.12, -.7, .40), (0, .5, 0)), ('ice', .27, (1.45, .3, 1.46), (.8, .8, .1)), ('chrome', .20, (1.78, -.3, .96), (.2, 0, .3)), ('ice', .18, (1.15, -.6, .34), (.1, .9, .6)), ('chrome', .085, (1.05, .6, 1.78), (0, 0, 0)), ('ice', .14, (-1.36, .4, 1.92), (.5, .2, .9))]),
 'mango-loco': dict(stage=(.37, .082, .002), wall=(.43, .100, .002), glow=(1, .70, .26), rim=(1, .92, .75), key=1.15, drink=dict(color=(1, .56, .05), mat=dict(Transmission_Weight=.42, Roughness=.35, Subsurface_Weight=.6, Subsurface_Scale=.2, Subsurface_Radius=(1, .6, .15))), tab=None, floor=.34, yaw=6, expo=0,
   pieces=[('mango', .30, (-1.60, -.3, 1.20), (.5, .5, .4)), ('petal', .30, (-1.05, .5, 1.58), (.9, .4, 1.1)), ('mango', .20, (-1.04, -.7, .42), (.2, 1.0, .5)), ('petal', .26, (-1.98, .3, .62), (1.8, .6, .4)), ('ice', .24, (1.44, .3, 1.48), (1.1, .2, .5)), ('mango', .33, (1.74, -.3, .92), (.7, .3, .9)), ('petal', .28, (1.14, -.6, .32), (.6, 1.9, 1.2)), ('mango', .15, (1.04, .6, 1.76), (.3, .7, .9)), ('petal', .22, (-1.38, .4, 1.92), (2.4, .1, .2)), ('petal', .20, (2.08, .3, 1.62), (1.2, 2.2, .2))]),
}
CAM_D, CAM_Z = 16.95, 1.1; CAN = Vector((-.316, 0, 0))
def setup(cfg):
    global sc
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.world = bpy.data.worlds.new('W'); sc.world.use_nodes = True
    bg = next(n for n in sc.world.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (*[c * .5 for c in cfg['stage']], 1)
    floor = mat('Floor', cfg['stage'], Roughness=cfg['floor'], Specular_IOR_Level=cfg.get('spec', .3), bump=.06, scale=3); wall = mat('Wall', cfg['wall'], Roughness=.8, Specular_IOR_Level=.0 if sum(cfg['stage']) > .1 else .4); st = []
    pr = [(-14, 0), (3.2, 0)]; cy = [(3.2 + 2.6 * math.sin(a), 2.6 - 2.6 * math.cos(a)) for a in np.linspace(0, math.pi / 2, 18)] + [(5.8, 9)]
    for nm, p, m in (('Floor', pr, floor), ('Wall', cy, wall)): st.append(mesh(nm, [(x, y, z) for y, z in p for x in (-16, 16)], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(p) - 1)], m))
    if cfg.get('texture'): surface(wall, *cfg['texture'])
    k = cfg['key']; dark = sum(cfg['stage']) < .1
    area((-3.6, -4.2, 4.4), (-.1, 0, .9), 2.2, 210 * k, (1, 1, .98), 2.6)                                       # key, upper left
    ls = [area((-2.7, 1.5, 1.5), (-.3, 0, .9), .5, 95 * k, cfg['rim'], 3.4), area((2.8, 1.4, 1.5), (.35, 0, .9), .5, 120 * k, cfg['rim'], 3.4),   # rims
          area((1.9, -5.5, .8), (.2, 0, .8), .35, 22 * k, (1, 1, 1), 3.2),                                          # thin highlight on the metal
          fade(area((.35, 2.3, .75), (.4, 0, .75), 1.0, (24 if dark else 18) * k, (1, .96, .88), 1.5), .006 if dark else .09)]   # light through the drink, dying out above its surface
    for l in ls: spare(l, st)
    s = bpy.data.lights.new('Spot', 'SPOT'); pw, ang = cfg.get('spot', (2600, 46)); s.energy = pw * k; s.color = cfg['glow']; s.spot_size = math.radians(ang); s.spot_blend = 1; s.shadow_soft_size = .8
    o = link(bpy.data.objects.new('Spot', s)); o.location = (0, -1.5, 7.5); o.rotation_euler = (Vector((0, 5.8, 1.35)) - o.location).to_track_quat('-Z', 'Y').to_euler()
    if not dark: area((0, -3, 9), (0, 0, 0), 9, 900 * k, (1, 1, 1))
    c = bpy.data.cameras.new('C'); c.lens = 100; c.shift_y = -351 / 2048; c.dof.use_dof = True; c.dof.aperture_fstop = .55; c.dof.focus_distance = CAM_D - .25; o = link(bpy.data.objects.new('C', c)); o.location = (0, -CAM_D, CAM_Z); o.rotation_euler = (math.pi / 2, 0, 0); sc.camera = o
def pose(o, spec, t):                                                 # t 0 -> hidden behind can or glass, 1 -> resting place
    _, _, p, r = spec; home = (CAN if p[0] < 0 else G) + Vector((0, .75, .85)); e = 1 - (1 - max(0, min(1, t))) ** 4
    q = Vector(p); o.location = home.lerp(q, e); o.location.z += math.sin(math.pi * e) * .10; o.rotation_euler = [a - (1 - e) * 2.2 * (1 if i % 2 else -1) for i, a in enumerate(r)]
def output(path, scale, spp, alpha=False, border=None):
    sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = spp; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .02 if WHAT in ('base', 'plate') else .05; cy.use_denoising = True; cy.max_bounces = 12 if WHAT in ('base', 'plate') else 9; cy.transmission_bounces = cy.max_bounces; cy.glossy_bounces = 6; cy.diffuse_bounces = 3; cy.caustics_reflective = cy.caustics_refractive = False; cy.sample_clamp_indirect = 6
    if os.environ.get('GPU'):
        p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = os.environ['GPU']; p.get_devices()
        for d in p.devices: d.use = True
        cy.device = 'GPU'
    r = sc.render; r.resolution_x, r.resolution_y, r.resolution_percentage = round(W * scale), round(H * scale), 100; r.film_transparent = alpha; r.use_persistent_data = True
    if border: r.use_border = r.use_crop_to_border = True; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = border
    v = sc.view_settings
    try: v.view_transform = 'Khronos PBR Neutral'
    except TypeError: v.view_transform = 'Standard'
    v.exposure = SLIDES[SLIDE]['expo']; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA' if alpha else 'RGB'; r.image_settings.color_depth = '8'; r.filepath = os.path.abspath(path)
# ---------------------------------------------------------------- entrance clip: 130 frames at 25 fps
F = 130; HIT = (24, 33)                                              # frames in which each ice cube touches the drink
def cube_at(f, k, rest):                                             # height of falling cube k at frame f
    h = HIT[k]; t = (f - h) / 25
    if t < 0: return rest + 1.45 * min(1.25, (-t / .56)) ** 1.7
    return rest - .17 * math.exp(-4.2 * t) * math.sin(13 * t) * (1 if k else .85)
def ripple(co0, f):
    z = co0.copy(); r = np.hypot(co0[:, 0], co0[:, 1]); top = (co0[:, 2] > (LEVEL - 1.6) * S) & (r < .30)
    for h in HIT:
        t = (f - h) / 25
        if t > 0: z[top, 2] += .030 * math.exp(-3.4 * t) * np.cos(20 * t - 15 * r[top]) * min(1, t * 9)
    return z
def splash(m):
    rng = random.Random(5); out = []
    for h in HIT:
        for i in range(15):
            r = rng.uniform(.010, .030) * (1 if i % 5 else 1.35); bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=r); o = bpy.context.object; bpy.ops.object.shade_smooth(); o.data.materials.append(m)
            a = rng.uniform(0, 2 * math.pi); v = rng.uniform(.10, .52); out.append((o, h, Vector((math.cos(a) * v, math.sin(a) * v, rng.uniform(1.0, 2.7))), Vector((math.cos(a) * .08, math.sin(a) * .08, LEVEL * S))))
    return out
def splash_at(sp, f):
    for o, h, v, p in sp:
        t = (f - h) / 25; q = p + v * t + Vector((0, 0, -4.6 * t * t)); o.location = G + q; ok = t > 0 and q.z > LEVEL * S - .02 and q.xy.length < .62; o.hide_render = not ok; st = 1 + min(.5, abs(v.z - 9.2 * t) * .12); o.scale = (1 / st ** .5, 1 / st ** .5, st)
def cut():                                                           # one can alone, transparent, same light for every flavour
    global sc
    cfg = dict(stage=(.05, .05, .05), wall=(.05, .05, .05), glow=(1, 1, 1), rim=(1, 1, 1), key=1.25, floor=.5); SLIDES.setdefault(SLIDE, dict(expo=0)); setup(cfg)
    can(SLIDE, (0, 0, 0), YAW.get(SLIDE, 0), 0 if os.environ.get('DRY') else 900, TAB.get(SLIDE)); c = sc.camera; c.data.dof.use_dof = False; c.data.shift_y = 0; c.data.lens = 300; c.location = (0, -CAM_D, 1.5); c.rotation_euler = (Vector((0, 0, .845)) - Vector(c.location)).to_track_quat('-Z', 'Y').to_euler()
    for o in list(bpy.data.objects):
        if o.name in ('Floor', 'Wall'): o.visible_camera = False
        elif o.type == 'LIGHT' and o.data.type == 'AREA' and o.location.y < -5: bpy.data.objects.remove(o)   # the thin strip reads as a scratch this close
    output(OUT, SCALE, SPP, True); r = sc.render; r.resolution_x, r.resolution_y = round(520 * SCALE), round(1280 * SCALE); c.data.sensor_fit = 'VERTICAL'; c.data.sensor_height = 36; c.data.lens = 36 * CAM_D / 1.735; bpy.ops.render.render(write_still=True)
YAW = {'original-green': 7, 'mango-loco': 6}; TAB = {'original-green': (.02, .02, .02), 'lewis-hamilton': (.02, .02, .02), 'nitro-super-dry': (.02, .02, .02)}
# ---------------------------------------------------------------- product pages: one world per drink
MODELS = os.environ.get('MODELS', 'models')                         # CC0 Poly Haven scans, <name>/<name>.gltf
def lin(h): return tuple((lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4)(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5))
def scan(name, pick=0):                                              # scanned model, centred and scaled to one unit
    key = f'{name}#{pick}'
    if key not in bpy.data.meshes:
        old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=os.path.join(os.path.abspath(MODELS), name, name + '.gltf')); new = sorted((o for o in bpy.data.objects if o not in old and o.type == 'MESH'), key=lambda o: o.name)
        me = new[pick % len(new)].data.copy(); me.name = key; P = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3); lo, hi = P.min(0), P.max(0); me.vertices.foreach_set('co', ((P - (lo + hi) / 2) / (hi - lo).max()).ravel()); me.update()
        for o in [o for o in bpy.data.objects if o not in old]: bpy.data.objects.remove(o)
    return link(bpy.data.objects.new(name, bpy.data.meshes[key]))
def ball(m, squash=(1, 1, 1), dent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=40, radius=.5); o = bpy.context.object; bpy.ops.object.shade_smooth(); o.data.materials.append(m)
    for v in o.data.vertices:
        c = v.co; v.co = Vector((c.x * squash[0], c.y * squash[1], c.z * squash[2]))
        if dent: v.co = dent(v.co)
    return o
def paint(name, *a, **k): return bpy.data.materials.get(name) or mat(name, *a, **k)
def prop(kind, size, seed):
    k, _, arg = kind.partition(':')
    if k == 'scan': n, _, p = arg.partition('/'); o = scan(n, int(p or 0))
    elif k == 'ball': o = ball(paint('Ball' + arg, lin(arg), Metallic=1, Roughness=.12))
    elif k == 'orange': o = ball(paint('Peel', (1, .30, .012), Roughness=.42, Coat_Weight=.35, Coat_Roughness=.2, Subsurface_Weight=.15, Subsurface_Scale=.05, bump=1, scale=34), (1, 1, .93), lambda c: c * (1 - .13 * math.exp(-(c.x ** 2 + c.y ** 2) / .004)) if c.z > 0 else c)
    elif k == 'bean': o = ball(paint('Bean', (.055, .020, .008), Roughness=.38, Coat_Weight=.6, Coat_Roughness=.22, bump=.35, scale=26), (1, .70, .56), lambda c: Vector((c.x, c.y, c.z * .55 + .13 * math.exp(-((c.y - .03 * math.sin(c.x * 6)) / .05) ** 2) * max(0, 1 - (c.x / .5) ** 4))) if c.z < 0 else c)
    elif k == 'spark': o = ball(paint('Spark', (1, .3, .05), Emission_Color=(1, .16, .03, 1), Emission_Strength=26), (1, .05, .05))
    elif k == 'dice': o = lump('Dice', 1, paint('Dice' + arg, lin(arg), Subsurface_Weight=.35, Subsurface_Radius=(.6, .2, .1), Subsurface_Scale=.08, Roughness=.34, Coat_Weight=.5, Coat_Roughness=.12, bump=.5, scale=18), seed, bev=.15, rough=.09, squash=(1, .94, .96))
    elif k == 'strip':
        o = shard(1, seed); o.data.materials.clear(); o.data.materials.append(paint('Strip' + arg, lin(arg), Metallic=1, Roughness=.2, bump=.2, scale=50))
    elif k == 'petal':
        o = petal(1, seed)
        if arg: o.data.materials.clear(); o.data.materials.append(paint('Petal' + arg, lin(arg), Roughness=.55, Subsurface_Weight=.4, Subsurface_Scale=.03, bump=.4, scale=22))
    else: return KIND[k](size, seed)
    o.scale = (size,) * 3; return o
# where things float for each composition: x, y, z, size. The can stands at x = 0 and nothing crosses it on screen.
SPOTS = {
 'left': [(.80, -.4, 1.40, .36), (.70, -.9, .22, .28), (-.70, .5, 1.55, .27), (-.74, -1.0, .30, .22), (1.02, 1.2, .82, .30), (-1.55, 1.9, 1.10, .34), (-2.02, -3.0, .16, .50), (-1.95, 1.6, 1.78, .30), (.62, .6, 1.80, .16), (-1.12, -.3, 1.02, .13)],
 'right': [(-.80, -.4, 1.34, .36), (-.72, -.9, .24, .27), (.72, .5, 1.60, .28), (.76, -1.0, .28, .23), (-1.02, 1.2, .78, .30), (1.60, 1.9, 1.22, .36), (2.04, -3.0, .20, .52), (1.92, 1.6, .62, .30), (-.62, .6, 1.76, .16), (1.18, -.3, .96, .13)],
 'center': [(-.92, -.5, 1.42, .34), (.94, -.4, 1.12, .36), (-.74, -1.0, .22, .26), (.72, -1.1, .20, .22), (-1.52, 1.4, .92, .36), (1.56, 1.6, 1.66, .34), (-1.50, -2.8, .20, .46), (1.62, -2.8, .30, .42), (.64, .8, 1.78, .18), (-.62, .8, .96, .15)],
 'tilt': [(.86, -.4, 1.52, .34), (-.88, -.5, .56, .33), (.92, -.9, .48, .30), (-.80, .5, 1.62, .26), (1.36, 1.6, 1.06, .36), (-1.60, 1.8, 1.30, .36), (-1.86, -2.8, .30, .50), (1.18, -2.6, .16, .34), (-1.22, -.2, 1.06, .16), (.62, .8, .12, .16)],
}
FX = {'left': .66, 'right': .34, 'center': .5, 'tilt': .62}         # where the can stands across the frame
SETS = {
 'original-green': dict(at='left', stage='#0d120a', wall='#2c3626', glow='#a8ff28', rim='#d2ff96', texture=('textures', 'concrete_wall_006', 3.2, 6), spot=(4200, 34), kinds=['ice', 'shard', 'shard', 'ice', 'ice', 'shard', 'ice']),
 'ultra-white': dict(at='right', stage='#a4adb7', wall='#adb6c0', glow='#f3f8ff', rim='#ffffff', key=1.5, kinds=['ice', 'chrome', 'chrome', 'ice', 'chrome', 'ice', 'chrome']),
 'mango-loco': dict(at='tilt', stage='#a34a02', wall='#b05202', glow='#ffd98a', rim='#fff2d8', key=1.15, kinds=['mango', 'petal', 'mango', 'petal', 'petal', 'mango', 'petal', 'mango']),
 'pipeline-punch': dict(at='center', stage='#a5483c', wall='#c4594c', glow='#ffa98c', rim='#ffd8c4', key=1.0, spot=(3000, 40), kinds=['scan:food_lychee_01', 'orange', 'scan:food_lychee_01', 'scan:food_lychee_01'], fern=[(-2.2, 1.0, .62, 1.7, -.5), (2.3, 1.2, .5, 2.0, .6), (-1.5, -2.6, .1, 1.3, .3)], at0=(-1.36, -.5, .86, .30)),  # clear of the title, which is black
 'ultra-paradise': dict(at='left', stage='#12250a', wall='#24401a', glow='#c8ff70', rim='#e2ffb0', spot=(3400, 38), kinds=['scan:food_kiwi_01', 'scan:food_lime_01', 'scan:food_lime_01', 'scan:food_kiwi_01', 'scan:food_lime_01', 'scan:food_kiwi_01'], fern=[(1.25, 1.2, .70, 1.8, .4), (-1.75, 1.4, .95, 2.2, -.4), (-2.1, -2.6, .1, 1.2, .2)]),
 'ultra-gold': dict(at='right', stage='#140d04', wall='#2c1e08', glow='#ffcf66', rim='#ffdf9a', key=1.7, spot=(3000, 36), kinds=['strip:#d79a1e', 'ball:#e8b53a', 'ball:#e8b53a', 'strip:#d79a1e', 'ball:#c98f1c', 'strip:#d79a1e', 'ball:#e8b53a', 'ball:#e8b53a']),
 'ultra-red': dict(at='tilt', stage='#1a0305', wall='#33060a', glow='#ff3a34', rim='#ff9a86', spot=(4200, 36), kinds=['strip:#d11420', 'strip:#e01a22', 'strip:#b80f1a', 'strip:#d11420', 'strip:#e01a22', 'strip:#d11420', 'strip:#b80f1a'], many=('spark', 46, .05, .20)),
 'java-mean-bean': dict(at='center', stage='#140b05', wall='#2b190c', glow='#ffca86', rim='#ffdcae', spot=(3200, 36), kinds=[], many=('bean', 78, .13, .24)),
 'ultra-watermelon': dict(at='left', stage='#9c241e', wall='#ae2c24', glow='#ffb4a0', rim='#ffe2da', key=1.1, kinds=['dice:#e0322c', 'ice', 'ice', 'dice:#e0322c', 'dice:#d92a26', 'ice', 'dice:#e0322c']),
 'ultra-fiesta-mango': dict(at='right', stage='#04332d', wall='#0a5a50', glow='#8affea', rim='#d8fff6', spot=(3000, 40), kinds=['mango', 'mango', 'petal:#ff7a1a', 'mango', 'petal:#ff7a1a', 'mango', 'mango']),
 'ultra-strawberry-dreams': dict(at='center', stage='#a86c86', wall='#b57a93', glow='#fff0f7', rim='#ffffff', key=1.35, kinds=['ball:#f0a8c4', 'ice', 'ice', 'ball:#e88fb2', 'ball:#f7c6d8', 'ball:#f0a8c4', 'ice', 'ball:#e88fb2']),
 'khaotic': dict(at='left', stage='#2f1203', wall='#5c2606', glow='#ffab4a', rim='#ffd9a2', spot=(3400, 38), kinds=['orange', 'ice', 'ice', 'orange', 'orange', 'orange', 'ice']),
 'monarch': dict(at='right', stage='#2b0f04', wall='#52200a', glow='#ffa862', rim='#ffd6b0', spot=(3200, 38), kinds=['petal:#ff6a14', 'petal:#ff8a2a', 'petal:#ff6a14', 'petal:#ff8a2a', 'petal:#ff6a14', 'petal:#ff8a2a', 'petal:#ff6a14', 'petal:#ff8a2a'], many=('petal:#ff7a1e', 9, .14, .24)),
 'pacific-punch': dict(at='tilt', stage='#8c7650', wall='#98825a', glow='#fff0cc', rim='#fff6e2', key=1.2, kinds=['scan:food_pomegranate_01', 'ice', 'ice', 'scan:food_pomegranate_01', 'ice', 'scan:food_pomegranate_01']),
 'reserve-white-pineapple': dict(at='left', stage='#0c0b03', wall='#2a2708', glow='#f0e23c', rim='#fff48a', spot=(3800, 32), kinds=['ice', 'ice', 'ice', 'ice', 'ice', 'ice']),
 'rehab-tea-lemonade': dict(at='right', stage='#957106', wall='#a88008', glow='#fff0a0', rim='#fff8d2', key=1.15, kinds=['scan:lemon', 'ice', 'ice', 'scan:lemon', 'scan:lemon', 'scan:lemon', 'ice']),
 'nitro-super-dry': dict(at='center', stage='#0c1404', wall='#253a0c', glow='#d8ff50', rim='#ecffa8', spot=(3400, 36), kinds=[], many=('ball:#dfe6da', 64, .035, .20)),
 'ultra-blue': dict(at='left', stage='#0a2c52', wall='#1a4c80', glow='#bfe4ff', rim='#e6f5ff', spot=(3600, 40), kinds=['ice', 'ice', 'ice', 'ice', 'ice', 'ice', 'ice', 'ice'], many=('ball:#eef6ff', 40, .012, .04), empty=True),
 'ultra-violet': dict(at='right', stage='#1c0838', wall='#3a1470', glow='#b070ff', rim='#d9b8ff', spot=(4200, 34), kinds=['chrome', 'ball:#a672ff', 'chrome', 'ball:#a672ff', 'chrome', 'ball:#a672ff', 'chrome', 'chrome'], empty=True),
}
def world():
    d = SETS[SLIDE]; at = d['at']; SLIDES[SLIDE] = dict(expo=0); cfg = dict(stage=lin(d['stage']), wall=lin(d['wall']), glow=lin(d['glow']), rim=lin(d['rim']), key=d.get('key', 1), floor=.26, spec=.35, **{k: d[k] for k in ('texture', 'spot') if k in d}); setup(cfg)
    if not d.get('empty'):
        c = can(SLIDE, (0, 0, 0), YAW.get(SLIDE, 0), 0, TAB.get(SLIDE)); c.visible_camera = False
        for o in c.children: o.visible_camera = False
        if at == 'tilt': c.rotation_euler.y = math.radians(12); c.location = (-.17, 0, .13)
    rng = random.Random(SLIDE)
    for i, kind in enumerate(d['kinds']):
        x, y, z, size = d['at0'] if i == 0 and 'at0' in d else SPOTS[at][i % 10]; o = prop(kind, size * (1.5 if 'petal' in kind else 1), 60 + i); o.location = (x, y, z); o.rotation_euler = [rng.uniform(0, 2 * math.pi) for _ in range(3)]
    if 'many' in d:
        kind, n, lo, hi = d['many']; half = 3.456; x0 = -FX[at] * half; placed = []
        while len(placed) < n:
            size = lo + (hi - lo) * rng.random() ** 2; x, y, z = x0 + rng.random() * half, rng.uniform(-2.6, 2.4), rng.uniform(.06, 1.95)
            if abs(x) < .40 + size * .7 or any((x - a) ** 2 + (z - b) ** 2 < (.55 * (size + s)) ** 2 for a, b, s in placed): continue
            placed.append((x, z, size)); o = prop(kind, size, 90 + len(placed)); o.location = (x, y, z); o.rotation_euler = (rng.uniform(-.25, .25), rng.uniform(-.5, .1), rng.uniform(-.25, .25)) if kind == 'spark' else [rng.uniform(0, 6.28) for _ in range(3)]
    for x, y, z, size, tilt in d.get('fern', []): o = scan('fern_02', len(bpy.data.objects)); o.scale = (size,) * 3; o.location = (x, y, z); o.rotation_euler = (math.radians(68), tilt, rng.uniform(-.6, .6))
    c = sc.camera; c.data.sensor_fit = 'HORIZONTAL'; c.data.sensor_width = 36; c.data.lens = 36 * CAM_D / 3.456; c.data.shift_y = 0; c.data.shift_x = -(FX[at] - .5); c.data.dof.aperture_fstop = 1.5; c.data.dof.focus_distance = CAM_D - .3; c.location = (0, -CAM_D, 1.5); c.rotation_euler = (Vector((0, 0, .845)) - Vector(c.location)).to_track_quat('-Z', 'Y').to_euler()
    output(OUT, SCALE, SPP); sc.cycles.adaptive_threshold = .03; r = sc.render; r.resolution_x, r.resolution_y = round(1600 * SCALE), round(1000 * SCALE); bpy.ops.render.render(write_still=True)
def main():
    if WHAT == 'cut': return cut()
    if WHAT == 'set': return world()
    cfg = SLIDES[SLIDE]; setup(cfg); solo = WHAT == 'pieces'
    c = can(SLIDE, CAN, cfg['yaw'], 0 if solo else 1500, cfg['tab']); g, d, cubes = glass(cfg['drink'], 11)
    if WHAT != 'drop' and not solo:
        for x, y, yaw in ((-2.02, -5.4, 14), (2.04, -5.6, -16)): can(SLIDE, (x, y, 0), yaw, 0, cfg['tab'])            # out-of-focus cans at both edges
    if WHAT == 'base': output(OUT, SCALE, SPP); return bpy.ops.render.render(write_still=True)
    if WHAT == 'plate':
        for i, sp in enumerate(cfg['pieces']): pose(KIND[sp[0]](sp[1], 50 + i), sp, 1)
        crop = os.environ.get('CROP'); output(OUT, SCALE, SPP, border=[float(v) for v in crop.split(',')] if crop else None); return bpy.ops.render.render(write_still=True)
    frames = [int(x) for x in os.environ['FRAMES'].split(',')] if 'FRAMES' in os.environ else range(int(A[5]), int(A[6]) + 1)   # FRAMES=40,44,50 renders only those
    if solo:                                                         # floating pieces alone: transparent film, the stage is only seen through the ice
        P = [(KIND[sp[0]](sp[1], 50 + i), sp, 4 + (i * 5) % 14) for i, sp in enumerate(cfg['pieces'])]; mine = {o for o, _, _ in P} | {k for o, _, _ in P for k in o.children}
        for o in bpy.data.objects:
            if o.type in ('MESH', 'CURVE') and o not in mine:
                if o.name in ('Floor', 'Wall'): o.visible_camera = False
                else: o.is_holdout = True
        output(OUT, SCALE, SPP, True, (0, 1, 1 - 1152 / 1360, 1))
        for f in frames:
            if os.path.exists(os.path.join(OUT, f'{f:03d}.png')): continue
            for o, sp, f0 in P:
                t = (f - f0) / 96; pose(o, sp, t); o.hide_render = t <= 0
                for k in o.children: k.hide_render = t <= 0
            sc.render.filepath = os.path.join(os.path.abspath(OUT), f'{f:03d}.png'); bpy.ops.render.render(write_still=True)
        return
    top = cubes[-2:]; rest = [(o.location.copy(), o.rotation_euler.copy()) for o in top]; still = [(o, o.location.copy()) for o in cubes[:-2]]; sp = splash(bpy.data.materials['Drink']); n = len(d.data.vertices); co = np.empty(n * 3); d.data.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    output(OUT, SCALE, SPP, False, (1030 / 2048, 1312 / 2048, 1 - 432 / 1360, 1))
    for f in frames:
        if os.path.exists(os.path.join(OUT, f'{f:03d}.png')): continue
        for k, (o, (p, r)) in enumerate(zip(top, rest)):
            o.location = (p.x, p.y, cube_at(f, k, p.z)); t = max(-.5, (f - HIT[k]) / 25); w = 1.5 * (-t if t < 0 else 0) + (.35 * math.exp(-3.5 * t) * math.sin(9 * t) if t > 0 else 0); o.rotation_euler = (r.x + w, r.y - w * .7, r.z + w * .4)
            o.hide_render = f < HIT[k] - 17
            for q in o.children: q.hide_render = o.hide_render
        for i, (o, p) in enumerate(still): o.location = p + Vector((0, 0, sum(-.022 * math.exp(-4 * (f - h) / 25) * math.sin(11 * (f - h) / 25 - p.z) for h in HIT if f > h)))
        d.data.vertices.foreach_set('co', ripple(co, f).ravel()); d.data.update(); splash_at(sp, f)
        sc.render.filepath = os.path.join(os.path.abspath(OUT), f'{f:03d}.png'); bpy.ops.render.render(write_still=True)
if __name__ == '__main__': main()

import {
  ACESFilmicToneMapping, BackSide, BoxGeometry, CatmullRomCurve3, Color, DoubleSide, ExtrudeGeometry, Group, LatheGeometry, MathUtils, Mesh, MeshBasicMaterial,
  MeshPhysicalMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, PMREMGenerator, RepeatWrapping, Scene, Shape, SRGBColorSpace, TextureLoader, Vector2, Vector3, WebGLRenderer,
} from 'three'
import { BASE, BODY, LID } from './profile'

/** Camera around the can: degrees, distance in can radii of 100 mm, height it looks at, and where the can sits across the frame (-1 left, 1 right). */
export type Pose = { yaw: number; up: number; dist: number; at: number; side: number; roll?: number }
export type CanView = { pose(p: Pose): void; destroy(): void }

const MM = 0.01
const lathe = (prof: [number, number][]) => new LatheGeometry(prof.map(([r, y]) => new Vector2(r * MM, y * MM)), 144, -Math.PI, Math.PI * 2)

/** Soft boxes around the can. They only exist to be mirrored in the metal, so they are baked once into an environment map. */
function studio(renderer: WebGLRenderer, rim: string) {
  const room = new Scene(), pm = new PMREMGenerator(renderer)
  const box = (w: number, h: number, x: number, y: number, z: number, power: number, tint = '#ffffff') => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(tint).multiplyScalar(power), side: DoubleSide }))
    m.position.set(x, y, z); m.lookAt(0, 0.9, 0); room.add(m)
  }
  room.add(new Mesh(new BoxGeometry(30, 30, 30), new MeshBasicMaterial({ color: '#0a0c08', side: BackSide })))
  box(1.5, 6, -5, 2.2, 2.6, 15) // key, upper left
  box(0.5, 6, 4.6, 1.4, 0.4, 16, rim) // rim, right
  box(0.35, 5, -4.2, 1, -2.6, 10, rim)
  box(5, 2.4, 0, 6.5, 1.5, 4)
  box(9, 3.2, -1.5, 5.2, -7, 1.6) // what the flat lid mirrors when seen from above
  box(3.4, 1, 1.4, 1.2, 9, 0.9)
  const env = pm.fromScene(room, 0.015).texture
  room.traverse(o => { if (o instanceof Mesh) { o.geometry.dispose(); (o.material as MeshBasicMaterial).dispose() } })
  pm.dispose()
  return env
}

const loop = (pts: [number, number][]) => new CatmullRomCurve3(pts.map(([x, y]) => new Vector3(x * MM, y * MM, 0)), true).getPoints(48).map(p => new Vector2(p.x, p.y))

export async function mountCan(canvas: HTMLCanvasElement, opt: { label: string; rim?: string; metal?: number }): Promise<CanView> {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = SRGBColorSpace
  const scene = new Scene(), camera = new PerspectiveCamera(22, 1, 0.1, 40), can = new Group(), tex = new TextureLoader()
  let dead = false
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches // no sway and no glide: one frame per change
  const [label, drops] = await Promise.all([tex.loadAsync(opt.label), tex.loadAsync('/media/tex/drops.webp')])
  label.colorSpace = SRGBColorSpace; label.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  drops.wrapS = drops.wrapT = RepeatWrapping; drops.repeat.set(3.4, 5)
  scene.environment = studio(renderer, opt.rim ?? '#b4ff5a')

  // the photographs only show the front half of each can, so the label covers 180 degrees and the view never turns past it
  const body = lathe(BODY), uv = body.attributes.uv!, pos = body.attributes.position!
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * 2 - 1) + 0.5, (pos.getY(i) / MM - 9.5) / 153.5)
  const paint = new MeshPhysicalMaterial({ map: label, roughness: 0.36, metalness: opt.metal ?? 0.12, clearcoat: 1, clearcoatRoughness: 0.05, clearcoatNormalMap: drops, clearcoatNormalScale: new Vector2(0.85, 0.85), normalMap: drops, normalScale: new Vector2(0.3, 0.3), side: DoubleSide })
  const alu = new MeshStandardMaterial({ color: '#c9ccc8', metalness: 1, roughness: 0.27, side: DoubleSide })
  const shape = new Shape(loop([[0, 12.6], [6.2, 11], [8, 5.5], [7.6, -1], [6.6, -8], [0, -10.4], [-6.6, -8], [-7.6, -1], [-8, 5.5], [-6.2, 11]]))
  shape.holes.push(new Shape(loop([[0, 9.4], [3.9, 8.4], [4.9, 5], [3.6, 2], [0, 1.2], [-3.6, 2], [-4.9, 5], [-3.9, 8.4]])))
  const tab = new Mesh(new ExtrudeGeometry(shape, { depth: 0.009, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 3 }).rotateX(-Math.PI / 2), alu)
  tab.position.set(0, 1.652, -0.035); tab.rotation.x = MathUtils.degToRad(3.5)
  can.add(new Mesh(lathe(BASE), alu), new Mesh(body, paint), new Mesh(lathe(LID), alu), tab)
  scene.add(can)

  const at: Pose = { yaw: 0, up: 4, dist: 6, at: 0.86, side: 0 }
  let goal = { ...at }, first = true, seen = false, raf = 0, last = 0
  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 1.6 : 2)); renderer.setSize(w, h, false)
    camera.aspect = w / h; camera.updateProjectionMatrix()
  }
  function frame(now: number) {
    raf = 0
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now
    const k = first || calm ? 1 : 1 - Math.exp(-dt * 7) // same feel at 60 and 144 Hz
    first = false
    for (const n of ['yaw', 'up', 'dist', 'at', 'side'] as const) at[n] += (goal[n] - at[n]) * k
    const up = MathUtils.degToRad(at.up), half = Math.tan(MathUtils.degToRad(11)) * at.dist * camera.aspect
    // keep the whole can in frame on narrow screens
    const d = at.dist * Math.max(1, 0.62 / camera.aspect)
    can.rotation.y = MathUtils.degToRad(at.yaw + (calm ? 0 : Math.sin(now / 1700) * 1.6))
    camera.position.set(0, at.at + Math.sin(up) * d, Math.cos(up) * d); camera.lookAt(0, at.at, 0)
    camera.position.x = -at.side * half * Math.min(1, camera.aspect)
    renderer.render(scene, camera)
    if (seen && !dead && !calm) raf = requestAnimationFrame(frame)
  }
  const wake = () => { if (!raf && seen && !dead && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame) } }
  const io = new IntersectionObserver(([e]) => { seen = e!.isIntersecting; if (seen) wake(); else { cancelAnimationFrame(raf); raf = 0 } }), ro = new ResizeObserver(() => { size(); wake() })
  size(); await renderer.compileAsync(scene, camera) // the shaders build in the background: arriving at the can does not stall
  io.observe(canvas); ro.observe(canvas); document.addEventListener('visibilitychange', wake)

  return {
    pose(p) { goal = { ...p }; wake() },
    destroy() {
      dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', wake)
      can.traverse(o => { if (o instanceof Mesh) o.geometry.dispose() })
      for (const x of [paint, alu, label, drops, scene.environment]) x?.dispose()
      renderer.dispose()
    },
  }
}

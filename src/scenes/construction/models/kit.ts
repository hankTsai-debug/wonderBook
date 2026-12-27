import { BoxGeometry, type BufferGeometry, CatmullRomCurve3, CylinderGeometry, Euler, ExtrudeGeometry, LatheGeometry, Matrix4, Quaternion, Shape, SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3 } from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// A kit for drawing a detailed machine out of many small shapes, then joining all shapes of one
// colour into one mesh. A machine with 300 parts in 8 colours is then 8 meshes, so the building
// site stays smooth on an iPad. Parts that move (an arm, a drum) are drawn as their own Baked part.

export type V3 = [number, number, number]

export const YELLOW = '#F2B632'
/** Safety things: the fence, the hard hat, toe boards, warning stripes. */
export const SAFETY = '#F2B705'
export const DARK = '#2F3742'
export const RUBBER = '#23272E'
export const IRON = '#59606B'
/** Glass, shiny steel and lamps get their own finish in Baked. */
export const GLASS = '#9FD3FF'
export const STEEL = '#D5DBE2'
export const LAMP = '#FFF3C4'
export const RED = '#D7261E'
export const WHITE = '#F2F4F7'
export const CONCRETE = '#B9BEC4'
export const WOOD = '#C58B4F'
export const RUST = '#A0522D'

const up = new Vector3(0, 1, 0)

export class Kit {
  pieces: { g: BufferGeometry; c: string }[] = []
  private stack: Matrix4[] = [new Matrix4()]

  /** Draws the parts in fn moved to p, turned by r (and stretched by s). */
  at(p: V3, r: V3, fn: () => void, s: V3 = [1, 1, 1]) {
    const m = new Matrix4().compose(new Vector3(...p), new Quaternion().setFromEuler(new Euler(...r)), new Vector3(...s))
    this.stack.push(this.top().clone().multiply(m))
    fn()
    this.stack.pop()
  }

  private top() { return this.stack[this.stack.length - 1] }

  private add(g: BufferGeometry, c: string, p: V3, r: V3 = [0, 0, 0], s: V3 = [1, 1, 1]) {
    g.applyMatrix4(new Matrix4().compose(new Vector3(...p), new Quaternion().setFromEuler(new Euler(...r)), new Vector3(...s)))
    g.applyMatrix4(this.top())
    this.pieces.push({ g, c })
  }

  /** A box standing on p (p is its bottom centre), turned by r about its middle. */
  box(s: V3, p: V3, c: string, r: V3 = [0, 0, 0]) {
    this.add(new BoxGeometry(...s), c, [p[0], p[1] + s[1] / 2, p[2]], r)
  }

  /** A box centred on p. */
  cube(s: V3, p: V3, c: string, r: V3 = [0, 0, 0]) {
    this.add(new BoxGeometry(...s), c, p, r)
  }

  /** A cylinder centred on p, upright unless turned by r. r2: its top radius. */
  cyl(r: number, h: number, p: V3, c: string, rot: V3 = [0, 0, 0], seg = 16, r2 = r) {
    this.add(new CylinderGeometry(r2, r, h, seg), c, p, rot)
  }

  /** A wheel or drum lying across the machine (its axle along z). */
  wheel(r: number, w: number, p: V3, c: string, seg = 20) {
    this.add(new CylinderGeometry(r, r, w, seg), c, p, [Math.PI / 2, 0, 0])
  }

  /** A rod from a to b. */
  rod(a: V3, b: V3, r: number, c: string, seg = 8) {
    const va = new Vector3(...a), vb = new Vector3(...b)
    const d = vb.clone().sub(va)
    const g = new CylinderGeometry(r, r, d.length(), seg)
    const q = new Quaternion().setFromUnitVectors(up, d.clone().normalize())
    g.applyMatrix4(new Matrix4().compose(va.add(vb).multiplyScalar(0.5), q, new Vector3(1, 1, 1)))
    g.applyMatrix4(this.top())
    this.pieces.push({ g, c })
  }

  /** A flat beam from a to b in the x-y plane, h tall and w wide (in z), at depth z. */
  beam(a: [number, number], b: [number, number], h: number, w: number, c: string, z = 0) {
    const dx = b[0] - a[0], dy = b[1] - a[1]
    this.add(new BoxGeometry(Math.hypot(dx, dy), h, w), c, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z], [0, 0, Math.atan2(dy, dx)])
  }

  /** A hydraulic cylinder from a to b: a painted barrel over the first part, a shiny rod the rest. */
  ram(a: V3, b: V3, r: number, c: string, barrel = 0.55) {
    const m: V3 = [a[0] + (b[0] - a[0]) * barrel, a[1] + (b[1] - a[1]) * barrel, a[2] + (b[2] - a[2]) * barrel]
    this.rod(a, m, r, c, 10)
    this.rod(m, b, r * 0.55, STEEL, 8)
  }

  ball(r: number, p: V3, c: string, s: V3 = [1, 1, 1], seg = 12) {
    this.add(new SphereGeometry(r, seg, Math.max(6, seg / 2 + 2)), c, p, [0, 0, 0], s)
  }

  /** Half a ball, its round side up (a hard hat, a dome). */
  dome(r: number, p: V3, c: string, s: V3 = [1, 1, 1]) {
    this.add(new SphereGeometry(r, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), c, p, [0, 0, 0], s)
  }

  /** A ring (or part of one, arc) standing in the x-y plane, turned by r. */
  ring(R: number, t: number, p: V3, c: string, r: V3 = [0, 0, 0], arc = Math.PI * 2, s: V3 = [1, 1, 1]) {
    this.add(new TorusGeometry(R, t, 6, 18, arc), c, p, r, s)
  }

  /** A round shape turned from a side outline: pairs of [radius, height]. */
  lathe(pts: [number, number][], p: V3, c: string, r: V3 = [0, 0, 0], seg = 20) {
    this.add(new LatheGeometry(pts.map(([x, y]) => new Vector2(x, y)), seg), c, p, r)
  }

  /** A flat plate cut to an outline in the x-y plane (pairs of [x, y]), t thick in z, centred on z = 0. */
  slab(pts: [number, number][], t: number, p: V3, c: string, r: V3 = [0, 0, 0]) {
    const g = new ExtrudeGeometry(new Shape(pts.map(([x, y]) => new Vector2(x, y))), { depth: t, bevelEnabled: false })
    g.translate(0, 0, -t / 2)
    this.add(g, c, p, r)
  }

  /** A hose or cable through the points. */
  tube(pts: V3[], r: number, c: string) {
    const curve = new CatmullRomCurve3(pts.map((q) => new Vector3(...q)))
    const g = new TubeGeometry(curve, pts.length * 8, r, 8, false)
    g.applyMatrix4(this.top())
    this.pieces.push({ g, c })
  }

  /** All shapes of one colour joined into one geometry. */
  bake() {
    const by = new Map<string, BufferGeometry[]>()
    for (const { g, c } of this.pieces) {
      if (!by.has(c)) by.set(c, [])
      by.get(c)!.push(g)
    }
    return [...by].map(([c, all]) => {
      // Every shape has positions, normals and uvs; a plate (slab) has no index, so then none keeps one.
      const flat = all.some((g) => !g.index)
      const gs = flat ? all.map((g) => (g.index ? g.toNonIndexed() : g)) : all
      if (flat) for (const g of all) if (g.index) g.dispose()
      const g = mergeGeometries(gs)
      if (!g) throw new Error(`could not join the ${c} parts`)
      for (const x of gs) x.dispose()
      g.computeBoundingSphere()
      return { c, g }
    })
  }
}

/** A crawler track along x, centred on x = 0, at depth z: idler, sprocket, rollers and track pads. */
export function track(k: Kit, z: number, L: number, h = 0.85, w = 0.8, frame = IRON) {
  const R = h / 2, end = L / 2 - R
  k.at([0, 0, z], [0, 0, 0], () => {
    k.box([L - h * 0.7, h * 0.45, w * 0.55], [0, h * 0.25, 0], frame)
    // the idler at the front, the toothed sprocket at the back, small rollers under the frame
    k.wheel(R * 0.8, w * 0.7, [end, R, 0], IRON)
    k.wheel(R * 0.82, w * 0.7, [-end, R, 0], DARK)
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      k.cube([0.12, 0.12, w * 0.72], [-end + Math.cos(a) * R * 0.85, R + Math.sin(a) * R * 0.85, 0], DARK, [0, 0, a])
    }
    k.wheel(R * 0.3, w * 0.72, [end, R, 0], STEEL, 10)
    const n = Math.max(2, Math.round((L - h) / 0.75))
    for (let i = 0; i < n; i++) k.wheel(0.14, w * 0.6, [-end + ((i + 0.5) / n) * end * 2, 0.2, 0], DARK, 10)
    // the pads: along the top and the bottom, and round both ends (there each pad lies along the curve)
    const step = 0.3
    const m = Math.floor((end * 2) / step)
    for (let i = 0; i <= m; i++) {
      const x = -end + (i / m) * end * 2
      k.cube([0.24, 0.09, w], [x, 0.045, 0], RUBBER)
      k.cube([0.24, 0.09, w], [x, h - 0.045, 0], RUBBER)
    }
    for (const side of [1, -1]) {
      for (let j = 1; j < 5; j++) {
        const a = -Math.PI / 2 + (j / 5) * Math.PI
        k.cube([0.24, 0.09, w], [side * (end + Math.cos(a) * (R - 0.045)), R + Math.sin(a) * (R - 0.045), 0], RUBBER, [0, 0, side * a + Math.PI / 2])
      }
    }
  })
}

/** A lattice mast: four corner tubes with zigzag braces on every side, from y0 to y1. */
export function lattice(k: Kit, x0: number, x1: number, z0: number, z1: number, y0: number, y1: number, step: number, r: number, c: string, brace = c) {
  for (const x of [x0, x1]) for (const z of [z0, z1]) k.rod([x, y0, z], [x, y1, z], r, c, 6)
  const n = Math.round((y1 - y0) / step)
  for (let i = 0; i < n; i++) {
    const a = y0 + i * step, b = a + step, f = i % 2 === 0
    for (const z of [z0, z1]) k.rod([f ? x0 : x1, a, z], [f ? x1 : x0, b, z], r * 0.6, brace, 5)
    for (const x of [x0, x1]) k.rod([x, a, f ? z0 : z1], [x, b, f ? z1 : z0], r * 0.6, brace, 5)
    if (i % 2 === 0) {
      for (const z of [z0, z1]) k.rod([x0, a, z], [x1, a, z], r * 0.6, brace, 5)
      for (const x of [x0, x1]) k.rod([x, a, z0], [x, a, z1], r * 0.6, brace, 5)
    }
  }
}

/** A truck wheel at p: tyre with tread, a hub and its nuts. side: +1 on the near side, -1 on the far side. */
export function truckWheel(k: Kit, p: V3, side: number, r = 0.6, w = 0.45) {
  k.wheel(r, w, p, RUBBER, 22)
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2
    k.cube([0.1, 0.06, w * 0.95], [p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r, p[2]], RUBBER, [0, 0, a + Math.PI / 2])
  }
  k.wheel(r * 0.55, w + 0.04, p, IRON, 16)
  k.wheel(r * 0.3, w + 0.1, [p[0], p[1], p[2] + side * 0.02], STEEL, 12)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    k.wheel(0.035, w + 0.14, [p[0] + Math.cos(a) * r * 0.42, p[1] + Math.sin(a) * r * 0.42, p[2]], DARK, 6)
  }
}

/** A mudguard: a half ring over a wheel, wide across the machine. */
export function mudguard(k: Kit, p: V3, r: number, w: number, c = DARK) {
  k.ring(r + 0.1, 0.06, p, c, [0, 0, 0], Math.PI, [1, 1, w / 0.12])
}

/** A truck cab facing +x, its back at x = 0, standing on y = 0: grille, lamps, windows, mirrors, steps. */
export function truckCab(k: Kit, c: string, l = 1.7, h = 2.1, w = 2.2) {
  // the lower body, the upper body with windows, and the roof
  k.box([l, h * 0.5, w], [l / 2, 0, 0], c)
  k.box([l - 0.1, h * 0.45, w - 0.04], [l / 2 - 0.05, h * 0.5, 0], DARK)
  k.box([l, 0.14, w], [l / 2, h * 0.95 - 0.04, 0], c)
  k.box([l * 0.6, 0.18, w * 0.8], [l * 0.45, h * 0.95 + 0.1, 0], c)
  // windscreen and side windows, framed by the dark body under them
  k.cube([0.04, h * 0.38, w - 0.3], [l - 0.04, h * 0.72, 0], GLASS)
  for (const s of [1, -1]) {
    k.cube([l * 0.55, h * 0.36, 0.04], [l * 0.52, h * 0.72, s * (w / 2 - 0.01)], GLASS)
    // the door line and its handle
    k.cube([0.03, h * 0.46, 0.03], [l * 0.2, h * 0.25, s * (w / 2 + 0.01)], DARK)
    k.cube([0.18, 0.05, 0.05], [l * 0.35, h * 0.42, s * (w / 2 + 0.02)], DARK)
    // the mirror on its arm
    k.rod([l - 0.1, h * 0.75, s * (w / 2)], [l + 0.05, h * 0.75, s * (w / 2 + 0.35)], 0.025, DARK)
    k.cube([0.08, 0.45, 0.2], [l + 0.05, h * 0.72, s * (w / 2 + 0.4)], DARK)
    // the steps
    k.box([0.5, 0.06, 0.25], [l * 0.35, -0.25, s * (w / 2 - 0.1)], DARK)
    k.box([0.5, 0.06, 0.25], [l * 0.35, -0.6, s * (w / 2 - 0.1)], DARK)
    // the headlamps and the orange lights at the corners
    k.cube([0.06, 0.22, 0.4], [l + 0.02, 0.4, s * (w / 2 - 0.35)], LAMP)
    k.cube([0.06, 0.14, 0.14], [l + 0.02, 0.4, s * (w / 2 - 0.05)], '#F28A1E')
  }
  // the grille: dark slats on the front, and the bumper under it
  for (let i = 0; i < 5; i++) k.cube([0.04, 0.06, w * 0.45], [l + 0.02, 0.25 + i * 0.13, 0], DARK)
  k.box([0.25, 0.28, w + 0.1], [l + 0.05, -0.3, 0], DARK)
  // the roof lamps
  for (const s of [-0.5, 0, 0.5]) k.cube([0.12, 0.08, 0.16], [l * 0.75, h * 1.05 + 0.1, s], '#F28A1E')
}

/** A cab with corner posts and glass all round (an excavator's, a bulldozer's), on y = 0, front at +x. */
export function glassCab(k: Kit, l: number, h: number, w: number, c: string) {
  k.box([l, h * 0.32, w], [0, 0, 0], c)
  for (const x of [-l / 2 + 0.06, l / 2 - 0.06]) for (const z of [-w / 2 + 0.06, w / 2 - 0.06]) k.box([0.12, h * 0.68, 0.12], [x, h * 0.32, z], DARK)
  k.box([l - 0.1, h * 0.66, w - 0.1], [0, h * 0.32, 0], GLASS)
  k.box([l + 0.12, 0.14, w + 0.12], [0, h, 0], c)
  // a middle post on the long side, and a wiper on the front glass
  k.box([0.08, h * 0.68, 0.08], [0, h * 0.32, w / 2 - 0.02], DARK)
  k.cube([0.03, 0.4, 0.03], [l / 2 + 0.01, h * 0.55, 0.1], DARK, [0.5, 0, 0])
}

/** A worker in a hard hat and a vest, facing +x. turn: which way the worker faces. */
export function worker(k: Kit, p: V3, turn = 0, hat = SAFETY, wave = false) {
  k.at(p, [0, turn, 0], () => {
    for (const z of [-0.14, 0.14]) {
      k.box([0.2, 0.85, 0.2], [0, 0, z], '#2E4A7A')
      k.box([0.3, 0.12, 0.22], [0.05, 0, z], '#3A2A20')
    }
    k.box([0.36, 0.75, 0.56], [0, 0.85, 0], '#F28A1E')
    // the vest's shiny stripes
    k.box([0.37, 0.07, 0.57], [0, 1.05, 0], '#E8EEF2')
    k.box([0.37, 0.07, 0.57], [0, 1.3, 0], '#E8EEF2')
    k.rod([0, 1.5, 0.32], wave ? [0.1, 2.1, 0.42] : [0.05, 0.95, 0.34], 0.08, '#F28A1E')
    k.rod([0, 1.5, -0.32], [0.08, 0.95, -0.34], 0.08, '#F28A1E')
    k.ball(0.08, wave ? [0.1, 2.15, 0.42] : [0.05, 0.92, 0.34], '#E7B48C')
    k.ball(0.08, [0.08, 0.92, -0.34], '#E7B48C')
    k.cyl(0.08, 0.1, [0, 1.65, 0], '#E7B48C')
    k.ball(0.2, [0, 1.85, 0], '#E7B48C')
    k.dome(0.23, [0, 1.92, 0], hat)
    k.cyl(0.27, 0.03, [0.03, 1.93, 0], hat, [0, 0, 0], 16)
    k.cube([0.08, 0.04, 0.3], [0.27, 1.93, 0], hat)
  })
}

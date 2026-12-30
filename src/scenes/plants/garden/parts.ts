// Building blocks for the low-poly garden, ported from myLittlePlaces/src/garden/parts.ts (Hank,
// 2026-12-29: the 植物 world uses the same look as the My Little Places garden, so children see one
// family of gardens). Simple shapes in one colour each, a slightly different shade per face, merged
// into one geometry and drawn with a flat-shaded material that uses the vertex colours.

import { BoxGeometry, BufferAttribute, type BufferGeometry, Color, type ColorRepresentation, ConeGeometry, CylinderGeometry, DodecahedronGeometry, Euler, IcosahedronGeometry, Matrix4, Quaternion, Shape, ShapeGeometry, SphereGeometry, TorusGeometry, Vector3 } from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export type Vec = [number, number, number]

/** A small seeded random source, so a model looks the same every time. */
export function random(seed: number): () => number {
  let s = seed % 2147483647 || 1
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

const V = new Vector3()
const S = new Vector3()
const Q = new Quaternion()
const E = new Euler()

export const mat4 = (p: Vec = [0, 0, 0], r: Vec = [0, 0, 0], s: number | Vec = 1) =>
  new Matrix4().compose(V.set(...p).clone(), Q.setFromEuler(E.set(...r)).clone(), (typeof s === 'number' ? S.set(s, s, s) : S.set(...s)).clone())

/** Builds parts for one model: `part` uses this model's own random source for the face shades. */
export function maker(seed: number) {
  const rnd = random(seed)
  /** One shape in one colour, placed by p / r / s. */
  function part(geo: BufferGeometry, color: ColorRepresentation, p?: Vec, r?: Vec, s?: number | Vec, jit = 0.07): BufferGeometry {
    const g = geo.index ? geo.toNonIndexed() : geo.clone()
    geo.dispose()
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k)
    if (!g.attributes.normal) g.computeVertexNormals()
    g.applyMatrix4(mat4(p, r, s))
    const c = new Color(color)
    const n = g.attributes.position.count
    const col = new Float32Array(n * 3)
    const t = new Color()
    for (let i = 0; i < n; i += 3) {
      t.copy(c).multiplyScalar(1 + (rnd() - 0.5) * jit)
      for (let j = 0; j < 3 && i + j < n; j++) col.set([t.r, t.g, t.b], (i + j) * 3)
    }
    g.setAttribute('color', new BufferAttribute(col, 3))
    return g
  }
  return { part, rnd }
}

/** Moves a list of parts together (a sub-assembly such as a flower head). */
export function xf(parts: BufferGeometry[], p?: Vec, r?: Vec, s?: number | Vec): BufferGeometry[] {
  const m = mat4(p, r, s)
  for (const g of parts) g.applyMatrix4(m)
  return parts
}

export function merged(parts: BufferGeometry[]): BufferGeometry {
  const g = mergeGeometries(parts)
  if (!g) throw new Error('Wonder Book garden: model parts could not be merged')
  for (const p of parts) p.dispose()
  g.computeBoundingBox()
  g.computeBoundingSphere()
  return g
}

export const box = (w: number, h: number, d: number) => new BoxGeometry(w, h, d)
export const sph = (r: number, w = 10, h = 7) => new SphereGeometry(r, w, h)
export const ico = (r: number, d = 1) => new IcosahedronGeometry(r, d)
export const cyl = (a: number, b: number, h: number, n = 8, open = false) => new CylinderGeometry(a, b, h, n, 1, open)
export const cone = (r: number, h: number, n = 8) => new ConeGeometry(r, h, n)
export const dode = (r: number) => new DodecahedronGeometry(r, 0)
export const torus = (r: number, t: number, rs: number, ts: number, arc = Math.PI * 2) => new TorusGeometry(r, t, rs, ts, arc)

/** A butterfly's wing outline, flat in the x–z plane. */
export function wing(): BufferGeometry {
  const s = new Shape()
  s.moveTo(0, 0)
  s.bezierCurveTo(0.08, 0.25, 0.32, 0.3, 0.3, 0.1)
  s.bezierCurveTo(0.3, 0, 0.2, -0.05, 0.12, -0.03)
  s.bezierCurveTo(0.22, -0.12, 0.18, -0.24, 0.06, -0.18)
  s.lineTo(0, 0)
  return new ShapeGeometry(s, 5).rotateX(-Math.PI / 2)
}

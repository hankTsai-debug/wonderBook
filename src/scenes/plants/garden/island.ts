// The garden's scenery that never moves, ported from myLittlePlaces/src/garden/island.ts and layout.ts:
// the floating island (a grassy top coloured by height with a dirt path, then layers of soil and rock
// tapering to a point), its picket fence round the back, the flower arch where the path comes on,
// pebbles, roots under the island, puffy clouds below it, and the grass tufts and wild flowers.
// Changes for 植物: the path is shorter (it ends in front of the big tree, so no topic stands on it),
// there is no story-tree bed, and things are scattered clear of the topics' spots (`clear`).
// All in My Little Places units (island radius 10); Garden3D draws it scaled up by SCALE.

import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { cone, cyl, dode, ico, maker, merged, sph, torus, box, type Vec } from './parts.ts'

/** Island radius, in My Little Places units. */
export const R = 10
/** How much bigger the 植物 garden is drawn than the My Little Places one. */
export const SCALE = 3.2

/** The dirt path: from the arch at the front to just before the big tree. */
const PATH: [number, number][] = [[0.4, 9.9], [0.9, 7.2], [0.2, 4.7], [-0.3, 2.6], [-0.6, 0.8]]

export const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export function pathDist(x: number, z: number): number {
  let best = 1e9
  for (let i = 0; i < PATH.length - 1; i++) {
    const [ax, az] = PATH[i]
    const [bx, bz] = PATH[i + 1]
    const dx = bx - ax
    const dz = bz - az
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)))
    best = Math.min(best, Math.hypot(x - ax - t * dx, z - az - t * dz))
  }
  return best
}

/** Ground height: gentle hills, a hill at the back, flatter by the path, a rounded edge. */
export function height(x: number, z: number): number {
  const r = Math.hypot(x, z)
  let h = 0.26 * Math.sin(x * 0.42 + 1.3) * Math.cos(z * 0.37 - 0.4) + 0.14 * Math.sin(x * 0.9 + z * 0.6) + 0.08 * Math.cos(z * 1.1 - x * 0.3)
  h += 1.2 * Math.exp(-((x + 3.2) ** 2 + (z + 5.9) ** 2) / 8) + 0.6 * Math.exp(-((x - 6.2) ** 2 + (z + 3.4) ** 2) / 5)
  h *= 0.45 + 0.55 * smooth(0.4, 1.6, pathDist(x, z))
  return h * smooth(R + 0.05, R - 1.6, r) - 0.12 * smooth(R - 1.6, R, r)
}

/** The ground's height under a point of the 植物 world (world units). */
export const groundAt = (x: number, z: number) => height(x / SCALE, z / SCALE) * SCALE

/** The island's grassy top, coloured by height, with a dirt path. */
export function islandTop(): { geo: BufferGeometry; edge: Vec[] } {
  const { rnd } = maker(7)
  const RINGS = 22
  const SEG = 72
  const pos: number[] = []
  const col: number[] = []
  const ring = (i: number) =>
    Array.from({ length: SEG }, (_, j): Vec => {
      const r = (R * i) / RINGS
      const a = ((j + (i % 2) * 0.5) / SEG) * Math.PI * 2
      const wob = i > 0 && i < RINGS ? (rnd() - 0.5) * 0.18 : 0
      const x = Math.cos(a) * (r + wob)
      const z = Math.sin(a) * (r + wob)
      return [x, height(x, z), z]
    })
  const rings = Array.from({ length: RINGS + 1 }, (_, i) => (i === 0 ? [] : ring(i)))
  const centre: Vec = [0, height(0, 0), 0]
  const c = new Color()
  const grassA = new Color('#79b85a')
  const grassB = new Color('#a8d97c')
  const dirt = new Color('#d9c08f')
  const tri = (a: number[], b: number[], d: number[]) => {
    pos.push(...a, ...b, ...d)
    const x = (a[0] + b[0] + d[0]) / 3
    const z = (a[2] + b[2] + d[2]) / 3
    const y = (a[1] + b[1] + d[1]) / 3
    const n = 0.5 + 0.5 * Math.sin(x * 0.8 + Math.cos(z * 0.7) * 2) * Math.cos(z * 0.5 - x * 0.3)
    c.copy(grassA).lerp(grassB, Math.min(1, n * 0.8 + y * 0.25))
    const pd = pathDist(x, z)
    if (pd < 0.95) c.lerp(dirt, smooth(0.95, 0.55, pd) * 0.85)
    c.multiplyScalar(1 + (rnd() - 0.5) * 0.08)
    for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b)
  }
  for (let j = 0; j < SEG; j++) tri(centre, rings[1][(j + 1) % SEG], rings[1][j])
  for (let i = 1; i < RINGS; i++) {
    const A = rings[i]
    const B = rings[i + 1]
    for (let j = 0; j < SEG; j++) {
      const j1 = (j + 1) % SEG
      if (i % 2) { tri(A[j], A[j1], B[j1]); tri(A[j], B[j1], B[j]) } else { tri(A[j], A[j1], B[j]); tri(A[j1], B[j1], B[j]) }
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new Float32BufferAttribute(col, 3))
  g.computeVertexNormals()
  return { geo: g, edge: rings[RINGS] }
}

/** The island's sides: a grass lip, layers of soil, then rock tapering to a point below. */
export function islandSide(edge: Vec[]): BufferGeometry {
  const { rnd } = maker(8)
  const SEG = edge.length
  const rows: { y: number | null; r: number; c: string }[] = [
    { y: null, r: 0, c: '#6aa84e' },
    { y: -0.35, r: 0.12, c: '#6aa84e' },
    { y: -0.55, r: -0.05, c: '#c99a66' },
    { y: -1.4, r: -0.25, c: '#b98558' },
    { y: -1.55, r: -0.35, c: '#a5744b' },
    { y: -2.5, r: -1.1, c: '#9a6a44' },
    { y: -3.6, r: -3.2, c: '#8f857c' },
    { y: -5.2, r: -6.6, c: '#7d746c' },
    { y: -6.6, r: -9.2, c: '#6f665f' },
  ]
  const pts = rows.map((row, i) =>
    edge.map(([x, y, z]): number[] => {
      if (row.y === null) return [x, y, z]
      const a = Math.atan2(z, x)
      const n = i > 1 ? Math.sin(a * 5 + i) * 0.25 + (rnd() - 0.5) * 0.3 : 0
      const rr = R + row.r + n
      return [Math.cos(a) * rr, row.y + (i > 4 ? (rnd() - 0.5) * 0.5 : 0), Math.sin(a) * rr]
    }),
  )
  const pos: number[] = []
  const col: number[] = []
  const c = new Color()
  for (let i = 0; i < rows.length - 1; i++) {
    for (let j = 0; j < SEG; j++) {
      const j1 = (j + 1) % SEG
      const A = pts[i]
      const B = pts[i + 1]
      for (const t of [[A[j], B[j], A[j1]], [A[j1], B[j], B[j1]]]) {
        pos.push(...t[0], ...t[1], ...t[2])
        c.set(rows[i + 1].c).multiplyScalar(1 + (rnd() - 0.5) * 0.12)
        for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b)
      }
    }
  }
  const tip = [0, -7.6, 0]
  const last = pts[rows.length - 1]
  for (let j = 0; j < SEG; j++) {
    pos.push(...last[j], ...tip, ...last[(j + 1) % SEG])
    c.set('#655d57')
    for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new Float32BufferAttribute(col, 3))
  g.computeVertexNormals()
  return g
}

/**
 * Fence, flower arch, pebbles, and roots under the island. `clear`: the topics' spots (island units),
 * kept free of pebbles.
 */
export function scenery(clear: [number, number, number][]): BufferGeometry {
  const { part, rnd } = maker(9)
  const P: BufferGeometry[] = []
  // a picket fence round the back
  const FR = R - 0.55
  const A0 = Math.PI * 1.08
  const A1 = Math.PI * 1.92
  const N = 30
  let prev: Vec | null = null
  for (let i = 0; i <= N; i++) {
    const a = A0 + ((A1 - A0) * i) / N
    const x = Math.cos(a) * FR
    const z = Math.sin(a) * FR
    const y = height(x, z)
    P.push(part(box(0.16, 0.95, 0.12), '#c4936a', [x, y + 0.42, z], [0, -a, 0]))
    P.push(part(cone(0.115, 0.22, 4), '#d6a97f', [x, y + 1.0, z], [0, -a + Math.PI / 4, 0]))
    if (prev) {
      const [px, py, pz] = prev
      const len = Math.hypot(x - px, z - pz) + 0.05
      const yaw = -Math.atan2(z - pz, x - px)
      const tilt = Math.atan2(y - py, len)
      for (const hgt of [0.3, 0.68]) P.push(part(box(len, 0.08, 0.06), '#b5835a', [(x + px) / 2, (y + py) / 2 + hgt, (z + pz) / 2], [0, yaw, tilt]))
    }
    prev = [x, y, z]
  }
  // a flower arch where the path comes onto the island
  const [gx, gz] = PATH[0]
  const gy = height(gx, gz - 0.6)
  for (const s of [-1, 1]) P.push(part(cyl(0.08, 0.1, 1.8, 6), '#c4936a', [gx + s * 0.85, gy + 0.9, gz - 0.6]))
  P.push(part(torus(0.85, 0.08, 6, 18, Math.PI), '#c4936a', [gx, gy + 1.8, gz - 0.6]))
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI
    const x = gx + Math.cos(a) * 0.85
    const y = gy + 1.8 + Math.sin(a) * 0.85
    P.push(part(ico(0.15, 0), i % 3 ? '#6fb35a' : '#5aa04a', [x, y, gz - 0.6 + (rnd() - 0.5) * 0.1]))
    if (i % 2 === 0) P.push(part(ico(0.08, 0), ['#ff8fb1', '#ffffff', '#ffd166'][i % 3], [x, y + 0.08, gz - 0.48]))
  }
  // pebbles on the grass
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI * 2
    const r = 2 + rnd() * (R - 3)
    const x = Math.cos(a) * r
    const z = Math.sin(a) * r
    if (pathDist(x, z) < 0.6 || clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr)) continue
    const s = 0.06 + rnd() * 0.08
    P.push(part(dode(s), '#c9c2b6', [x, height(x, z) + s * 0.3, z], [rnd(), rnd(), 0], [1, 0.6, 1]))
  }
  // roots hanging under the island
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + rnd() * 0.3
    const r = R - 1.4 - rnd() * 0.8
    P.push(part(cone(0.07, 1 + rnd() * 1.4, 4), '#8a6040', [Math.cos(a) * r, -2.2 - rnd() * 0.6, Math.sin(a) * r], [Math.PI + (rnd() - 0.5) * 0.4, 0, (rnd() - 0.5) * 0.4]))
  }
  return merged(P)
}

/** Puffy clouds drifting below the island. */
export function clouds(): BufferGeometry {
  const { part, rnd } = maker(5)
  const P: BufferGeometry[] = []
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + rnd() * 0.4
    const r = 12.5 + rnd() * 3
    const x = Math.cos(a) * r
    const z = Math.sin(a) * r
    const y = -4 - rnd() * 3
    const n = 3 + Math.floor(rnd() * 3)
    for (let k = 0; k < n; k++) P.push(part(ico(0.9 + rnd() * 0.8, 1), '#ffffff', [x + (k - n / 2) * 1.1, y + rnd() * 0.5, z + (rnd() - 0.5)], [0, 0, 0], [1, 0.7, 1], 0.04))
  }
  return merged(P)
}

/**
 * Grass tufts and wild flowers, merged into one still geometry (My Little Places instances and sways
 * them; here they stand still, so the world's own moving things are what a child notices). They are
 * drawn at half size, because the whole island is drawn bigger here.
 */
export function meadow(clear: [number, number, number][]): BufferGeometry {
  const { part, rnd } = maker(41)
  const P: BufferGeometry[] = []
  const spot = (): [number, number] | null => {
    for (let k = 0; k < 30; k++) {
      const a = rnd() * Math.PI * 2
      const r = 0.5 + Math.sqrt(rnd()) * (R - 1.1)
      const x = Math.cos(a) * r
      const z = Math.sin(a) * r
      if (pathDist(x, z) > 0.75 && !clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr)) return [x, z]
    }
    return null
  }
  const GRASS = ['#6fae4f', '#84c25e', '#5f9e45', '#97cf6a']
  const PETAL = ['#ff8fb1', '#ffffff', '#ffd166', '#c89bff', '#ff9f6b', '#ffffff']
  for (let i = 0; i < 260; i++) {
    const at = spot()
    if (!at) continue
    const [x, z] = at
    const s = 0.45 * (0.7 + rnd() * 0.6)
    const c = GRASS[i % GRASS.length]
    for (let k = 0; k < 4; k++) P.push(part(cone(0.035 * s, 0.5 * s, 3), c, [x + Math.cos(k * 1.6) * 0.05, height(x, z) + 0.22 * s - 0.02, z + Math.sin(k * 1.6) * 0.05], [Math.cos(k * 1.6) * 0.3, rnd() * 6, Math.sin(k * 1.6) * 0.3], 1, 0.15))
  }
  for (let i = 0; i < 110; i++) {
    const at = spot()
    if (!at) continue
    const [x, z] = at
    const y = height(x, z) - 0.02
    const s = 0.55 * (0.7 + rnd() * 0.6)
    P.push(part(cyl(0.012 * s, 0.016 * s, 0.42 * s, 4), '#6aaa48', [x, y + 0.21 * s, z]))
    const pc = PETAL[i % PETAL.length]
    for (let k = 0; k < 5; k++) P.push(part(sph(1, 5, 3), pc, [x + Math.cos(k * 1.257) * 0.055 * s, y + 0.43 * s, z + Math.sin(k * 1.257) * 0.055 * s], [0, -k * 1.257, 0], [0.05 * s, 0.015 * s, 0.035 * s], 0.05))
    P.push(part(sph(0.03 * s, 5, 3), '#ffe08a', [x, y + 0.445 * s, z], undefined, undefined, 0))
  }
  return merged(P)
}

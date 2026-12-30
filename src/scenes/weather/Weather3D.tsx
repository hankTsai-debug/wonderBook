import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useMemo, useRef } from 'react'
import { AdditiveBlending, BoxGeometry, BufferAttribute, CatmullRomCurve3, CanvasTexture, type BufferGeometry, Color, ConeGeometry, CylinderGeometry, Euler, type Group, LatheGeometry, Matrix4, type Mesh, type MeshBasicMaterial, type MeshStandardMaterial, PlaneGeometry, Quaternion, SphereGeometry, type Sprite, type SpriteMaterial, TorusGeometry, TubeGeometry, Vector2, Vector3 } from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { NAMES } from '../worldNames.ts'
import { B, BubbleLinks, Bubbles, Egg, type Pins, Point, Rod, Spot, useHold, type V3, Glints } from '../world3d.tsx'
import WorldHint from '../WorldHint.tsx'

// 天氣 shelf page: one day over one land. Left to right: the far sea, the harbour and coast, the town, the farmland
// inland, and the high mountains; and early morning, noon, evening, night. Each weather is where it really happens:
// a big typhoon turns far out at sea; fog lies in the early-morning harbour; a sea breeze turns a wind turbine on the coast;
// vapour rises from the sea into a rain cloud over the coast, and a rainbow stands where the shower ends; fluffy clouds
// drift over the calm town, where a tree goes through the four seasons. One big thunderstorm stands over the farmland:
// its lightning strikes a lone tree, its hail bounces off a car on the farm road, and a tornado drops from its back
// over the open fields, away from the houses. Snowflakes fall on the high peaks, and the aurora waves above them at night.
// Cold air from the continent streams in from the right, over the snowy peaks, with snowflakes in it; a magnifying ring
// beside the rain cloud shows the real shape of raindrops; a low orange sun sets in the sunset part of the sky, its light
// scattering blue; and far out over the morning sea the four kinds of cloud stand at their own heights.
// While a finger or the mouse is on the picture, everything stops, so a small child can tap a bubble.

const names = NAMES.weather
const LIFT: Record<string, number> = { 'water-cycle': 0.6, lightning: 0.6, rainbow: 0.4, clouds: 0.6, typhoon: 0.8, seasons: 0.5, aurora: 0.4, tornado: 0.4 }
const ANCHOR: Record<string, V3> = {
  'water-cycle': [0, 3.6, 0], lightning: [0, 4.4, 0], aurora: [0, 9, 0], typhoon: [0, 4.4, 0], tornado: [0, 3.2, 0],
  wind: [0, 8.6, 0], fog: [0, 3.2, 0], hail: [0, 2.8, 0], snowflake: [0, 8.6, 1.5],
  'cold-air-mass': [-2, 2.6, 0], 'raindrop-shape': [0, 3.6, 0], 'sky-color': [0, 3.6, 0], 'cloud-types': [0, 18, 0],
}

const DAWN = '#F9C9A8', DAY = '#8ED2F6', DUSK = '#F7C6A3', NIGHT = '#141D4A'

/** The sky behind everything: a soft dawn at the far left, day blue, a sunset in the middle, night on the right. */
function Sky() {
  const geo = useMemo(() => {
    const g = new PlaneGeometry(150, 70, 30, 1)
    const dawn = new Color(DAWN), day = new Color(DAY), dusk = new Color(DUSK), night = new Color(NIGHT), c = new Color()
    const pos = g.getAttribute('position')
    const col: number[] = []
    for (let i = 0; i < pos.count; i++) {
      const k = (pos.getX(i) + 75) / 150
      if (k < 0.3) c.copy(dawn).lerp(day, Math.max(0, (k - 0.16) / 0.14))
      else if (k < 0.47) c.copy(day)
      else if (k < 0.55) c.copy(day).lerp(dusk, (k - 0.47) / 0.08)
      else c.copy(dusk).lerp(night, Math.min(1, (k - 0.55) / 0.08))
      col.push(c.r, c.g, c.b)
    }
    g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3))
    return g
  }, [])
  return <mesh geometry={geo} position={[6, 16, -40]}><meshBasicMaterial vertexColors /></mesh>
}

/** A curtain of aurora light: a wavy sheet, green at the bottom and pink at the top. */
function useCurtain() {
  return useMemo(() => {
    const g = new PlaneGeometry(13, 8, 48, 8)
    const low = new Color('#4DF5A0'), high = new Color('#C77DFF'), c = new Color()
    const pos = g.getAttribute('position')
    const col: number[] = []
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), k = (pos.getY(i) + 4) / 8
      pos.setZ(i, Math.sin(x * 0.55) * 1.4 + Math.sin(x * 1.3) * 0.4)
      c.copy(low).lerp(high, Math.max(0, k - 0.45) / 0.55)
      // Fade out at the sides and the top, so the light has soft edges.
      const side = Math.min(1, (6.5 - Math.abs(x)) / 2.5), up = k < 0.08 ? k / 0.08 : (1 - k) ** 0.7
      col.push(c.r, c.g, c.b, side * up)
    }
    g.setAttribute('color', new BufferAttribute(new Float32Array(col), 4))
    g.computeVertexNormals()
    return g
  }, [])
}

// ---- Small shared tools: many little repeated parts are merged into one shape, so the picture stays quick. ----

const _m = new Matrix4(), _q = new Quaternion(), _e = new Euler(), _v = new Vector3()
/** Moves, turns and sizes a shape in place (size first, then turn, then move), and returns it. */
function at<T extends BufferGeometry>(g: T, p: V3 = [0, 0, 0], r: V3 = [0, 0, 0], s: number | V3 = 1): T {
  const k: V3 = typeof s === 'number' ? [s, s, s] : s
  g.applyMatrix4(_m.compose(new Vector3(...p), _q.setFromEuler(_e.set(...r)), new Vector3(...k)))
  return g
}
/** Joins shapes into one. */
function merge(parts: BufferGeometry[]): BufferGeometry {
  const g = mergeGeometries(parts)
  if (!g) throw new Error('Weather3D: shapes could not be merged')
  return g
}
/** Makes a shape the first time it is needed, then shares it. */
function once<T>(make: () => T): () => T {
  let v: T | undefined
  return () => (v ??= make())
}
/** The same made-up number for the same i, between 0 and 1: things look scattered but never change. */
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
const ball = (r: number, p: V3, s: number | V3 = 1, seg = 16) => at(new SphereGeometry(r, seg, Math.round(seg * 0.7)), p, [0, 0, 0], s)
const box = (s: V3, p: V3, r: V3 = [0, 0, 0]) => at(new BoxGeometry(...s), p, r)
const no = () => null

/** One merged shape with a plain colour. */
function Part({ geo, c, rough = 0.85, glow, shadow = true, opacity }: { geo: BufferGeometry; c: string; rough?: number; glow?: string; shadow?: boolean; opacity?: number }) {
  return (
    <mesh geometry={geo} castShadow={shadow} receiveShadow>
      <meshStandardMaterial color={c} roughness={rough} emissive={glow ?? '#000000'} emissiveIntensity={glow ? 0.9 : 0}
        transparent={opacity !== undefined} opacity={opacity ?? 1} depthWrite={opacity === undefined} />
    </mesh>
  )
}

/** Tufts of grass: three thin blades leaning apart, at each x-z point. */
const tufts = (spots: [number, number][], h = 0.32) => spots.flatMap(([x, z], i) => [-0.35, 0, 0.35].map((lean, j) =>
  at(new ConeGeometry(0.045, h * (0.8 + rnd(i * 3 + j) * 0.4), 5), [x + lean * 0.12, h / 2, z], [0, rnd(i) * 3, lean])))

const CLOUD_PUFFS: [number, number, number, number][] = [[0, 0, 0, 1.6], [1.6, -0.3, 0.2, 1.2], [-1.6, -0.35, 0, 1.15], [0.7, 0.8, -0.2, 1.1], [-0.8, 0.6, 0.3, 1],
  [2.8, -0.6, 0, 0.8], [-2.8, -0.6, 0.1, 0.75], [0.2, 0.25, 0.9, 0.9], [-0.3, 0.1, -0.9, 0.95], [1.9, 0.35, -0.4, 0.75], [-1.9, 0.2, 0.5, 0.7], [3.5, -0.75, 0.2, 0.5], [-3.5, -0.75, -0.1, 0.45], [0.9, 1.35, 0.2, 0.6]]
const CLOUD = once(() => merge(CLOUD_PUFFS.map(([x, y, z, r]) => ball(r, [x, y, z], 1, 32))))
// One shared ball for the 10 blue sparks round the setting sun (each keeps its own material, to fade on its own).
const SPARK = once(() => new SphereGeometry(0.36, 12, 8))
const CLOUD_BASE = once(() => ball(1, [0, -0.85, 0], [3.9, 0.35, 1.5], 40))

/** A puffy cloud: many round puffs, with a flat, slightly shaded bottom like real fair-weather clouds. */
function Cloud({ c = '#FFFFFF', k = 1, shadow = true }: { c?: string; k?: number; shadow?: boolean }) {
  const under = useMemo(() => `#${new Color(c).multiplyScalar(0.86).getHexString()}`, [c])
  return (
    <group scale={k}>
      <Part geo={CLOUD()} c={c} rough={1} shadow={shadow} />
      <Part geo={CLOUD_BASE()} c={under} rough={1} shadow={false} />
    </group>
  )
}

/** A house's roof in four rows of tiles, each row a little out over the one below; the top is a small point. */
const ROOF = once(() => merge([
  at(new CylinderGeometry(1.5, 2.05, 0.42, 4, 1), [0, 2.01, 0], [0, Math.PI / 4, 0]),
  at(new CylinderGeometry(1.05, 1.62, 0.4, 4, 1), [0, 2.41, 0], [0, Math.PI / 4, 0]),
  at(new CylinderGeometry(0.6, 1.16, 0.38, 4, 1), [0, 2.8, 0], [0, Math.PI / 4, 0]),
  at(new ConeGeometry(0.68, 0.42, 4), [0, 3.2, 0], [0, Math.PI / 4, 0]),
]))
/** A frame round a window or door on a wall: front walls face +z, a side wall faces +x. */
const frame = (x: number, y: number, z: number, w: number, h: number, side = false, cross = true) => {
  const t = 0.06, d = 0.05
  const bars: [V3, V3][] = [[[w + t * 2, t, d], [0, h / 2 + t / 2, 0]], [[w + t * 2, t * 1.4, d * 1.6], [0, -h / 2 - t / 2, 0.02]], [[t, h, d], [-w / 2 - t / 2, 0, 0]], [[t, h, d], [w / 2 + t / 2, 0, 0]]]
  if (cross) bars.push([[t * 0.6, h, d], [0, 0, 0]], [[w, t * 0.6, d], [0, 0, 0]])
  return bars.map(([s, p]) => side ? box([s[2], s[1], s[0]], [x + p[2], y + p[1], z + p[0]]) : box(s, [x + p[0], y + p[1], z + p[2]]))
}
/** The white trim: corner boards, frames round the three windows, the door frame. */
const TRIM = once(() => merge([
  ...[[-1.2, 1], [1.2, 1], [-1.2, -1], [1.2, -1]].map(([x, z]) => box([0.1, 1.8, 0.1], [x, 0.9, z])),
  ...frame(0.75, 1.05, 1.04, 0.5, 0.5), ...frame(0.25, 1.05, 1.04, 0.5, 0.5), ...frame(1.24, 1.05, 0, 0.5, 0.5, true),
  ...frame(-0.5, 0.5, 1.04, 0.55, 1, false, false),
]))
const GLASS = once(() => merge([box([0.5, 0.5, 0.06], [0.75, 1.05, 1.01]), box([0.5, 0.5, 0.06], [0.25, 1.05, 1.01]), box([0.06, 0.5, 0.5], [1.21, 1.05, 0])]))
/** A white picket fence in front, with a gap at the garden path, and the path's stepping stones. */
const FENCE = once(() => merge([
  ...Array.from({ length: 12 }, (_, i) => -1.38 + i * 0.25).filter((x) => Math.abs(x + 0.5) > 0.42).flatMap((x) => [
    box([0.08, 0.5, 0.05], [x, 0.25, 1.9]), at(new ConeGeometry(0.06, 0.1, 4), [x, 0.55, 1.9], [0, Math.PI / 4, 0])]),
  ...[0.18, 0.38].flatMap((y) => [box([0.5, 0.05, 0.04], [-1.18, y, 1.87]), box([1.4, 0.05, 0.04], [0.7, y, 1.87])]),
]))
const PATH = once(() => merge([1.3, 1.6, 1.9].map((z, i) => at(new CylinderGeometry(0.17, 0.17, 0.04, 14), [-0.5 + (i % 2) * 0.06, 0.02, z]))))
/** A flower box under each front window, and a little garden of grass and flowers inside the fence. */
const PLANTERS = once(() => merge([0.75, 0.25].map((x) => box([0.55, 0.14, 0.16], [x, 0.74, 1.1]))))
const GARDEN_SPOTS: [number, number][] = [[-1.2, 1.45], [-1.05, 1.7], [0.1, 1.55], [0.45, 1.75], [0.85, 1.45], [1.2, 1.7], [-0.15, 1.3], [1.05, 1.25]]
const GARDEN = once(() => merge([...tufts(GARDEN_SPOTS, 0.28), ...GARDEN_SPOTS.map(([x, z]) => at(new CylinderGeometry(0.015, 0.015, 0.4, 5), [x + 0.08, 0.2, z]))]))
const BLOOMS = (odd: number) => merge([
  ...GARDEN_SPOTS.filter((_, i) => i % 2 === odd).map(([x, z]) => ball(0.08, [x + 0.08, 0.42, z], 1, 10)),
  ...[0.55, 0.65, 0.9, 1.0, 0.05, 0.15, 0.4, 0.5].filter((_, i) => i % 2 === odd).map((x) => ball(0.06, [x, 0.86, 1.1], 1, 10)),
])
const BLOOMS_PINK = once(() => BLOOMS(0)), BLOOMS_YELLOW = once(() => BLOOMS(1))

/** A house with a tiled roof, framed windows, a door with a step and a porch light, and a chimney with a cap.
 * Lit windows and the porch light glow at night. A garden house has a picket fence, a path, flowers and a mailbox. */
function House({ wall, roof, night = false, k = 1, garden = false, mail = false }: { wall: string; roof: string; night?: boolean; k?: number; garden?: boolean; mail?: boolean }) {
  const win = night ? '#FFD966' : '#BFE6FF', lit = night ? '#FFB830' : undefined
  const dark = useMemo(() => `#${new Color(roof).multiplyScalar(0.7).getHexString()}`, [roof])
  return (
    <group scale={k}>
      <B s={[2.55, 0.18, 2.15]} c="#9A958C" />
      <B s={[2.4, 1.8, 2]} c={wall} />
      <Part geo={ROOF()} c={roof} rough={0.75} />
      <Part geo={TRIM()} c="#FFFFFF" shadow={false} />
      <Part geo={GLASS()} c={win} rough={0.2} glow={lit} shadow={false} />
      <B s={[0.32, 1.0, 0.32]} p={[0.7, 2.3, -0.3]} c="#8C5A44" />
      <B s={[0.42, 0.08, 0.42]} p={[0.7, 3.3, -0.3]} c="#4A3A34" />
      {/* the door, its knob, a step and a little porch roof with a lamp */}
      <B s={[0.55, 1, 0.06]} p={[-0.5, 0, 1.01]} c="#7A4B2A" />
      <mesh position={[-0.32, 0.5, 1.07]}><sphereGeometry args={[0.04, 12, 8]} /><meshStandardMaterial color="#E8B84A" metalness={0.6} roughness={0.3} /></mesh>
      <B s={[0.8, 0.1, 0.4]} p={[-0.5, 0, 1.2]} c="#B5AFA5" />
      <B s={[0.85, 0.06, 0.42]} p={[-0.5, 1.12, 1.2]} c={dark} />
      <mesh position={[-0.05, 1.08, 1.07]}><sphereGeometry args={[0.07, 12, 8]} /><meshStandardMaterial color="#FFF1C2" emissive={night ? '#FFC24A' : '#000000'} emissiveIntensity={night ? 1.2 : 0} /></mesh>
      {garden && <>
        <Part geo={FENCE()} c="#FFFFFF" />
        <Part geo={PATH()} c="#B5AFA5" shadow={false} />
        <Part geo={PLANTERS()} c="#8B5A3A" shadow={false} />
        <Part geo={GARDEN()} c="#4E9A3A" shadow={false} />
        <Part geo={BLOOMS_PINK()} c="#F27BA6" shadow={false} />
        <Part geo={BLOOMS_YELLOW()} c="#FFD23F" shadow={false} />
      </>}
      {mail && (
        <group position={[0.95, 0, 2.15]}>
          <Rod p={[0, 0.35, 0]} h={0.7} r={0.03} c="#6B4A2A" />
          <mesh position={[0, 0.78, 0]} rotation-z={Math.PI / 2} castShadow><cylinderGeometry args={[0.1, 0.1, 0.32, 16, 1, false, 0, Math.PI]} /><meshStandardMaterial color="#3F6FD9" side={2} /></mesh>
          <B s={[0.32, 0.1, 0.2]} p={[0, 0.68, 0]} c="#3F6FD9" />
          <B s={[0.03, 0.18, 0.06]} p={[0.12, 0.78, 0.12]} c="#E6261F" />
        </group>
      )}
    </group>
  )
}

/** A tree's crown: darker leaves behind and below, lighter leaves on top where the sun shines. */
const CROWN_DARK = once(() => merge(([[0, 1.75, -0.15, 0.75], [0.5, 1.5, 0.05, 0.55], [-0.5, 1.48, -0.1, 0.55], [0.1, 1.42, 0.45, 0.5], [-0.3, 1.6, -0.5, 0.45]] as const).map(([x, y, z, r]) => ball(r, [x, y, z], 1, 24))))
const CROWN_LIGHT = once(() => merge(([[0.05, 2.15, 0.15, 0.55], [-0.32, 1.95, 0.35, 0.42], [0.42, 1.95, 0.3, 0.4], [0.1, 2.45, -0.1, 0.35]] as const).map(([x, y, z, r]) => ball(r, [x, y, z], 1, 24))))
/** The bottom of the trunk spreads into roots, and two branches reach up into the leaves. */
const TRUNK = once(() => merge([
  at(new CylinderGeometry(0.12, 0.2, 1.4, 16), [0, 0.7, 0]),
  at(new ConeGeometry(0.34, 0.4, 16), [0, 0.2, 0]),
  ...[0, 2.1, 4.2].map((a) => at(new CylinderGeometry(0.03, 0.07, 0.45, 8), [Math.cos(a) * 0.25, 0.06, Math.sin(a) * 0.25], [Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2])),
  at(new CylinderGeometry(0.04, 0.07, 0.7, 10), [0.28, 1.4, 0], [0, 0, -0.75]),
  at(new CylinderGeometry(0.035, 0.065, 0.6, 10), [-0.24, 1.35, 0.1], [0.2, 0, 0.8]),
]))
const TREE_GRASS = once(() => merge(tufts([[0.45, 0.3], [-0.4, 0.35], [0.1, -0.45], [-0.5, -0.2], [0.55, -0.25]], 0.26)))

/** A round tree: a trunk with roots and branches, a crown of leaves in two greens, and grass at its foot. */
function Tree({ c = '#4FA34A', k = 1 }: { c?: string; k?: number }) {
  const [dark, light] = useMemo(() => [`#${new Color(c).offsetHSL(0, 0, -0.07).getHexString()}`, `#${new Color(c).offsetHSL(0.02, 0, 0.07).getHexString()}`], [c])
  return (
    <group scale={k}>
      <Part geo={TRUNK()} c="#6E4A2E" />
      <Part geo={CROWN_DARK()} c={dark} rough={0.9} />
      <Part geo={CROWN_LIGHT()} c={light} rough={0.9} />
      <Part geo={TREE_GRASS()} c={dark} shadow={false} />
    </group>
  )
}

/** A pointed pine: three tiers of needles on a short trunk. */
const PINE = (x: number, y: number, z: number, k: number) => [0, 1, 2].map((i) => at(new ConeGeometry((0.55 - i * 0.13) * k, 0.75 * k, 12), [x, y + (0.55 + i * 0.42) * k, z]))
const PINE_TRUNK = (x: number, y: number, z: number, k: number) => at(new CylinderGeometry(0.06 * k, 0.09 * k, 0.5 * k, 8), [x, y + 0.25 * k, z])

/** A mountain: a cone with rocky ledges, a snow cap whose edge runs down in tongues, and (if wanted) pines round its foot.
 * snow: how far up the snow starts, from 0 (foot) to 1 (top). */
function Peak({ r, h, c, rock, snowColor = '#FFFFFF', snow, pines = 0, seed = 0 }: { r: number; h: number; c: string; rock: string; snowColor?: string; snow: number; pines?: number; seed?: number }) {
  const [tongues, rocks, needles, trunks] = useMemo(() => {
    const ys = snow * h, tilt = Math.atan(r / h)
    const surface = (y: number) => r * (1 - y / h)
    const t = Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2 + rnd(seed + i) * 0.3, L = h * (0.06 + rnd(seed + i + 40) * 0.1)
      const yc = ys - (L / 2) * Math.cos(tilt)
      const g = at(new ConeGeometry(r * 0.09, L, 8), [0, 0, 0], [Math.PI, 0, 0], [1, 1, 0.35])
      at(g, [0, 0, 0], [-tilt, 0, 0])
      at(g, [0, yc, surface(yc) + 0.02])
      return at(g, [0, 0, 0], [0, a, 0])
    })
    const k = Array.from({ length: 10 }, (_, i) => {
      const a = rnd(seed + i * 7) * Math.PI * 2, y = h * (0.12 + rnd(seed + i * 11) * (snow - 0.2))
      return at(ball(1, [0, y, surface(y)], [r * 0.1, r * 0.035, r * 0.06], 10), [0, 0, 0], [0, a, 0])
    })
    const ring = Array.from({ length: pines }, (_, i) => {
      const a = (i / Math.max(1, pines)) * Math.PI * 2 + rnd(seed + i * 5) * 0.4, y = 0.2 + rnd(seed + i * 9) * 1.4, d = surface(y) + 0.25
      return [Math.cos(a) * d, y, Math.sin(a) * d, 0.8 + rnd(seed + i * 13) * 0.5] as const
    })
    return [merge(t), merge(k), pines ? merge(ring.flatMap(([x, y, z, s]) => PINE(x, y, z, s))) : null, pines ? merge(ring.map(([x, y, z, s]) => PINE_TRUNK(x, y, z, s))) : null]
  }, [r, h, snow, pines, seed])
  return (
    <group>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow><coneGeometry args={[r, h, 64]} /><meshStandardMaterial color={c} roughness={0.95} /></mesh>
      <mesh position={[0, h * snow + (h * (1 - snow)) / 2, 0]}><coneGeometry args={[r * (1 - snow) * 1.005, h * (1 - snow), 64]} /><meshStandardMaterial color={snowColor} roughness={0.7} /></mesh>
      <Part geo={tongues} c={snowColor} rough={0.7} shadow={false} />
      <Part geo={rocks} c={rock} rough={1} />
      {needles && trunks && <><Part geo={needles} c="#2F6B3A" rough={0.9} /><Part geo={trunks} c="#5E4630" /></>}
    </group>
  )
}

/** Fog puffs: [x, y, z, size, opacity, speed]. A thick layer lies on the water, thinner wisps sit higher up. */
const FOG: [number, number, number, number, number, number][] = Array.from({ length: 44 }, (_, i) => {
  const layer = i < 22 ? 0 : i < 36 ? 1 : 2
  const r = (n: number) => (Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1
  const a = Math.abs(r(1)), b = Math.abs(r(2)), c = Math.abs(r(3))
  return [-7 + a * 14, [0.35, 1.1, 2][layer] + b * 0.4, -3 + c * 6, [3.4, 2.8, 2][layer] + b * 1,
    [0.85, 0.7, 0.45][layer], 0.012 + c * 0.012]
})

/** A soft round puff: white in the middle, fading to nothing at the edge. Made once and shared. */
let fogTexture: CanvasTexture | null = null
function puffTexture() {
  if (fogTexture) return fogTexture
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.5, 'rgba(255,255,255,0.85)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  fogTexture = new CanvasTexture(c)
  return fogTexture
}

/** Fog in the early-morning harbour: soft puffs that always face the camera, so the fog looks thick from every side. */
function FogPuffs({ banks }: { banks: RefObject<(Sprite | null)[]> }) {
  const map = useMemo(puffTexture, [])
  return (
    <>
      {FOG.map(([x, y, z, size, alpha], i) => (
        <sprite key={i} ref={(m) => { banks.current[i] = m }} position={[x, y, z]} scale={[size * 1.5, size, 1]} renderOrder={2}>
          <spriteMaterial map={map} color={i % 3 === 0 ? '#F7EFE6' : '#F3F6F8'} transparent opacity={alpha} depthWrite={false} />
        </sprite>
      ))}
    </>
  )
}

/** Rocks round the lighthouse's foot, and the posts of its balcony rail. */
const LH_ROCKS = once(() => merge(Array.from({ length: 9 }, (_, i) => {
  const a = (i / 9) * Math.PI * 2
  return ball(0.3 + rnd(i) * 0.2, [Math.cos(a) * 0.75, 0.05, Math.sin(a) * 0.75], [1, 0.6, 0.9], 12)
})))
const LH_RAIL = once(() => merge([
  at(new TorusGeometry(0.62, 0.025, 6, 48), [0, 4.38, 0], [Math.PI / 2, 0, 0]),
  ...Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return box([0.03, 0.32, 0.03], [Math.cos(a) * 0.62, 4.22, Math.sin(a) * 0.62]) }),
  ...Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2; return box([0.04, 0.55, 0.04], [Math.cos(a) * 0.31, 4.38, Math.sin(a) * 0.31]) }),
]))

/** A lighthouse on rocks: red and white rings, a door and small windows, a balcony with a rail, a glass lamp room and a red roof. */
function Lighthouse() {
  return (
    <group>
      <Part geo={LH_ROCKS()} c="#8A8A84" rough={1} />
      {[0, 1, 2, 3].map((i) => <Rod key={i} p={[0, 0.5 + i, 0]} h={1} r={0.5 - i * 0.06} r2={0.56 - i * 0.06} c={i % 2 ? '#E6261F' : '#FFFFFF'} />)}
      <B s={[0.32, 0.6, 0.12]} p={[0, 0, 0.5]} c="#3A4A5E" />
      {[[1.6, 0.46], [2.6, 0.4]].map(([y, z]) => <B key={y} s={[0.15, 0.24, 0.06]} p={[0, y, z]} c="#2B3A4E" />)}
      <mesh position={[0, 4.04, 0]} castShadow><cylinderGeometry args={[0.66, 0.6, 0.1, 40]} /><meshStandardMaterial color="#3A3F4A" /></mesh>
      <mesh position={[0, 4.38, 0]}><cylinderGeometry args={[0.31, 0.31, 0.55, 32, 1, true]} /><meshStandardMaterial color="#FFF4C2" transparent opacity={0.55} side={2} emissive="#FFD966" emissiveIntensity={0.5} /></mesh>
      <mesh position={[0, 4.38, 0]}><sphereGeometry args={[0.16, 20, 14]} /><meshStandardMaterial color="#FFF1A0" emissive="#FFC24A" emissiveIntensity={1.2} /></mesh>
      <Part geo={LH_RAIL()} c="#2B2F38" />
      <Point p={[0, 4.88, 0]} h={0.45} r={0.42} c="#B8322A" />
      <mesh position={[0, 5.15, 0]}><sphereGeometry args={[0.07, 12, 8]} /><meshStandardMaterial color="#2B2F38" /></mesh>
    </group>
  )
}

/** A small sailing boat: a hull with a wooden deck, a cabin with windows, a mast with a boom, a sail and a flag, and a ring of foam. */
function Boat({ hull }: { hull: string }) {
  return (
    <group>
      <Egg s={[1.2, 0.35, 0.45]} c={hull} />
      <mesh position={[0, 0.05, 0]} scale={[1.08, 0.05, 0.38]}><sphereGeometry args={[1, 32, 12]} /><meshStandardMaterial color="#D9B98A" /></mesh>
      <B s={[0.5, 0.3, 0.36]} p={[-0.38, 0.06, 0]} c="#FFFFFF" />
      <B s={[0.36, 0.1, 0.38]} p={[-0.38, 0.2, 0]} c="#2F6FA8" />
      <B s={[0.56, 0.05, 0.42]} p={[-0.38, 0.36, 0]} c={hull} />
      <Rod p={[0, 1.1, 0]} h={1.8} r={0.04} c="#6B4A2A" />
      <Rod p={[0.4, 0.5, 0]} h={0.8} r={0.025} c="#6B4A2A" rz={Math.PI / 2} />
      <mesh position={[0.4, 1.1, 0]}><coneGeometry args={[0.6, 1.5, 3]} /><meshStandardMaterial color="#FFF8E7" side={2} /></mesh>
      <B s={[0.26, 0.15, 0.02]} p={[0.14, 1.92, 0]} c="#FFD23F" />
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.12, 0]} scale={[1.5, 0.75, 1]}><ringGeometry args={[1.05, 1.2, 48]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.55} /></mesh>
    </group>
  )
}

/** A beach umbrella over a striped towel, a sandcastle with a bucket, and shells. */
const CASTLE = once(() => merge([
  at(new CylinderGeometry(0.4, 0.45, 0.35, 24), [0, 0.17, 0]),
  ...[[0.3, 0.3], [-0.3, 0.3], [0.3, -0.3], [-0.3, -0.3]].flatMap(([x, z]) => [at(new CylinderGeometry(0.1, 0.11, 0.5, 14), [x, 0.25, z]), at(new ConeGeometry(0.12, 0.18, 14), [x, 0.59, z])]),
]))
const SHELLS = once(() => merge(Array.from({ length: 10 }, (_, i) => at(new SphereGeometry(0.07, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), [Math.sin(i * 2.4) * 1.1, 0, Math.cos(i * 1.7) * 2.6], [0, i, 0], [1, 0.5, 0.8]))))
function BeachThings() {
  return (
    <group>
      <Rod p={[0, 0.8, 0]} h={1.6} r={0.03} c="#EDEDED" rz={0.12} />
      <mesh position={[-0.1, 1.6, 0]} rotation-z={0.12} castShadow><coneGeometry args={[0.95, 0.4, 16]} /><meshStandardMaterial color="#E6261F" side={2} /></mesh>
      <mesh position={[-0.13, 1.74, 0]} rotation-z={0.12}><coneGeometry args={[0.48, 0.2, 16]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
      <B s={[0.6, 0.02, 1.1]} p={[-0.6, 0.02, 0.4]} c="#2F8FDB" />
      {[-0.2, 0.15, 0.5, 0.85].map((z) => <B key={z} s={[0.61, 0.025, 0.12]} p={[-0.6, 0.02, z]} c="#FFFFFF" />)}
      <group position={[0.3, 0, -1.6]}><Part geo={CASTLE()} c="#E0C27F" rough={1} /></group>
      <mesh position={[0.9, 0.15, -1.2]} castShadow><cylinderGeometry args={[0.16, 0.12, 0.3, 16]} /><meshStandardMaterial color="#FFD23F" /></mesh>
      <Part geo={SHELLS()} c="#F7C9C0" shadow={false} />
    </group>
  )
}

/** Birds gliding over the sea: a body and two wings that flap now and then. */
function Bird({ bird, i }: { bird: (g: Group | null) => void; i: number }) {
  return (
    <group ref={bird}>
      <mesh scale={[0.3, 0.09, 0.09]} raycast={no}><sphereGeometry args={[1, 16, 10]} /><meshStandardMaterial color={i % 2 ? '#FFFFFF' : '#E8EEF5'} /></mesh>
      <mesh position={[0.3, 0.02, 0]} rotation-z={-Math.PI / 2} raycast={no}><coneGeometry args={[0.03, 0.1, 8]} /><meshStandardMaterial color="#F2A93B" /></mesh>
      {[1, -1].map((side) => (
        <group key={side} name="wing" scale={[1, 1, side]}>
          <mesh position={[0, 0, 0.28]} raycast={no}><boxGeometry args={[0.2, 0.015, 0.5]} /><meshStandardMaterial color="#F4F6F8" /></mesh>
          <mesh position={[-0.04, 0, 0.5]} raycast={no}><boxGeometry args={[0.12, 0.016, 0.08]} /><meshStandardMaterial color="#3A3F4A" /></mesh>
        </group>
      ))}
    </group>
  )
}

/** A small red car: body and cabin with window posts, bumpers, lights, a grille, mirrors, a door line, and wheels with silver hubs. */
function Car() {
  return (
    <group>
      <B s={[2.2, 0.55, 1.1]} p={[0, 0.3, 0]} c="#E8503A" />
      <B s={[1.2, 0.45, 1]} p={[-0.1, 0.85, 0]} c="#E8503A" />
      <B s={[1.05, 0.34, 1.02]} p={[-0.1, 0.9, 0]} c="#BFE6FA" />
      <B s={[0.08, 0.36, 1.04]} p={[-0.1, 0.89, 0]} c="#E8503A" />
      <B s={[1.25, 0.05, 1.04]} p={[-0.1, 1.29, 0]} c="#D8432F" />
      <B s={[0.02, 0.45, 1.12]} p={[0.3, 0.33, 0]} c="#B83A2A" />
      {[1, -1].map((x) => <B key={x} s={[0.12, 0.18, 1.14]} p={[x * 1.12, 0.26, 0]} c="#4A4F58" />)}
      <B s={[0.04, 0.14, 0.42]} p={[1.11, 0.5, 0]} c="#2B2F38" />
      {[0.36, -0.36].map((z) => <B key={`h${z}`} s={[0.04, 0.12, 0.22]} p={[1.11, 0.62, z]} c="#FFF1A0" glow="#FFD966" />)}
      {[0.38, -0.38].map((z) => <B key={`t${z}`} s={[0.04, 0.12, 0.2]} p={[-1.11, 0.62, z]} c="#E6261F" glow="#B8322A" />)}
      {[0.58, -0.58].map((z) => <B key={`m${z}`} s={[0.08, 0.08, 0.1]} p={[0.48, 0.86, z]} c="#E8503A" />)}
      {[[-0.7, 0.55], [0.7, 0.55], [-0.7, -0.55], [0.7, -0.55]].map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, 0.24, z]} rotation-x={Math.PI / 2}>
          <mesh castShadow><cylinderGeometry args={[0.24, 0.24, 0.14, 28]} /><meshStandardMaterial color="#222222" /></mesh>
          <mesh><cylinderGeometry args={[0.12, 0.12, 0.16, 20]} /><meshStandardMaterial color="#C9CED6" metalness={0.5} roughness={0.35} /></mesh>
        </group>
      ))}
    </group>
  )
}
/** The road's white edge lines and the dashes in its middle, clear of the car. */
const ROAD_LINES = once(() => merge([
  ...[0.72, -0.72].map((z) => box([5.2, 0.01, 0.06], [0, 0.065, z])),
  ...[-2.4, -1.7, 1.7, 2.4].map((x) => box([0.4, 0.01, 0.07], [x, 0.065, 0])),
]))

/** A street lamp: a heavy foot, a pole, an arm, and a lamp under a shade that glows at night. */
function Lamp() {
  return (
    <group>
      <mesh position={[0, 0.1, 0]} castShadow><cylinderGeometry args={[0.13, 0.17, 0.2, 20]} /><meshStandardMaterial color="#2B2F38" /></mesh>
      <Rod p={[0, 1.2, 0]} h={2.4} r={0.05} r2={0.07} c="#3A3F4A" />
      <Rod p={[0.22, 2.38, 0]} h={0.5} r={0.03} c="#3A3F4A" rz={Math.PI / 2} />
      <mesh position={[0.45, 2.33, 0]}><coneGeometry args={[0.2, 0.18, 20, 1, true]} /><meshStandardMaterial color="#2B2F38" side={2} /></mesh>
      <mesh position={[0.45, 2.24, 0]}><sphereGeometry args={[0.12, 16, 12]} /><meshStandardMaterial color="#FFE7A0" emissive="#FFC24A" emissiveIntensity={1.4} /></mesh>
    </group>
  )
}

/** Small things on the land that are not topics: stones and reeds along the river's banks, gentle waves on the sea, stars. */
const RIVER_STONES = once(() => merge(Array.from({ length: 34 }, (_, i) => {
  let x = -10 + rnd(i) * 24
  if (Math.abs(x + 2) < 1.1) x += 2.4
  const z = 4.5 + (i % 2 ? 0.86 : -0.86) + (rnd(i + 70) - 0.5) * 0.2
  return ball(0.1 + rnd(i + 30) * 0.1, [x, 0.03, z], [1, 0.5, 0.8], 10)
})))
const REED_SPOTS = Array.from({ length: 9 }, (_, i) => [-9 + i * 2.7 + (i > 2 ? 0.8 : 0), 4.5 + (i % 2 ? 1.0 : -1.0)] as const)
const REEDS = once(() => merge(REED_SPOTS.flatMap(([x, z], i) => [0, 1, 2, 3].map((j) => at(new CylinderGeometry(0.015, 0.02, 0.8 + rnd(i * 4 + j) * 0.3, 5), [x + (j - 1.5) * 0.09, 0.4, z + (rnd(i + j) - 0.5) * 0.15], [0, 0, (j - 1.5) * 0.08])))))
const CATTAILS = once(() => merge(REED_SPOTS.flatMap(([x, z], i) => [0, 2].map((j) => ball(1, [x + (j - 1.5) * 0.09 + (j - 1.5) * 0.06, 0.85 + rnd(i * 4 + j) * 0.3, z + (rnd(i + j) - 0.5) * 0.15], [0.04, 0.12, 0.04], 10)))))
const WAVES = once(() => merge(Array.from({ length: 26 }, (_, i) => {
  const x = -33 + rnd(i * 3) * 21, z = -1 + rnd(i * 5) * 9.5
  return at(new TorusGeometry(0.5 + rnd(i) * 0.5, 0.035, 4, 24, Math.PI * 0.55), [x, 0.05, z], [-Math.PI / 2, 0, 0.9 + rnd(i * 7)])
})))
const STARS = once(() => merge(Array.from({ length: 40 }, (_, i) => ball(0.1 + (i % 3) * 0.05, [21 + ((i * 37) % 26), 8 + ((i * 53) % 26), -38], 1, 8))))
const BRIDGE = once(() => merge([
  ...[-1.25, 1.25].flatMap((z) => [-0.7, 0, 0.7].map((x) => box([0.12, 0.45, 0.12], [x, 0.72, z]))),
  ...[0.6, -0.6].map((x) => at(new TorusGeometry(1.1, 0.12, 8, 32, Math.PI), [x, 0.3, 0], [0, Math.PI / 2, 0], [1, 0.3, 1])),
]))
// The typhoon, seen from the side and a little above: a tall wall of cloud (the eyewall) round a clear eye, and four
// rain bands that spiral in to it. Going out along a band you turn clockwise, so the bands wind in anticlockwise, as
// in the north. The bands are white on top and grey underneath, rain falls from them, and the sea below is rough.
const TY_ARMS = 4, TY_PUFFS = 26
/** Where each puff of a rain band sits: [x, y, z, radius]. Inner puffs are higher and bigger. */
const TY_BAND: [number, number, number, number][] = Array.from({ length: TY_ARMS }, (_, arm) => Array.from({ length: TY_PUFFS }, (_, j) => {
  const a = arm * ((Math.PI * 2) / TY_ARMS) + j * 0.15, k = arm * TY_PUFFS + j
  // Near the eye a band is two or three puffs wide; out at its end it thins to one. Sizes and places vary a little.
  const rows = j < 10 ? [-0.45, 0, 0.45] : j < 18 ? [-0.25, 0.25] : [0]
  return rows.map((d, n) => {
    const r = 2.5 + j * 0.2 + d + (rnd(k * 5 + n) - 0.5) * 0.25
    const s = (1.05 - j * 0.022) * (d === 0 ? 1 : 0.8) * (0.8 + rnd(k * 7 + n) * 0.4)
    return [Math.cos(a) * r, 1.9 - j * 0.045 + (rnd(k * 3 + n) - 0.5) * 0.3, Math.sin(a) * r, s] as [number, number, number, number]
  })
}).flat()).flat()
/** The eyewall: three rings of puffs, one above the other, round the eye. */
const TY_WALL = once(() => merge([0.6, 1.4, 2.2, 2.9].flatMap((y, k) => Array.from({ length: 22 }, (_, i) => {
  const a = (i / 22) * Math.PI * 2 + k * 0.15, r = 1.8 + k * 0.12
  return ball(0.78 - k * 0.06, [Math.cos(a) * r, y, Math.sin(a) * r], [1, 0.85, 1], 11)
}))))
const TY_TOPS = once(() => merge(TY_BAND.map(([x, y, z, r]) => ball(r, [x, y, z], [1, 0.62, 1], 11))))
const TY_BASES = once(() => merge(TY_BAND.map(([x, y, z, r]) => ball(r * 0.95, [x, y - r * 0.4, z], [1.1, 0.3, 1.1], 10))))
/** Rain: thin grey streaks from under the bands and the eyewall down to the sea. */
const TY_RAIN = once(() => merge([
  ...TY_BAND.filter((_, i) => i % 4 === 0).flatMap(([x, y, z, r], i) => [-0.35, 0, 0.35].map((d, j) => {
    const h = y - r * 0.5
    return box([0.035, h, 0.035], [x + d * r, h / 2, z + (rnd(i * 3 + j) - 0.5) * r * 0.6])
  })),
  ...Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2, r = 1.9 + rnd(i + 90) * 0.5
    return box([0.035, 0.6, 0.035], [Math.cos(a) * r, 0.3, Math.sin(a) * r])
  }),
]))
/** White caps on the rough sea under the storm. */
const TY_WAVES = once(() => merge(Array.from({ length: 34 }, (_, i) => {
  const a = rnd(i * 3 + 5) * Math.PI * 2, r = 2.6 + rnd(i * 7 + 1) * 4.6
  return at(new TorusGeometry(0.35 + rnd(i) * 0.3, 0.05, 4, 16, Math.PI * 0.6), [Math.cos(a) * r, 0.06, Math.sin(a) * r], [-Math.PI / 2, 0, a + 1.2])
})))
/** The wind turbine's blade: wide near the hub and thin at the tip, with a red tip. */
const BLADE = once(() => merge([at(new ConeGeometry(0.24, 2.5, 20), [0, 1.3, 0], [0, 0.35, 0], [1, 1, 0.28])]))

/** A raindrop as it really falls, seen from the side: round on top, flattened underneath by the air, like a bun. */
const BUN = once(() => new LatheGeometry([[0, -0.32], [0.3, -0.33], [0.46, -0.27], [0.5, -0.12], [0.46, 0.08], [0.33, 0.25], [0.16, 0.33], [0, 0.35]].map(([x, y]) => new Vector2(x, y)), 32))
/** A very big drop just before it breaks: blown into an open bag, thin at the top, with a thick rim at the bottom. */
const BAG = once(() => new LatheGeometry([[0.05, 0.45], [0.3, 0.42], [0.55, 0.25], [0.68, 0], [0.66, -0.18], [0.58, -0.24], [0.6, -0.14], [0.6, 0], [0.5, 0.2], [0.28, 0.36], [0.05, 0.4]].map(([x, y]) => new Vector2(x, y)), 32))
/** The small round drop and the bits the big drop breaks into, in one shape. */
const DROPLETS = once(() => merge([ball(0.24, [-1.35, 0, 0.3], 1, 24), ...([[-0.45, -0.6], [0.1, -0.75], [0.5, -0.55]] as const).map(([x, y]) => ball(0.09, [1.35 + x * 0.75, 0.1 + y * 0.75, 0.4], 1, 12))]))
/** Cirrus: thin, high wisps of ice, combed out by the wind. */
const CIRRUS = once(() => merge(Array.from({ length: 6 }, (_, i) => ball(1, [(i % 3) * 2.6 - 2.6 + (i > 2 ? 1.2 : 0), i > 2 ? -0.7 : 0, 0], [1.5, 0.1, 0.5], 18))))
/** Stratus: one low, flat, grey blanket of cloud. */
const STRATUS = once(() => merge(Array.from({ length: 7 }, (_, i) => ball(1, [i * 1.25 - 3.75, (rnd(i + 40) - 0.5) * 0.12, (rnd(i + 50) - 0.5) * 0.6], [1.1, 0.32, 1.2], 20))))
/** Cumulonimbus: a tall tower of cloud on a dark, puffy base, with a flat anvil spreading out at the top. */
const CB_BODY = once(() => merge([3.4, 4.5, 5.6, 6.7, 7.8, 8.8].flatMap((y, i) => [
  ball(1.75 - i * 0.07, [0, y, 0], 1, 20),
  ball(1.15 - i * 0.04, [-1.15, y + 0.4, 0.3 * (i % 2 ? 1 : -1)], 1, 16),
  ball(1.15 - i * 0.04, [1.15, y + 0.1, -0.3 * (i % 2 ? 1 : -1)], 1, 16),
])))
const CB_BASE = once(() => merge(([[-1.6, 2.3, 0, 1.25], [0, 2.1, 0.3, 1.5], [1.6, 2.3, -0.1, 1.25]] as const).map(([x, y, z, r]) => ball(r, [x, y, z], [1, 0.7, 1], 18))))
const CB_ANVIL = once(() => merge([ball(1, [1, 10.2, 0], [4.2, 0.55, 1.9], 28), ball(1, [-0.6, 10.4, 0.2], [1.6, 0.5, 1.3], 20), ball(1, [2.6, 10.1, -0.2], [1.8, 0.45, 1.2], 20)]))
/** The cold air from the continent: three streams in from the right, falling over the snowy peaks (in the spot's space). */
const COLD_PATH = new CatmullRomCurve3([[12, 2.5, -2], [6, 1.6, -1], [0, 0, 0], [-5, -2, 2], [-8.5, -4, 4]].map(([x, y, z]) => new Vector3(x, y, z)))
const COLD_AIR = once(() => merge(([[0, 0, 0, 0.42], [0, 1.1, -0.8, 0.26], [0.4, -0.95, 0.8, 0.26]] as const).map(([dx, dy, dz, r]) =>
  at(new TubeGeometry(COLD_PATH, 48, r, 10, false), [dx, dy, dz]))))
/** Bits of cold air pointing the way it blows: little cones along the middle stream. */
const COLD_ARROWS = once(() => merge([0.2, 0.42, 0.64, 0.86].map((k) => {
  const p = COLD_PATH.getPointAt(k), d = COLD_PATH.getTangentAt(k)
  const g = new ConeGeometry(0.42, 0.9, 12).rotateZ(-Math.PI / 2)
  g.applyMatrix4(_m.compose(p, _q.setFromUnitVectors(new Vector3(1, 0, 0), d), new Vector3(1, 1, 1)))
  return g
})))

/** A zig-zag lightning bolt from the bottom of the storm cloud down to the lone tree in the field. */
const BOLT: [number, number][] = [[0, 0], [-0.8, -1.5], [0.3, -2.2], [-0.6, -3.8], [0.6, -4.6], [-0.4, -6.1], [0.3, -7], [0, -8.4]]

/** The tornado's column, from the ground up: height, bottom and top radius, sideways bend. */
const TWIST: [number, number, number, number][] = Array.from({ length: 16 }, (_, i) => {
  const r = (k: number) => 0.3 + (k / 16) ** 1.8 * 2.1
  return [0.5 + i * 0.85, r(i), r(i + 1), Math.sin(i * 0.35) * 0.5]
})

/** One six-armed snowflake, flat in its own x-y plane: three crossing bars, and two side branches on every arm. */
function useFlake() {
  return useMemo(() => {
    const parts: BoxGeometry[] = []
    for (let k = 0; k < 3; k++) parts.push(new BoxGeometry(1.2, 0.09, 0.04).rotateZ((k * Math.PI) / 3))
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3
      for (const side of [1, -1]) {
        const b = new BoxGeometry(0.26, 0.06, 0.04).translate(0.11, 0, 0).rotateZ(side * (Math.PI / 3))
        parts.push(b.translate(0.33, 0, 0).rotateZ(a))
      }
    }
    return mergeGeometries(parts)
  }, [])
}

/** Hailstones falling from the storm cloud: x and z, start delay. The car is between x -1.1 and 1.1. */
const HAIL: [number, number, number][] = [[-2, 0.3, 0], [-1.4, -0.2, 0.31], [-0.7, 0.2, 0.62], [-0.1, -0.1, 0.17], [0.5, 0.25, 0.48], [0.9, -0.3, 0.79], [1.6, 0.1, 0.27], [2.1, -0.2, 0.58], [-0.3, 0.4, 0.9], [0.2, -0.4, 0.4]]
/** How high (inside the hail spot) the hailstones start: the bottom of the storm cloud. */
const HAIL_TOP = 8.8

/** The four seasons for the tree on the hill: blossom, summer leaves, autumn leaves, snow. */
const SEASONS = ['#F7A8C8', '#3F9A3E', '#E8892B', '#F4F8FF']

/** The farm under the storm: rows of crops and of earth, hay bales, and a fence round the field. */
const ROWS = (green: boolean) => merge(Array.from({ length: 13 }, (_, i) => i).filter((i) => (i % 2 === 0) === green).map((i) =>
  box([9.5, green ? 0.12 : 0.04, 0.42], [15.25, green ? 0.06 : 0.02, -6.6 + i * 0.5])))
const CROPS = once(() => ROWS(true)), FURROWS = once(() => ROWS(false))
const HAY = once(() => merge([[11.2, -0.9], [12.4, -0.6], [19.6, -7.4]].map(([x, z]) => at(new CylinderGeometry(0.42, 0.42, 0.6, 24), [x, 0.42, z], [Math.PI / 2, 0, 0.3]))))
const FARM_FENCE = once(() => merge([
  ...Array.from({ length: 12 }, (_, i) => box([0.1, 0.6, 0.1], [10.3 + i * 0.9, 0.3, -7.3])),
  ...[0.22, 0.45].map((y) => box([10, 0.06, 0.05], [15.25, y, -7.3])),
]))

/** A red barn with white trim, a two-slope roof and big doors, and a silo with a round top. */
function Barn() {
  return (
    <group>
      <B s={[3, 2, 2.4]} c="#B8322A" />
      {/* a pointed roof: two sloping boards meeting at a ridge from front to back, over a red gable end that faces you */}
      {[1, -1].map((side) => (
        <mesh key={side} position={[side * 0.8, 2.5, 0]} rotation-z={-side * 0.62} castShadow><boxGeometry args={[1.85, 0.1, 2.7]} /><meshStandardMaterial color="#5A4A44" roughness={0.8} /></mesh>
      ))}
      <mesh position={[0, 2.333, 0]} rotation-x={Math.PI / 2} scale={[1, 1, 0.385]}><cylinderGeometry args={[1.732, 1.732, 2.36, 3, 1, false, Math.PI]} /><meshStandardMaterial color="#B8322A" /></mesh>
      <B s={[1.2, 1.4, 0.06]} p={[0, 0, 1.21]} c="#8E2420" />
      {[0.7, -0.7].map((y) => <B key={y} s={[1.5, 0.08, 0.07]} p={[0, 0.7 + y * 0.6, 1.24]} c="#FFFFFF" />)}
      {[-0.65, 0, 0.65].map((x) => <B key={x} s={[0.08, 1.45, 0.07]} p={[x, 0, 1.24]} c="#FFFFFF" />)}
      <B s={[0.5, 0.45, 0.06]} p={[0, 2.05, 1.2]} c="#FFFFFF" />
      <group position={[2.1, 0, -0.3]}>
        <Rod p={[0, 1.6, 0]} h={3.2} r={0.65} c="#C9CED6" />
        <mesh position={[0, 3.2, 0]} castShadow><sphereGeometry args={[0.65, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#8E959E" /></mesh>
        {[0.8, 1.6, 2.4].map((y) => <mesh key={y} position={[0, y, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.66, 0.03, 6, 40]} /><meshStandardMaterial color="#8E959E" /></mesh>)}
      </group>
    </group>
  )
}

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const drops = useRef<(Mesh | null)[]>([])
  const steam = useRef<(Mesh | null)[]>([])
  const drift = useRef<Group>(null)
  const bolt = useRef<Group>(null)
  const flash = useRef<MeshBasicMaterial>(null)
  const storm = useRef<Group>(null)
  const twister = useRef<Group>(null)
  const twirl = useRef<Group>(null)
  const debris = useRef<(Mesh | null)[]>([])
  const leaves = useRef<(MeshStandardMaterial | null)[]>([])
  const snow = useRef<Group>(null)
  const curtains = useRef<(Group | null)[]>([])
  const boats = useRef<(Group | null)[]>([])
  const river = useRef<(Mesh | null)[]>([])
  const blades = useRef<Group>(null)
  const sock = useRef<Group>(null)
  const gusts = useRef<(Mesh | null)[]>([])
  const banks = useRef<(Sprite | null)[]>([])
  const hail = useRef<(Mesh | null)[]>([])
  const flakes = useRef<(Mesh | null)[]>([])
  const birds = useRef<(Group | null)[]>([])
  const waves = useRef<Mesh>(null)
  const coldFlakes = useRef<(Mesh | null)[]>([])
  const wobble = useRef<Mesh>(null)
  const scatter = useRef<(Mesh | null)[]>([])
  const time = useRef(2)
  const tint = useMemo(() => new Color(), [])
  const curtain = useCurtain()
  const flake = useFlake()

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    // Rain falls from the rain cloud over the coast; water rises from the sea as invisible vapour and drifts to the cloud.
    drops.current.forEach((m, i) => {
      if (!m) return
      const k = (t * 0.7 + i * 0.137) % 1
      m.position.set(-1.8 + (i % 7) * 0.6, -0.8 - k * 10.8, -0.4 + (i % 3) * 0.4)
      m.visible = !still || i % 2 === 0
    })
    steam.current.forEach((m, i) => {
      if (!m) return
      const k = (t * 0.22 + i / steam.current.length) % 1
      m.position.set(-21 + (i % 3) * 2.2 + k * 6, 0.6 + k * 10, -4 - (i % 2) * 2)
      m.scale.setScalar(0.25 + k * 0.35)
      ;(m.material as MeshBasicMaterial).opacity = still ? 0.3 : 0.5 * Math.sin(k * Math.PI)
    })
    // Fluffy clouds drift a little to and fro.
    if (drift.current) drift.current.position.x = still ? 0 : Math.sin(t * 0.15) * 1.5
    // The storm flashes about every five seconds, for a short moment: the bolt shows, and the cloud lights up.
    const on = !still && (t % 5) > 4.55 && (t % 5) < 4.8
    if (bolt.current) bolt.current.visible = on
    if (flash.current) flash.current.opacity = on ? 0.45 : 0
    // The typhoon turns slowly; in the north its arms turn anticlockwise seen from above.
    if (storm.current) storm.current.rotation.y = t * 0.35
    // The tornado spins fast and sways a little; dust and bits whirl round its foot.
    if (twirl.current) twirl.current.rotation.y = t * 2.4
    if (twister.current) twister.current.rotation.z = still ? 0 : Math.sin(t * 0.7) * 0.05
    debris.current.forEach((m, i) => {
      if (!m) return
      const a = t * 3 + i * 1.3, r = 1.1 + (i % 3) * 0.35
      m.position.set(Math.cos(a) * r, 0.4 + (i % 4) * 0.45 + Math.sin(t * 2 + i) * 0.2, Math.sin(a) * r)
      m.rotation.set(a, a * 0.7, 0)
    })
    // The tree in the town goes through the four seasons, about four seconds each.
    const k = still ? 1 : (t / 4) % 4
    const a = Math.floor(k), b = (a + 1) % 4, mix = Math.max(0, (k - a - 0.75) / 0.25)
    tint.set(SEASONS[a]).lerp(new Color(SEASONS[b]), mix)
    leaves.current.forEach((m) => m?.color.copy(tint))
    if (snow.current) snow.current.visible = (a === 3 && mix < 0.5) || (a === 2 && mix > 0.5)
    // The aurora's curtains wave slowly.
    curtains.current.forEach((g, i) => {
      if (!g) return
      g.position.x = (still ? 0 : Math.sin(t * 0.3 + i * 2) * 0.8)
      g.scale.y = 1 + (still ? 0 : Math.sin(t * 0.7 + i * 1.3) * 0.12)
    })
    boats.current.forEach((g, i) => { if (g) g.rotation.z = still ? 0 : Math.sin(t * 1.4 + i * 2) * 0.08 })
    if (waves.current) waves.current.position.y = still ? 0 : Math.sin(t * 0.9) * 0.03
    // Sea birds glide in wide circles over the harbour and beat their wings now and then.
    birds.current.forEach((g, i) => {
      if (!g) return
      const r = 3 + i * 1.1, w = 0.22 - i * 0.02, a = t * w + i * 1.7
      g.position.set(-19 + Math.cos(a) * r, 10.5 + i * 0.6 + Math.sin(t * 0.5 + i) * 0.3, -5 + Math.sin(a) * r * 0.5)
      g.rotation.y = -a - Math.PI / 2
      const flap = still ? 0.15 : Math.sin(t * 6 + i) * (Math.sin(t * 0.7 + i) > 0.3 ? 0.5 : 0.08)
      g.children.forEach((c) => { if (c.name === 'wing') c.rotation.x = flap })
    })
    // The wind turbine turns, the windsock flutters, and leaves blow inland from the sea.
    if (blades.current) blades.current.rotation.z = -t * 1.6
    if (sock.current) sock.current.rotation.y = still ? 0 : Math.sin(t * 3) * 0.12
    gusts.current.forEach((m, i) => {
      if (!m) return
      const k = (t * 0.25 + i / gusts.current.length) % 1
      m.position.set(-4 + k * 9, 0.5 + (i % 3) * 0.7 + Math.sin(k * 9 + i) * 0.35, -0.6 + (i % 2) * 1.2)
      m.rotation.set(k * 12, k * 7, 0)
    })
    // Banks of fog drift slowly over the harbour.
    // Each puff drifts along, rises and sinks a little, and fades in and out at the ends of its path.
    banks.current.forEach((m, i) => {
      if (!m) return
      const [x0, y0, z, size, alpha, speed] = FOG[i]
      const k = still ? 0.5 : ((t * speed + (x0 + 7) / 14) % 1)
      m.position.set(-7 + k * 14, y0 + (still ? 0 : Math.sin(t * 0.4 + i) * 0.12), z)
      const grow = still ? 1 : 1 + Math.sin(t * 0.3 + i * 1.7) * 0.08
      m.scale.set(size * 1.5 * grow, size * grow, 1)
      ;(m.material as SpriteMaterial).opacity = alpha * Math.min(1, Math.sin(k * Math.PI) * 3)
    })
    // Hail falls from the storm cloud and bounces off the car roof or the field.
    hail.current.forEach((m, i) => {
      if (!m) return
      const [x, z, d] = HAIL[i]
      const floor = Math.abs(x) < 1.1 && Math.abs(z) < 0.6 ? 1.32 : 0.12
      const k = (t * 0.6 + d) % 1
      const y = k < 0.7 ? HAIL_TOP - (k / 0.7) ** 2 * (HAIL_TOP - floor) : floor + Math.sin(((k - 0.7) / 0.3) * Math.PI) * 0.45
      m.position.set(x + (k > 0.7 ? (k - 0.7) * (x > 0 ? 1 : -1) : 0), still ? floor : y, z)
    })
    // Big snowflakes fall slowly round the snowy peak, turning as they go.
    flakes.current.forEach((m, i) => {
      if (!m) return
      const k = (t * 0.06 + i / flakes.current.length) % 1
      m.position.set(Math.sin(i * 2.1) * 3.2 + Math.sin(t * 0.5 + i) * 0.4, 9.5 - k * 9, 2.4 + Math.cos(i * 1.7) * 0.8)
      m.rotation.set(Math.sin(t * 0.4 + i) * 0.5, t * 0.3 + i, 0)
    })
    river.current.forEach((m, i) => { if (m) m.position.x = 14 - ((t * 0.8 + i * 4.5) % 27) })
    // Snowflakes ride the cold air in from the continent.
    coldFlakes.current.forEach((m, i) => {
      if (!m) return
      const k = still ? 0.1 + i * 0.18 : (t * 0.05 + i / coldFlakes.current.length) % 1
      m.position.copy(COLD_PATH.getPointAt(k)).add(_v.set(Math.sin(i * 2.3) * 0.5, Math.cos(i * 1.7) * 0.6, 0.3))
      m.rotation.set(Math.sin(t * 0.4 + i) * 0.5, t * 0.6 + i, 0)
    })
    // The middle raindrop wobbles a little, as a falling drop does.
    const w = still ? 0 : Math.sin(t * 5)
    wobble.current?.scale.set(1 + w * 0.05, 1 - w * 0.07, 1 + w * 0.05)
    // Blue light bounces off the air in every direction round the setting sun's ray: blue sparks drift out and fade.
    scatter.current.forEach((m, i) => {
      if (!m) return
      const k = still ? 0.5 : (t * 0.2 + (i % 3) / 3) % 1, a = (i / scatter.current.length) * Math.PI * 2 + 0.3, r = 2.8 + k * 4
      m.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.6)
      ;(m.material as MeshBasicMaterial).opacity = still ? 0.8 : Math.sin(k * Math.PI) * 0.9
    })
  })

  const s = (id: string, where: V3, children: ReactNode) => (
    <Spot id={id} live={live.has(id)} at={where} spots={spots}>{children}</Spot>
  )

  return (
    <>
      <color attach="background" args={[DAY]} />
      <hemisphereLight args={['#FFFFFF', '#6F8F5E', 1.5]} />
      <directionalLight position={[-20, 26, 18]} intensity={2} castShadow shadow-mapSize={[4096, 4096]}
        shadow-camera-left={-40} shadow-camera-right={40} shadow-camera-top={26} shadow-camera-bottom={-16} />
      <Sky />

      {/* the sun on the day side, and the moon and stars on the night side */}
      <mesh position={[-30, 22, -30]}><sphereGeometry args={[2.4, 40, 28]} /><meshBasicMaterial color="#FFD23F" /></mesh>
      <mesh position={[-30, 22, -30.5]}><circleGeometry args={[3.6, 48]} /><meshBasicMaterial color="#FFE98A" transparent opacity={0.5} /></mesh>
      <group position={[32, 23, -30]}>
        <mesh><sphereGeometry args={[1.6, 40, 28]} /><meshBasicMaterial color="#FFF4C2" /></mesh>
        <mesh position={[0.7, 0.4, 0.6]}><sphereGeometry args={[1.45, 40, 28]} /><meshBasicMaterial color={NIGHT} /></mesh>
      </group>
      <mesh geometry={STARS()}><meshBasicMaterial color="#FFFFFF" /></mesh>

      {/* the land, left to right: the sea, the coast and harbour, the town, the farmland, and the high mountains in the night */}
      <mesh rotation-x={-Math.PI / 2} position={[-22, 0.02, -6]}><planeGeometry args={[24, 30]} /><meshStandardMaterial color="#3F8FD0" roughness={0.3} /></mesh>
      <mesh ref={waves} geometry={WAVES()}><meshBasicMaterial color="#FFFFFF" transparent opacity={0.6} /></mesh>
      <B s={[46, 0.6, 30]} p={[13, -0.6, -6]} c="#7CC35A" />
      <B s={[18, 0.6, 30]} p={[27, -0.55, -6]} c="#2F5A4A" />
      <B s={[24, 3, 30]} p={[-22, -3, -6]} c="#2B6FA8" />
      <B s={[46, 3, 30]} p={[13, -3.6, -6]} c="#9C7A52" />
      {/* a sandy beach with foam at the water's edge, beach things, and a lighthouse */}
      <mesh rotation-x={-Math.PI / 2} position={[-10, 0.04, -6]}><planeGeometry args={[3, 30]} /><meshStandardMaterial color="#EAD8A2" /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[-11.55, 0.045, -6]}><planeGeometry args={[0.3, 30]} /><meshBasicMaterial color="#F4FAFF" transparent opacity={0.85} /></mesh>
      <group position={[-9.4, 0.04, 1.4]}><BeachThings /></group>
      <group position={[-11, 0, 6]}><Lighthouse /></group>
      {/* a wooden pier where the boats tie up */}
      <group position={[-13.4, 0, 1.2]}>
        <B s={[3.6, 0.12, 0.9]} p={[0, 0.3, 0]} c="#A0704A" />
        {[-1.6, -0.5, 0.6, 1.6].flatMap((x) => [0.4, -0.4].map((z) => <Rod key={`${x}${z}`} p={[x, 0.2, z]} h={0.7} r={0.06} c="#6B4A2A" />))}
      </group>
      {/* two small boats on the sea */}
      {[[-17, 5], [-16.5, -1]].map(([x, z], i) => (
        <group key={x} ref={(g) => { boats.current[i] = g }} position={[x, 0.2, z]} rotation-y={i * 2.6}><Boat hull={i ? '#F4F4F4' : '#E6261F'} /></group>
      ))}
      {Array.from({ length: 5 }, (_, i) => <Bird key={i} i={i} bird={(g) => { birds.current[i] = g }} />)}

      {/* hills behind the town */}
      {([[-3, -16, 9, 5, '#6FB04E'], [9, -18, 11, 7, '#62A346'], [-8, -20, 8, 4, '#73B556']] as const).map(([x, z, w, h, c]) => (
        <mesh key={x} position={[x, 0, z]} scale={[w, h, 5]} receiveShadow><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={c} /></mesh>
      ))}

      {/* the river runs from the mountain, past the town, into the sea; stones and reeds on its banks, small ripples float down it */}
      <mesh rotation-x={-Math.PI / 2} position={[2, 0.025, 4.5]}><planeGeometry args={[26, 2.1]} /><meshStandardMaterial color="#B49A6A" /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[2, 0.03, 4.5]}><planeGeometry args={[26, 1.6]} /><meshStandardMaterial color="#58A8E8" roughness={0.3} /></mesh>
      <Part geo={RIVER_STONES()} c="#9A9890" rough={1} shadow={false} />
      <Part geo={REEDS()} c="#5E8F3A" shadow={false} />
      <Part geo={CATTAILS()} c="#6B4A2A" shadow={false} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} ref={(m) => { river.current[i] = m }} position={[0, 0.06, 4.5]} rotation-x={-Math.PI / 2}><planeGeometry args={[0.9, 0.12]} /><meshBasicMaterial color="#DDF1FF" /></mesh>
      ))}
      {/* a little stone bridge with arches over the river */}
      <group position={[-2, 0, 4.5]}>
        <B s={[1.6, 0.2, 2.6]} p={[0, 0.35, 0]} c="#A0704A" />
        {[-1.2, 1.2].map((z) => <B key={z} s={[1.6, 0.12, 0.12]} p={[0, 0.9, z]} c="#7A4B2A" />)}
        <Part geo={BRIDGE()} c="#9A958C" />
      </group>

      {/* the town in the middle of the day */}
      {([[-6, -2, '#FFF1D6', '#D9503F', 1, true], [-2.5, -4, '#FFE0B2', '#3F6FD9', 1.1, false], [1.5, -1.5, '#E8F4FF', '#E07A2B', 0.95, true], [-4, 1.5, '#F8D7E3', '#8E5BB5', 0.85, false], [5, -4.5, '#FFF8E7', '#2E8B6E', 1, false]] as const).map(([x, z, w, r, k, mail]) => (
        <group key={x} position={[x, 0, z]} rotation-y={x * 0.05}><House wall={w} roof={r} k={k} garden mail={mail} /></group>
      ))}
      {[[-8, -6], [3, -6.5], [-0.5, 1.8], [7.5, -2.5], [3.5, 2]].map(([x, z], i) => (
        <group key={`t${x}`} position={[x, 0, z]}><Tree k={0.8 + (i % 3) * 0.15} /></group>
      ))}
      {[-5.2, 3].map((x) => <group key={x} position={[x, 0, 3.1]}><Lamp /></group>)}

      {/* the farmland under the storm: a field, a barn and a silo, hay bales and a fence */}
      <Part geo={CROPS()} c="#6FAE3A" shadow={false} />
      <Part geo={FURROWS()} c="#8A6A44" shadow={false} />
      <Part geo={HAY()} c="#E2B84A" rough={1} />
      <Part geo={FARM_FENCE()} c="#8A6038" />
      <group position={[21.8, 0, -1.6]} rotation-y={-0.25}><Barn /></group>
      {/* one big thunderstorm over the farmland: a dark tower of cloud with a flat, spreading top like an anvil */}
      <group position={[15, 13.2, -7.5]}>
        <group scale={[1, 1, 1.6]}><Cloud c="#545E6E" k={1.7} /></group>
        <mesh position={[0.5, 2.8, 0]} castShadow><cylinderGeometry args={[3, 2.3, 2.8, 40]} /><meshStandardMaterial color="#5E6878" roughness={1} /></mesh>
        <mesh position={[1.4, 4.6, 0]} scale={[8, 0.9, 3.5]}><sphereGeometry args={[1, 48, 20]} /><meshStandardMaterial color="#6E7888" roughness={1} /></mesh>
        <mesh position={[0, -1.4, 0]} scale={[6, 1.1, 4]}><sphereGeometry args={[1, 32, 16]} /><meshBasicMaterial ref={flash} color="#FFF8C0" transparent opacity={0} depthWrite={false} /></mesh>
      </group>
      {/* the evening town and the night town, with lit windows and street lamps */}
      {([[25, -1, '#C9C3D8', '#5A4F8A', 0.9], [28.5, 1.5, '#D8D0C0', '#7A3F3F', 0.85], [31.5, -3, '#BFC9D8', '#3F5873', 0.9]] as const).map(([x, z, w, r, k]) => (
        <group key={x} position={[x, 0, z]}><House wall={w} roof={r} k={k} night /></group>
      ))}
      {[[24, -5], [33.5, 1], [27.5, -6.5]].map(([x, z]) => (
        <group key={`n${x}`} position={[x, 0, z]}><Tree c="#2E5E3A" k={0.9} /></group>
      ))}
      {[26.5, 31].map((x) => <group key={x} position={[x, 0, 3.4]}><Lamp /></group>)}

      {/* the green mountain where the river starts */}
      <group position={[2, 0, -12]}><Peak r={7} h={12} c="#5E8A55" rock="#7C8077" snow={0.664} pines={16} seed={3} /></group>

      {/* where rain comes from: the sea's water rises, makes a rain cloud over the coast, and rain falls back to the land and the river */}
      {s('water-cycle', [-10, 12, -8], <>
        <Cloud c="#C9D3DE" k={1.15} />
        {Array.from({ length: 21 }, (_, i) => (
          <mesh key={i} ref={(m) => { drops.current[i] = m }} scale={[0.5, 1, 0.5]}><sphereGeometry args={[0.13, 12, 10]} /><meshStandardMaterial color="#5AA9E6" /></mesh>
        ))}
      </>)}
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={`v${i}`} ref={(m) => { steam.current[i] = m }}><sphereGeometry args={[1, 20, 14]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.4} depthWrite={false} /></mesh>
      ))}

      {/* fluffy white clouds over the calm town: a heap of cumulus, and thin wisps of cirrus high up */}
      {s('clouds', [3, 15.8, -14], (
        <group ref={drift}>
          <Cloud k={1.2} />
          <group position={[-6.5, 2.5, -3]}><Cloud k={0.7} /></group>
          {[0, 1, 2, 3].map((i) => <mesh key={i} position={[-5 + i * 2.2 + (i % 2) * 0.8, 6 + (i % 2) * 0.7, -4]} rotation-z={0.12} scale={[1.8, 0.22, 0.9]}><sphereGeometry args={[1, 24, 12]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.7} /></mesh>)}
        </group>
      ))}

      {/* lightning from the storm: now and then a bolt flashes down to the lone tree in the field */}
      {s('lightning', [12, 0, -6.2], <>
        <Tree c="#3F8A3A" k={1.35} />
        <group ref={bolt} visible={false} position={[0, 11.3, 0.3]}>
          {BOLT.slice(1).map(([x, y], i) => {
            const [x0, y0] = BOLT[i], dx = x - x0, dy = y - y0, len = Math.hypot(dx, dy)
            return (
              <mesh key={i} position={[(x + x0) / 2, (y + y0) / 2, 0]} rotation-z={Math.atan2(dy, dx) - Math.PI / 2}>
                <boxGeometry args={[0.28, len + 0.1, 0.28]} /><meshBasicMaterial color="#FFF27A" />
              </mesh>
            )
          })}
        </group>
      </>)}

      {/* a tornado: a spinning column of air from the back of the storm down to the open fields, away from the houses */}
      {s('tornado', [19.5, 0, -11.5], (
        <group ref={twister}>
          <group ref={twirl}>
            {TWIST.map(([y, r0, r1, dx], i) => (
              <group key={i} position={[dx, y, 0]}>
                <mesh><cylinderGeometry args={[r1, r0, 0.9, 40, 1, true]} /><meshStandardMaterial color="#A3ACB3" transparent opacity={0.85} side={2} roughness={1} /></mesh>
                {/* streaks of wind round the column show it turning */}
                <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, i * 0.8]}><torusGeometry args={[(r0 + r1) / 2 + 0.04, 0.045, 6, 32, Math.PI * 0.9]} /><meshStandardMaterial color="#E6EAEE" /></mesh>
              </group>
            ))}
          </group>
          <mesh position={[0, 0.5, 0]} scale={[2.2, 0.8, 2.2]}><sphereGeometry args={[1, 32, 16]} /><meshStandardMaterial color="#A88B66" transparent opacity={0.55} depthWrite={false} /></mesh>
          {Array.from({ length: 9 }, (_, i) => (
            <mesh key={i} ref={(m) => { debris.current[i] = m }}><boxGeometry args={[0.18, 0.08, 0.12]} /><meshStandardMaterial color={i % 2 ? '#7A5A3A' : '#5E7A3A'} /></mesh>
          ))}
        </group>
      ))}

      {/* a rainbow beside the rain, where the shower is ending: red outside, violet inside */}
      {s('rainbow', [-2.5, 0, -9], <>
        {['#E6261F', '#FF8A1F', '#FFD23F', '#4CB84C', '#2F8FDB', '#3B4FB8', '#8E4FC0'].map((c, i) => (
          <mesh key={c} rotation-z={0}><torusGeometry args={[8.5 - i * 0.42, 0.22, 12, 128, Math.PI]} /><meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.35} transparent opacity={0.85} /></mesh>
        ))}
      </>)}

      {/* a typhoon far out at sea: a tall eyewall round a clear eye, rain bands spiralling in, rain, rough sea, and a thin
          veil of ice cloud spreading out over the top. The clouds are tipped a little toward us, so the eye shows. */}
      {s('typhoon', [-23, 0.05, -13], (
        <group>
          {/* the dark, rough sea under the storm, and the calmer sea in the eye; these stay flat on the sea */}
          <mesh rotation-x={-Math.PI / 2} position={[0, 0.02, 0]}><circleGeometry args={[7.6, 48]} /><meshStandardMaterial color="#2E6E9E" roughness={0.4} /></mesh>
          <mesh rotation-x={-Math.PI / 2} position={[0, 0.04, 0]}><circleGeometry args={[1.2, 32]} /><meshStandardMaterial color="#3F8FD0" roughness={0.3} /></mesh>
          <mesh geometry={TY_WAVES()}><meshBasicMaterial color="#FFFFFF" transparent opacity={0.75} /></mesh>
          <group ref={storm} rotation-x={0.14}>
            <mesh geometry={TY_RAIN()}><meshBasicMaterial color="#8A98AA" transparent opacity={0.55} depthWrite={false} /></mesh>
            <Part geo={TY_BASES()} c="#9AA7B6" rough={1} shadow={false} />
            <Part geo={TY_TOPS()} c="#FFFFFF" rough={1} shadow={false} />
            <Part geo={TY_WALL()} c="#DCE3EC" rough={1} shadow={false} />
            <mesh rotation-x={-Math.PI / 2} position={[0, 3.55, 0]}><ringGeometry args={[2.7, 8, 48, 1]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.28} side={2} depthWrite={false} /></mesh>
          </group>
        </group>
      ))}

      {/* a tree on a little hill in the town that goes through spring, summer, autumn and winter */}
      {s('seasons', [8, 0, 1], <>
        <mesh position={[0, -0.6, 0]} scale={[3.2, 1.1, 2.6]} receiveShadow><sphereGeometry args={[1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#6FB04E" /></mesh>
        <Rod p={[0, 1.6, 0]} h={2.6} r={0.22} r2={0.34} c="#6B4A2A" />
        {[-0.6, 0.6].map((x) => <Rod key={x} p={[x * 0.8, 2.9, 0]} h={1.3} r={0.08} r2={0.14} c="#6B4A2A" rz={-x} />)}
        {([[0, 3.8, 0, 1.3], [1, 3.3, 0.3, 0.95], [-1, 3.3, -0.2, 0.95], [0.4, 4.4, -0.4, 0.8], [-0.5, 4.2, 0.5, 0.8]] as const).map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} castShadow><sphereGeometry args={[r, 28, 20]} /><meshStandardMaterial ref={(m) => { leaves.current[i] = m }} color={SEASONS[0]} roughness={0.9} /></mesh>
        ))}
        {/* a bench under the tree */}
        <group position={[1.3, 0.25, 1.1]} rotation-y={-0.4}>
          <B s={[1, 0.06, 0.32]} p={[0, 0.3, 0]} c="#A0704A" />
          <B s={[1, 0.28, 0.05]} p={[0, 0.38, -0.15]} c="#A0704A" />
          {[-0.42, 0.42].map((x) => <B key={x} s={[0.05, 0.3, 0.3]} p={[x, 0, 0]} c="#3A3F4A" />)}
        </group>
        <group ref={snow} visible={false}>
          {Array.from({ length: 14 }, (_, i) => <mesh key={i} position={[Math.sin(i * 2.3) * 2.6, 0.3 + (i % 3) * 0.05, Math.cos(i * 1.7) * 1.8]} scale={[0.6, 0.15, 0.5]}><sphereGeometry args={[1, 16, 8]} /><meshStandardMaterial color="#FFFFFF" /></mesh>)}
        </group>
      </>)}

      {/* the aurora in the night sky, right above the high snowy peaks: green and pink curtains of light */}
      {s('aurora', [30, 9, -24], <>
        {[0, 1].map((i) => (
          <group key={i} ref={(g) => { curtains.current[i] = g }}>
            <mesh geometry={curtain} position={[i * 1.5, 4 + i * 0.8, -i * 2]} scale={[1 - i * 0.2, 1, 1]}>
              <meshBasicMaterial vertexColors transparent opacity={0.95 - i * 0.25} side={2} blending={AdditiveBlending} depthWrite={false} />
            </mesh>
          </group>
        ))}
      </>)}
      {/* big six-armed snowflakes falling slowly round a high snowy peak */}
      {s('snowflake', [27, 0, -19], <>
        <Peak r={5} h={7} c="#3E4E6E" rock="#2E3A52" snowColor="#E8EEFF" snow={0.59} seed={21} />
        {Array.from({ length: 9 }, (_, i) => (
          <mesh key={i} ref={(m) => { flakes.current[i] = m }} geometry={flake} scale={1.25 + (i % 3) * 0.3}>
            <meshStandardMaterial color="#F4FAFF" emissive="#BFE6FA" emissiveIntensity={0.5} />
          </mesh>
        ))}
      </>)}
      {/* the taller snowy peak next to it */}
      <group position={[33, 0, -21]}><Peak r={5.5} h={8.5} c="#3E4E6E" rock="#2E3A52" snowColor="#E8EEFF" snow={0.59} seed={37} /></group>

      {/* wind on the coast: a sea breeze turns a wind turbine and blows a windsock, with leaves blowing in from the sea */}
      {s('wind', [-6.5, 0, 7], <group scale={1.35}>
        <mesh position={[0, 0.1, 0]} castShadow><cylinderGeometry args={[0.5, 0.55, 0.2, 32]} /><meshStandardMaterial color="#B5AFA5" /></mesh>
        <Rod p={[0, 2.6, 0]} h={5.2} r={0.12} r2={0.2} c="#F4F6F8" />
        <B s={[0.2, 0.36, 0.05]} p={[0, 0.2, 0.18]} c="#8E959E" />
        <Egg s={[0.26, 0.26, 0.55]} p={[0, 5.25, -0.05]} c="#E6EAEE" />
        <group ref={blades} position={[0, 5.3, 0.45]}>
          <mesh><sphereGeometry args={[0.2, 20, 14]} /><meshStandardMaterial color="#E6EAEE" /></mesh>
          <mesh position={[0, 0, 0.16]} rotation-x={Math.PI / 2}><coneGeometry args={[0.2, 0.32, 20]} /><meshStandardMaterial color="#F4F6F8" /></mesh>
          {[0, 1, 2].map((k) => (
            <group key={k} rotation-z={(k * 2 * Math.PI) / 3}>
              <mesh geometry={BLADE()} castShadow><meshStandardMaterial color="#FFFFFF" /></mesh>
              <mesh position={[0, 2.35, 0]} rotation-y={0.35} scale={[1, 1, 0.28]}><cylinderGeometry args={[0.03, 0.06, 0.3, 12]} /><meshStandardMaterial color="#E6261F" /></mesh>
            </group>
          ))}
        </group>
        <group position={[2, 0, 0.6]}>
          <Rod p={[0, 1.2, 0]} h={2.4} r={0.05} c="#6B4A2A" />
          <mesh position={[0, 2.3, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.26, 0.025, 8, 24]} /><meshStandardMaterial color="#3A3F4A" /></mesh>
          {/* the sock points away from the wind, inland */}
          <group ref={sock} position={[0.05, 2.3, 0]}>
            {[0, 1, 2, 3, 4].map((k) => (
              <mesh key={k} position={[0.16 + k * 0.26, 0, 0]} rotation-z={-Math.PI / 2}>
                <cylinderGeometry args={[0.26 - k * 0.03, 0.26 - (k + 1) * 0.03, 0.26, 24, 1, true]} />
                <meshStandardMaterial color={k % 2 ? '#FFFFFF' : '#E8503A'} side={2} />
              </mesh>
            ))}
          </group>
        </group>
        {Array.from({ length: 8 }, (_, i) => (
          <mesh key={i} ref={(m) => { gusts.current[i] = m }} scale={[0.22, 0.05, 0.13]}>
            <sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color={i % 3 ? '#5E9A35' : '#E2A23A'} />
          </mesh>
        ))}
      </group>)}

      {/* fog in the early-morning harbour, rolling round the lighthouse and the boats */}
      {s('fog', [-15, 0, 4], <FogPuffs banks={banks} />)}

      {/* hail under the storm: hailstones bounce off a car on the farm road */}
      {s('hail', [16.5, 0, -2], <group scale={1.3}>
        <mesh rotation-x={-Math.PI / 2} position={[0, 0.05, 0]}><planeGeometry args={[5.4, 1.6]} /><meshStandardMaterial color="#5A6470" /></mesh>
        <Part geo={ROAD_LINES()} c="#FFFFFF" shadow={false} />
        <Car />
        {HAIL.map(([x, z], i) => (
          <mesh key={i} ref={(m) => { hail.current[i] = m }} position={[x, 2, z]}><sphereGeometry args={[0.11 + (i % 3) * 0.03, 14, 10]} /><meshStandardMaterial color="#F4FAFF" roughness={0.4} /></mesh>
        ))}
        {/* hailstones already lying on the road and the field */}
        {Array.from({ length: 10 }, (_, i) => (
          <mesh key={`g${i}`} position={[Math.sin(i * 2.7) * 2.4, 0.1, Math.cos(i * 1.9) * 0.9]}><sphereGeometry args={[0.09, 10, 8]} /><meshStandardMaterial color="#F4FAFF" /></mesh>
        ))}
      </group>)}

      {/* cold air from the continent: very cold, heavy air streams in from the right, over the snowy peaks, with snow in it */}
      {s('cold-air-mass', [33, 10.5, -13], <>
        <mesh geometry={COLD_AIR()}><meshStandardMaterial color="#BFE6FF" emissive="#6FB8F0" emissiveIntensity={0.35} transparent opacity={0.55} depthWrite={false} roughness={1} /></mesh>
        <mesh geometry={COLD_ARROWS()}><meshStandardMaterial color="#E8F6FF" emissive="#9FD2F5" emissiveIntensity={0.4} /></mesh>
        {Array.from({ length: 5 }, (_, i) => (
          <mesh key={i} ref={(m) => { coldFlakes.current[i] = m }} geometry={flake} scale={0.9}>
            <meshStandardMaterial color="#FFFFFF" emissive="#CFEFFF" emissiveIntensity={0.5} />
          </mesh>
        ))}
      </>)}

      {/* the real shape of a raindrop, in a magnifying ring beside the rain: a small drop is round, a bigger drop is
          flattened underneath like a bun (not a teardrop), and a very big drop blows open like a bag and breaks up */}
      {s('raindrop-shape', [-12.6, 7.6, -4], <group scale={1.35}>
        <mesh><torusGeometry args={[2.3, 0.12, 12, 64]} /><meshStandardMaterial color="#3F5873" /></mesh>
        <mesh position={[0, 0, -0.1]}><circleGeometry args={[2.25, 48]} /><meshBasicMaterial color="#EAF6FF" transparent opacity={0.75} /></mesh>
        <mesh geometry={DROPLETS()}><meshStandardMaterial color="#4FA3E8" roughness={0.2} /></mesh>
        <mesh ref={wobble} geometry={BUN()} position={[0, 0, 0.4]}><meshStandardMaterial color="#4FA3E8" roughness={0.2} /></mesh>
        <mesh geometry={BAG()} position={[1.35, 0.1, 0.4]} scale={0.75}><meshStandardMaterial color="#4FA3E8" roughness={0.2} side={2} transparent opacity={0.85} /></mesh>
      </group>)}

      {/* the colour of the sky: in the sunset part of the sky a low orange sun shines through a lot of air; the air bounces
          the blue of its light away in all directions (blue sparks), so only orange and red come through */}
      {s('sky-color', [8, 5.5, -36], <>
        <mesh><sphereGeometry args={[2.2, 40, 28]} /><meshBasicMaterial color="#FF8A3D" /></mesh>
        <mesh position={[0, 0, -0.5]}><circleGeometry args={[3.6, 48]} /><meshBasicMaterial color="#FFC27A" transparent opacity={0.55} /></mesh>
        {Array.from({ length: 10 }, (_, i) => (
          <mesh key={i} ref={(m) => { scatter.current[i] = m }} geometry={SPARK()}><meshBasicMaterial color="#3F8FFF" transparent opacity={0.8} depthWrite={false} /></mesh>
        ))}
      </>)}

      {/* the kinds of cloud, far out over the morning sea, each at its own height: a low grey blanket of stratus, a puffy
          cumulus above it, thin wisps of cirrus ice highest of all, and a tall cumulonimbus with a flat anvil top */}
      {s('cloud-types', [-26.5, 0, -19], <group scale={1.2}>
        <group position={[2, 4.2, 0]}><Part geo={STRATUS()} c="#B9C3CF" rough={1} shadow={false} /></group>
        <group position={[2, 8.6, -1]}><Cloud k={0.65} shadow={false} /></group>
        <mesh geometry={CIRRUS()} position={[2, 13.6, -2]} rotation-z={0.1}><meshBasicMaterial color="#FFFFFF" transparent opacity={0.85} /></mesh>
        <group position={[-5.5, 0, 1]}>
          <Part geo={CB_BASE()} c="#7E8A98" rough={1} shadow={false} />
          <Part geo={CB_BODY()} c="#E4E9EF" rough={1} shadow={false} />
          <Part geo={CB_ANVIL()} c="#F2F5F8" rough={1} shadow={false} />
        </group>
      </group>)}

      <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} anchor={ANCHOR} />
    </>
  )
}

/** Keeps the whole town and sky in view; a tall phone shows the middle, and two fingers slide. */
function Fit() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360) * (size.width / size.height)
    const d = (size.width < size.height ? 16 : 34) / tan
    camera.position.copy(new Vector3(0, 8, -4).add(new Vector3(0, 0.25, 1).normalize().multiplyScalar(d)))
  }, [camera, size.width, size.height])
  return null
}

/** ids: the shelf's topics that exist. */
export default function Weather3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const { held, props } = useHold()
  const live = new Set(ids.filter((id) => id in names))
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className="street3d world-weather" role="group" aria-label="3D 天空：點天上的東西打開主題 A 3D sky: tap a thing to open its topic" {...props}>
      <Canvas shadows="percentage" camera={{ position: [0, 18, 60], fov: 42 }} dpr={[1, 2]}>
        <Fit />
        <Glints world="weather" still={still}>
          <World live={live} pins={pins} still={still} held={held} />
        </Glints>
        <OrbitControls target={[0, 8, -4]} enableDamping minDistance={14} maxDistance={100} screenSpacePanning={false}
          onChange={(e) => {
            // Sliding stays over the town: only left and right.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-22, Math.min(24, t.x)), 8, -4)
          }}
          minPolarAngle={0.9} maxPolarAngle={1.62} minAzimuthAngle={-0.7} maxAzimuthAngle={0.7} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <WorldHint text="一指轉，兩指滑或縮放，點天上的東西或泡泡；手放上去，會動的東西會停 One finger turns, two slide or zoom. Touch it and moving things stop" />
    </div>
  )
}

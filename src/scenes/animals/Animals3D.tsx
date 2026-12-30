import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useLayoutEffect, useRef } from 'react'
import { type Group, type InstancedMesh, type Mesh, Object3D, Shape, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { B, BubbleLinks, Bubbles, Egg, FROND, type Pins, Point, Rod, Shine, Spot, useHold, type V3, Glints } from '../world3d.tsx'
import WorldHint from '../WorldHint.tsx'

// 動物 shelf page: an animal park in zones side by side, like a picture book. In the meadow a monarch butterfly
// flies round the milkweed it grew up on, bees buzz round their hive, and a fly sits on a flower with its big
// eyes. In the pond a frog sits on a lily pad with tadpoles round it. In an Asian forest of bamboo and ferns
// an Asian elephant and her calf flap their ears, a Formosan black bear sits under a tree while her cub
// climbs it, a giant panda sits up among the bamboo, chewing a stalk, and a leopard cat walks among the
// ferns. On the African savanna a giraffe eats acacia leaves beside her calf. Past the savanna lies
// Australia, on red earth with spinifex grass and pale-barked eucalyptus trees: a red kangaroo mother, her
// joey peeking out of her pouch, hops now and then, and a koala sits in the fork of a eucalyptus, chewing its
// leaves. Insects are drawn much bigger than life, so a child can see them. In the meadow a little bird flies loops round
// its perch, flapping; behind the pond a wooden board shows a food chain, grass to grasshopper to frog to
// heron; and at the front of the savanna a stick insect hides on a bush, looking like one more twig. While a
// finger or the mouse is on the picture, everything stops. (The penguin, the Weddell seal and the krill moved
// to the 海洋 world's Antarctic corner on 2026-12-29.)

const names = NAMES.animals
const LIFT: Record<string, number> = { 'fly-eyes': 0.4, frog: 0.5, elephant: 0.5, 'leopard-cat': 0.5, giraffe: 0.3, 'giant-panda': 0.3, 'red-kangaroo': 0.5 }
// The butterfly and the bees fly about; their bubbles sit on the plant and the hive they fly round.
// The bear's bubble sits over the mother, not the tree; the koala's sits over the koala, in its tree.
// The bird flies round its perch, so its bubble sits over the perch.
const ANCHOR: Record<string, V3> = { butterfly: [0, 4.4, 0], honeybee: [0, 3.4, 0], 'black-bear': [0, 3.6, 0.3], koala: [0, 4.6, 0.5], 'bird-flight': [0, 4.2, 0], 'food-chain': [0, 2.6, 0], camouflage: [0, 1.9, 0] }

/** A number from 0 to 1 that looks random but is the same on every visit. */
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }

/** Where one copy of a small repeated thing goes: x, y, z, its turn about x, y and z, and its size in x, y and z. */
type Place = [number, number, number, number, number, number, number, number, number]
const dummy = new Object3D()

/** Many copies of one small shape (grass, pebbles, petals) drawn in one go, so the park stays quick. */
function Many({ at, shadow = false, children }: { at: Place[]; shadow?: boolean; children: ReactNode }) {
  const ref = useRef<InstancedMesh>(null)
  useLayoutEffect(() => {
    const m = ref.current
    if (!m) return
    at.forEach(([x, y, z, rx, ry, rz, sx, sy, sz], i) => {
      dummy.position.set(x, y, z)
      dummy.rotation.set(rx, ry, rz)
      dummy.scale.set(sx, sy, sz)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    })
    m.instanceMatrix.needsUpdate = true
    m.computeBoundingSphere()
  }, [at])
  return <instancedMesh ref={ref} args={[undefined, undefined, at.length]} castShadow={shadow} receiveShadow raycast={() => null}>{children}</instancedMesh>
}

/** Spots on the ground that scattered things keep away from: x, z and a radius. */
type Keep = [number, number, number]
/** Points spread over a box of ground, skipping the kept spots; `seed` makes each spread different. */
function spread(n: number, seed: number, x0: number, x1: number, z0: number, z1: number, keep: Keep[] = []): [number, number][] {
  const out: [number, number][] = []
  for (let i = 0; out.length < n && i < n * 8; i++) {
    const x = x0 + rnd(seed + i * 2) * (x1 - x0), z = z0 + rnd(seed + i * 2 + 1) * (z1 - z0)
    if (keep.some(([kx, kz, r]) => (x - kx) ** 2 + (z - kz) ** 2 < r * r)) continue
    out.push([x, z])
  }
  return out
}
/** Grass blades: each tuft is three to four thin blades leaning out. */
function blades(points: [number, number][], h: number, seed: number): Place[] {
  return points.flatMap(([x, z], i) => [0, 1, 2, 3].slice(0, 3 + (i % 2)).map((j): Place => {
    const k = 0.7 + rnd(seed + i * 7 + j) * 0.6
    return [x + (j - 1.5) * 0.08, (h * k) / 2, z + (rnd(seed + i + j * 3) - 0.5) * 0.12, (rnd(seed + i * 3 + j) - 0.5) * 0.5, rnd(i + j) * 3, (j - 1.5) * 0.35, k, k, k]
  }))
}
/** Pebbles and rocks: squashed, turned a little each. */
function stones(points: [number, number][], r: number, seed: number): Place[] {
  return points.map(([x, z], i) => {
    const k = r * (0.6 + rnd(seed + i) * 0.8)
    return [x, k * 0.25, z, rnd(seed + i * 5) * 0.4, rnd(seed + i * 3) * 6, 0, k, k * (0.5 + rnd(i) * 0.3), k * (0.8 + rnd(seed - i) * 0.3)]
  })
}

/** Where the animals stand, so grass and stones keep clear of them. */
const KEEP: Keep[] = [[-18.8, 0, 1.8], [-15, -5, 2.6], [-10.2, 3.6, 1.4], [-8.4, 1.2, 1.8], [4.2, -1.5, 3.4], [7.4, 0.7, 1.8], [10, -2, 1.8],
  [11.5, -2.6, 1.2], [4.6, 6, 2.2], [7.6, 4.6, 2.2], [17, -1, 2.4], [21.4, -2.2, 1.6], [12, 5.2, 1.4], [26, 1.5, 2.4], [30.5, -3, 1.6], [-20, -10, 1.6], [-9, -11, 1.6], [-14, -12, 1.6], [2, -7, 2.4], [-2.4, 6.2, 2],
  [-14.6, 2.8, 1], [-5.5, -5.8, 2.6], [17.4, 4.4, 1.6]]
const POND: Keep[] = Array.from({ length: 12 }, (_, i): Keep => [-5.5 + Math.cos((i / 12) * Math.PI * 2) * 3.4, Math.sin((i / 12) * Math.PI * 2) * 2.4, 3.1])
const MEADOW_GRASS = blades(spread(70, 11, -23.6, -12.4, -19, 7.5, KEEP), 0.55, 3)
const MEADOW_GRASS2 = blades(spread(50, 91, -23.6, -12.4, -19, 7.5, KEEP), 0.45, 9)
const POND_GRASS = blades(spread(55, 23, -11.6, -0.4, -19, 7.5, [...KEEP, ...POND]), 0.6, 5)
const FOREST_GRASS = blades(spread(45, 37, 0.6, 12.4, -19, 7.5, KEEP), 0.5, 7)
const SAVANNA_GRASS = blades(spread(75, 53, 13.6, 22.4, -19, 7.5, KEEP), 0.95, 13)
/** Spinifex: round tufts of stiff, spiky grass on the red earth, each a ring of blades leaning out. */
const SPINIFEX: Place[] = spread(26, 97, 23.8, 36.4, -18, 7.2, KEEP).flatMap(([x, z], i) => Array.from({ length: 9 }, (_, j): Place => {
  const a = (j / 9) * Math.PI * 2 + i, k = 0.75 + rnd(i * 9 + j) * 0.5
  return [x + Math.cos(a) * 0.12, 0.25 * k, z + Math.sin(a) * 0.12, Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6, k, k, k]
}))
const ROCKS = stones([...spread(8, 61, -23.5, -12.5, -18, 7, KEEP), ...spread(6, 67, 0.5, 12.5, -18, 7, KEEP), ...spread(8, 71, 13.5, 22.5, -18, 7, KEEP)], 0.4, 17)
// Red rocks of the Australian zone.
const RED_ROCKS = stones(spread(7, 79, 23.8, 36.4, -18, 7, KEEP), 0.45, 23)
// Pebbles round the pond's bank.
const PEBBLES: Place[] = Array.from({ length: 46 }, (_, i): Place => {
  const a = (i / 46) * Math.PI * 2 + rnd(i) * 0.1, k = 0.12 + rnd(i + 40) * 0.14
  return [-5.5 + Math.cos(a) * 5.55, 0.05, Math.sin(a) * 4.27, 0, rnd(i * 3) * 6, 0, k, k * 0.55, k * 0.9]
})
// Small flowers in the meadow and by the pond: a stem, a head of petals and a middle.
const FLOWER_AT = [...spread(34, 83, -23.6, -12.4, -19, 7.5, KEEP), ...spread(12, 89, -11.6, -0.4, -19, 7.5, [...KEEP, ...POND])]
const STEMS: Place[] = FLOWER_AT.map(([x, z], i) => { const h = 0.4 + rnd(i + 5) * 0.35; return [x, h / 2, z, 0, 0, (rnd(i) - 0.5) * 0.2, 1, h, 1] })
const HEADS: Place[][] = [0, 1, 2].map((c) => FLOWER_AT.flatMap(([x, z], i): Place[] => i % 3 === c ? [[x, 0.42 + rnd(i + 5) * 0.35, z, 0, rnd(i) * 6, 0, 1, 0.35, 1]] : []))
const MIDDLES: Place[] = FLOWER_AT.map(([x, z], i) => [x, 0.46 + rnd(i + 5) * 0.35, z, 0, 0, 0, 1, 0.6, 1])

/** A wing in two dimensions: x points forward, y points out from the body. */
const FOREWING = (() => {
  const s = new Shape()
  s.moveTo(0, 0)
  s.quadraticCurveTo(0.55, 0.35, 0.75, 1.25)
  s.quadraticCurveTo(0.45, 1.4, 0.15, 1.3)
  s.quadraticCurveTo(-0.3, 0.8, -0.2, 0)
  return s
})()
const HINDWING = (() => {
  const s = new Shape()
  s.moveTo(-0.1, 0)
  s.quadraticCurveTo(-0.1, 0.9, -0.55, 0.95)
  s.quadraticCurveTo(-0.95, 0.6, -0.65, 0.05)
  return s
})()

/** A flat wing part, lying flat; the group around it tilts it up and down. */
function Wing({ shape, c, k = 1, at = [0, 0, 0], o = 1 }: { shape: Shape; c: string; k?: number; at?: V3; o?: number }) {
  return (
    <mesh position={at} rotation-x={-Math.PI / 2} scale={k}>
      <shapeGeometry args={[shape]} />
      <meshStandardMaterial color={c} side={2} transparent={o < 1} opacity={o} roughness={0.6} />
    </mesh>
  )
}

/** A monarch butterfly: orange wings with black edges, veins and white spots, and a spotted black body. */
function Butterfly({ wings }: { wings: RefObject<(Group | null)[]> }) {
  return (
    <group>
      <Egg s={[0.55, 0.1, 0.1]} c="#1B1B1B" />
      <mesh position={[0.62, 0.02, 0]}><sphereGeometry args={[0.11, 16, 12]} /><meshStandardMaterial color="#1B1B1B" /></mesh>
      {[0.15, -0.05, -0.25].map((x) => <mesh key={x} position={[x, 0.09, 0]}><sphereGeometry args={[0.025, 8, 6]} /><meshBasicMaterial color="#FFFFFF" /></mesh>)}
      {[1, -1].map((side) => <Rod key={side} p={[0.85, 0.2, side * 0.08]} h={0.55} r={0.012} c="#1B1B1B" rz={-1} ry={side * 0.3} />)}
      {[1, -1].map((side) => <mesh key={`k${side}`} position={[1.08, 0.36, side * 0.15]}><sphereGeometry args={[0.035, 8, 6]} /><meshStandardMaterial color="#1B1B1B" /></mesh>)}
      {[1, -1].map((side, i) => (
        <group key={side} ref={(g) => { wings.current[i] = g }} scale={[1, 1, side]}>
          <group position={[0, 0.01, 0]}>
            <Wing shape={FOREWING} c="#1B1B1B" k={1.12} />
            <Wing shape={FOREWING} c="#F28C1E" k={0.94} at={[0.03, 0.005, -0.04]} />
            <Wing shape={HINDWING} c="#1B1B1B" k={1.12} />
            <Wing shape={HINDWING} c="#F5A033" k={0.92} at={[0, 0.005, -0.04]} />
            {/* black veins */}
            {[0.25, 0.55, 0.85].map((y, j) => <mesh key={y} position={[0.05 + j * 0.12, 0.012, -y]} rotation-y={0.9 - j * 0.3}><boxGeometry args={[0.5, 0.005, 0.03]} /><meshBasicMaterial color="#1B1B1B" /></mesh>)}
            {[0.3, 0.6].map((y, j) => <mesh key={`h${y}`} position={[-0.35, 0.012, -y]} rotation-y={-0.7 - j * 0.3}><boxGeometry args={[0.5, 0.005, 0.03]} /><meshBasicMaterial color="#1B1B1B" /></mesh>)}
            {/* white dots on the black edge */}
            {[[0.78, 1.32], [0.6, 1.42], [0.4, 1.45], [0.2, 1.42], [-0.6, 1.02], [-0.85, 0.85], [-1, 0.6]].map(([x, y]) => (
              <mesh key={`${x}${y}`} position={[x, 0.015, -y]}><sphereGeometry args={[0.035, 8, 6]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
            ))}
          </group>
        </group>
      ))}
    </group>
  )
}

/** A honeybee: a striped, fuzzy body, see-through wings, big dark eyes, a stinger and six legs. */
function Bee({ wings, n }: { wings: RefObject<(Group | null)[]>; n: number }) {
  return (
    <group scale={0.55}>
      <Egg s={[0.55, 0.34, 0.34]} p={[-0.35, 0, 0]} c="#F2B21B" />
      {[-0.18, -0.4, -0.62].map((x) => <Egg key={x} s={[0.07, 0.345 * Math.sqrt(1 - ((x + 0.35) / 0.55) ** 2) + 0.01, 0.345 * Math.sqrt(1 - ((x + 0.35) / 0.55) ** 2) + 0.01]} p={[x, 0, 0]} c="#2A1D12" />)}
      <Egg s={[0.3, 0.27, 0.27]} p={[0.22, 0.03, 0]} c="#8A5A2B" />
      <mesh position={[0.55, 0.03, 0]}><sphereGeometry args={[0.22, 20, 14]} /><meshStandardMaterial color="#2A1D12" /></mesh>
      {[1, -1].map((side) => <Egg key={side} s={[0.12, 0.16, 0.08]} p={[0.6, 0.06, side * 0.15]} c="#111111" />)}
      {[1, -1].map((side) => <Shine key={`s${side}`} p={[0.68, 0.12, side * 0.2]} r={0.03} />)}
      {/* fuzzy hair: a pale collar round the neck */}
      <mesh position={[0.36, 0.03, 0]} rotation-y={Math.PI / 2}><torusGeometry args={[0.2, 0.05, 10, 24]} /><meshStandardMaterial color="#D9B36A" roughness={1} /></mesh>
      <Point p={[-0.95, -0.02, 0]} h={0.25} r={0.04} c="#2A1D12" rz={Math.PI / 2} />
      {[1, -1].map((side) => <Rod key={`a${side}`} p={[0.75, 0.28, side * 0.1]} h={0.35} r={0.015} c="#2A1D12" rz={-0.6} />)}
      {[-0.1, 0.15, 0.35].flatMap((x) => [1, -1].map((side) => <Rod key={`l${x}${side}`} p={[x, -0.3, side * 0.18]} h={0.4} r={0.02} c="#2A1D12" rz={0.2} ry={side * 0.4} />))}
      {[1, -1].map((side, i) => (
        <group key={side} ref={(g) => { wings.current[n * 2 + i] = g }} position={[0.2, 0.25, 0]} scale={[1, 1, side]}>
          <mesh position={[-0.1, 0.02, -0.4]} rotation-x={-Math.PI / 2} scale={[0.32, 0.45, 1]}><circleGeometry args={[1, 24]} /><meshStandardMaterial color="#EAF6FF" transparent opacity={0.55} side={2} /></mesh>
        </group>
      ))}
    </group>
  )
}

/** A fly's big compound eye: hundreds of tiny lenses, drawn as small flat faces. */
function FlyEye({ p }: { p: V3 }) {
  return (
    <mesh position={p} scale={[0.85, 1, 0.8]}>
      <icosahedronGeometry args={[0.32, 3]} />
      <meshStandardMaterial color="#A3322A" roughness={0.35} flatShading />
    </mesh>
  )
}

/** A pink flower with a yellow middle. */
function Flower({ c = '#FF8FB1', k = 1 }: { c?: string; k?: number }) {
  return (
    <group scale={k}>
      <Rod p={[0, 0.6, 0]} h={1.2} r={0.04} c="#3E8A3E" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2
        return <Egg key={i} s={[0.26, 0.05, 0.12]} p={[Math.cos(a) * 0.25, 1.22, Math.sin(a) * 0.25]} r={[0, -a, 0.2]} c={c} />
      })}
      <mesh position={[0, 1.25, 0]}><sphereGeometry args={[0.12, 16, 12]} /><meshStandardMaterial color="#FFD23F" /></mesh>
    </group>
  )
}

/** A sunflower: a tall stem, two leaves, yellow petals round a brown middle. */
function Sunflower({ h }: { h: number }) {
  return (
    <group>
      <Rod p={[0, h / 2, 0]} h={h} r={0.06} c="#3E8A3E" />
      {[1, -1].map((side) => <Egg key={side} s={[0.35, 0.05, 0.18]} p={[side * 0.3, h * 0.45, 0]} r={[0, 0, side * 0.4]} c="#4FA34A" />)}
      <group position={[0, h, 0.05]} rotation-x={0.3}>
        {Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2
          return <Egg key={i} s={[0.28, 0.1, 0.04]} p={[Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0]} r={[0, 0, a]} c="#FFC21A" />
        })}
        <mesh rotation-x={Math.PI / 2} scale={[1, 0.3, 1]}><sphereGeometry args={[0.3, 20, 12]} /><meshStandardMaterial color="#6B3F1A" /></mesh>
      </group>
    </group>
  )
}

/** An Asian elephant: a high, double-domed head, small ears with a folded top, pink freckles, wrinkly
 * legs, and a trunk with one "finger". Only some males have tusks; the mother and calf have none. */
function Elephant({ ears, trunk, k = 1, tusks = true }: { ears: RefObject<(Group | null)[]>; trunk: RefObject<(Group | null)[]>; k?: number; tusks?: boolean }) {
  const c = '#8E9AA6', dark = '#7A8692'
  const n = 7
  const piece = (j: number): ReactNode => {
    if (j === n) return null
    const r = 0.32 * (1 - j / (n + 2))
    return (
      <group ref={(g) => { trunk.current[j] = g }} position={[0, j === 0 ? 0 : -r * 1.8, 0]}>
        <mesh scale={[1, 1.4, 1]} castShadow><sphereGeometry args={[r, 20, 14]} /><meshStandardMaterial color={c} roughness={0.95} /></mesh>
        {j < n - 1 && [-0.3, 0.2].map((d) => <mesh key={d} position={[r * 0.6, r * d, 0]} rotation-z={Math.PI / 2}><torusGeometry args={[r * 0.75, 0.012, 6, 24, Math.PI]} /><meshStandardMaterial color={dark} /></mesh>)}
        {/* an Asian elephant's trunk ends in one small "finger" on top, for picking things up */}
        {j === n - 1 && <>
          <Point p={[r * 0.55, -r * 1.1, 0]} h={r * 0.9} r={r * 0.32} c={c} rz={0.5} />
          <mesh position={[0, -r * 1.38, 0]} rotation-x={Math.PI / 2}><circleGeometry args={[r * 0.55, 24]} /><meshStandardMaterial color="#4A4A52" side={2} /></mesh>
        </>}
        {piece(j + 1)}
      </group>
    )
  }
  return (
    <group scale={k}>
      <Egg s={[2.3, 1.55, 1.35]} p={[0, 3, 0]} c={c} />
      {/* the back is highest in the middle */}
      <Egg s={[1.4, 0.5, 1.05]} p={[0.2, 4.2, 0]} c={c} />
      {/* legs with toenails */}
      {[[1.3, 0.75], [1.3, -0.75], [-1.3, 0.75], [-1.3, -0.75]].map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <Rod p={[0, 1.15, 0]} h={2.3} r={0.48} r2={0.55} c={c} />
          {/* wrinkly skin round the knees and ankles */}
          {[0.55, 0.7, 1.3, 1.42].map((y) => <mesh key={y} position={[0, y, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.52 - y * 0.03, 0.014, 6, 40]} /><meshStandardMaterial color={dark} /></mesh>)}
          {[-0.25, 0, 0.25].map((d) => <mesh key={d} position={[0.48, 0.12, d]} scale={[0.6, 0.8, 1]}><sphereGeometry args={[0.13, 16, 12]} /><meshStandardMaterial color="#EDE6D6" /></mesh>)}
        </group>
      ))}
      <Rod p={[-2.35, 2.9, 0]} h={1.5} r={0.05} c={dark} rz={-0.35} />
      <Egg s={[0.08, 0.22, 0.08]} p={[-2.6, 2.15, 0]} c="#3A3530" />
      {/* the head with its two domes */}
      <group position={[2.3, 3.6, 0]}>
        <Egg s={[1, 1.15, 0.95]} c={c} />
        {[0.32, -0.32].map((z) => <mesh key={z} position={[-0.1, 1, z]}><sphereGeometry args={[0.45, 24, 16]} /><meshStandardMaterial color={c} /></mesh>)}
        {[1, -1].map((side) => (
          <group key={side}>
            {/* a small amber-brown eye with a shine and a wrinkled lid */}
            <mesh position={[0.62, 0.15, side * 0.62]}><sphereGeometry args={[0.1, 20, 14]} /><meshStandardMaterial color="#4A3020" roughness={0.3} /></mesh>
            <Shine p={[0.69, 0.19, side * 0.68]} r={0.025} />
            <mesh position={[0.6, 0.2, side * 0.6]} rotation={[side * -0.9, 0, 0.2]}><torusGeometry args={[0.12, 0.018, 6, 20, Math.PI]} /><meshStandardMaterial color={dark} /></mesh>
            {/* Asian elephants have pink freckles on the face and ears */}
            {[[0.7, -0.2, 0.5], [0.8, -0.05, 0.4], [0.62, -0.35, 0.55], [0.85, -0.3, 0.3]].map(([x, y, z]) => <mesh key={`${x}${y}`} position={[x, y, side * z]} scale={[0.5, 1, 1]}><sphereGeometry args={[0.06, 12, 8]} /><meshStandardMaterial color="#D9A8A0" /></mesh>)}
            {tusks && <Point p={[0.85, -0.75, side * 0.35]} h={0.6} r={0.08} c="#FFF8E7" rz={-2.3} />}
            {/* a small round ear, flapping to keep cool */}
            <group ref={(g) => { ears.current[side > 0 ? 0 : 1] = g }} position={[-0.35, 0.2, side * 0.8]}>
              <mesh position={[-0.55, -0.1, side * 0.05]} scale={[0.75, 0.95, 0.12]} castShadow><sphereGeometry args={[1, 40, 24]} /><meshStandardMaterial color={dark} /></mesh>
              {/* the top edge of an Asian elephant's ear folds over */}
              <mesh position={[-0.55, -0.1, side * 0.1]} rotation-z={0.25} scale={[0.72, 0.9, 1]}><torusGeometry args={[1, 0.07, 10, 48, Math.PI * 0.8]} /><meshStandardMaterial color={c} /></mesh>
              {[[-0.3, -0.35], [-0.7, -0.5], [-0.5, 0.1]].map(([x, y]) => <mesh key={`${x}${y}`} position={[x, y, side * 0.16]} scale={[1, 0.8, 0.3]}><sphereGeometry args={[0.07, 12, 8]} /><meshStandardMaterial color="#D9A8A0" /></mesh>)}
            </group>
          </group>
        ))}
        <group position={[0.75, -0.5, 0]}>{piece(0)}</group>
      </group>
    </group>
  )
}

/** A Formosan black bear: black fur, round ears, a tan muzzle, claws, and the white V on its chest. */
function BlackBear({ k = 1, v = true }: { k?: number; v?: boolean }) {
  const c = '#1C1C1E'
  return (
    <group scale={k}>
      <Egg s={[0.85, 1.1, 0.7]} p={[0, 1.2, 0]} c={c} />
      {/* the white V on the chest */}
      {v && [1, -1].map((side) => (
        <mesh key={side} position={[side * 0.16, 1.75, 0.63]} rotation={[-0.25, 0, side * 0.6]}>
          <boxGeometry args={[0.11, 0.48, 0.06]} /><meshStandardMaterial color="#F4F0E0" />
        </mesh>
      ))}
      <mesh position={[0, 2.5, 0.05]} castShadow><sphereGeometry args={[0.5, 28, 20]} /><meshStandardMaterial color={c} roughness={0.9} /></mesh>
      {[1, -1].map((side) => (
        <group key={side}>
          <mesh position={[side * 0.38, 2.9, 0]}><sphereGeometry args={[0.17, 16, 12]} /><meshStandardMaterial color={c} /></mesh>
          <mesh position={[side * 0.38, 2.9, 0.1]}><sphereGeometry args={[0.08, 12, 8]} /><meshStandardMaterial color="#3A3A3C" /></mesh>
          <mesh position={[side * 0.17, 2.64, 0.45]}><sphereGeometry args={[0.065, 16, 12]} /><meshStandardMaterial color="#3A2A1E" roughness={0.25} /></mesh>
          <Shine p={[side * 0.17 + 0.02, 2.67, 0.505]} r={0.018} />
          {/* arms, with pale claws */}
          <Egg s={[0.22, 0.62, 0.24]} p={[side * 0.72, 1.45, 0.15]} r={[0, 0, side * 0.3]} c={c} />
          {[-0.08, 0, 0.08].map((d) => <Point key={d} p={[side * 0.86 + d, 0.86, 0.3]} h={0.16} r={0.03} c="#E9E2CF" rx={0.4} rz={Math.PI} />)}
          <Egg s={[0.3, 0.25, 0.45]} p={[side * 0.42, 0.2, 0.3]} c={c} />
          {/* foot pads and claws on the back feet */}
          <Egg s={[0.18, 0.12, 0.04]} p={[side * 0.42, 0.18, 0.74]} c="#3E3A36" />
          {[-0.1, 0, 0.1].map((d) => <Point key={`t${d}`} p={[side * 0.42 + d, 0.08, 0.78]} h={0.1} r={0.025} c="#E9E2CF" rx={Math.PI / 2} />)}
        </group>
      ))}
      {/* shaggy fur: a thicker ruff round the neck in a slightly browner black */}
      <Egg s={[0.62, 0.3, 0.55]} p={[0, 2.08, 0]} c="#26221F" />
      <Egg s={[0.3, 0.12, 0.25]} p={[0, 0.85, 0.45]} c="#2A2622" />
      <Egg s={[0.12, 0.12, 0.1]} p={[0, 0.55, -0.62]} c={c} />
      <Egg s={[0.26, 0.19, 0.24]} p={[0, 2.38, 0.44]} c="#8C6A4A" />
      <mesh position={[0, 2.46, 0.66]}><sphereGeometry args={[0.07, 16, 12]} /><meshStandardMaterial color="#111111" roughness={0.3} /></mesh>
      <mesh position={[0, 2.29, 0.62]} rotation={[0.3, 0, Math.PI]}><torusGeometry args={[0.07, 0.012, 6, 16, Math.PI]} /><meshStandardMaterial color="#3A2A1E" /></mesh>
    </group>
  )
}

/** A Taiwan leopard cat: a house-cat size wild cat, tan with dark spots, a ringed tail, black ears
 * with a white spot on the back, and two white lines running up between its eyes. */
function LeopardCat({ tail }: { tail: RefObject<Group | null> }) {
  const c = '#C9A066', dark = '#3B2A1A'
  return (
    <group>
      <Egg s={[0.6, 0.27, 0.24]} p={[0, 0.62, 0]} c={c} />
      {[[-0.35, 0.7], [-0.15, 0.6], [0.05, 0.72], [0.25, 0.62], [-0.45, 0.58], [0.38, 0.72], [-0.25, 0.8], [0.15, 0.82]].map(([x, y]) => [1, -1].map((side) => (
        <mesh key={`${x}${y}${side}`} position={[x, y, side * 0.2 * Math.sqrt(Math.max(0.2, 1 - (x / 0.6) ** 2))]} scale={[1, 0.8, 0.5]}>
          <sphereGeometry args={[0.055, 10, 8]} /><meshStandardMaterial color={dark} />
        </mesh>
      )))}
      {[[0.38, 0.12], [0.38, -0.12], [-0.38, 0.12], [-0.38, -0.12]].map(([x, z]) => (
        <group key={`${x}${z}`}>
          <Rod p={[x, 0.29, z]} h={0.5} r={0.06} r2={0.065} c={c} />
          {/* pale paws, and a dark spot or two on each leg */}
          <Egg s={[0.09, 0.045, 0.075]} p={[x + 0.03, 0.04, z]} c="#EDE3CF" />
          <mesh position={[x + 0.05, 0.35, z]} scale={[0.5, 1, 1]}><sphereGeometry args={[0.03, 8, 6]} /><meshStandardMaterial color={dark} /></mesh>
        </group>
      ))}
      <Egg s={[0.35, 0.12, 0.16]} p={[0.1, 0.48, 0]} c="#EDE3CF" />
      <group ref={tail} position={[-0.55, 0.7, 0]}>
        {[0, 1, 2, 3, 4].map((i) => <Rod key={i} p={[-0.1 - i * 0.11, 0.1 + i * 0.07, 0]} h={0.12} r={0.06} c={i % 2 ? dark : c} rz={1} />)}
      </group>
      <group position={[0.66, 0.92, 0]}>
        <mesh castShadow><sphereGeometry args={[0.22, 24, 18]} /><meshStandardMaterial color={c} /></mesh>
        <Egg s={[0.12, 0.09, 0.13]} p={[0.17, -0.07, 0]} c="#EDE3CF" />
        <mesh position={[0.29, -0.04, 0]}><sphereGeometry args={[0.03, 8, 6]} /><meshStandardMaterial color="#A0524C" /></mesh>
        {/* two white lines between the eyes, up the forehead */}
        {[0.035, -0.035].map((z) => <mesh key={z} position={[0.19, 0.08, z]} rotation-z={-0.7}><boxGeometry args={[0.16, 0.02, 0.02]} /><meshStandardMaterial color="#F4EEE0" /></mesh>)}
        {[1, -1].map((side) => (
          <group key={side}>
            <mesh position={[0.17, 0.04, side * 0.1]}><sphereGeometry args={[0.045, 12, 8]} /><meshStandardMaterial color="#6B8A2F" /></mesh>
            <mesh position={[0.205, 0.04, side * 0.105]} scale={[0.5, 1.3, 1]}><sphereGeometry args={[0.022, 12, 8]} /><meshStandardMaterial color="#111111" /></mesh>
            <Shine p={[0.21, 0.06, side * 0.115]} r={0.01} />
            {/* white whiskers and a pale cheek stripe */}
            {[-0.02, 0.01, 0.04].map((d) => <Rod key={d} p={[0.29, -0.06 + d, side * 0.12]} h={0.22} r={0.003} c="#FFFFFF" rz={Math.PI / 2 + d * 3} ry={side * 0.6} />)}
            <Egg s={[0.08, 0.02, 0.03]} p={[0.12, -0.02, side * 0.18]} r={[0, side * 0.6, -0.3]} c="#F4EEE0" />
            {/* black ears, a white spot on the back of each */}
            <Point p={[-0.02, 0.24, side * 0.12]} h={0.18} r={0.075} c="#2A2118" rx={side * 0.2} />
            <mesh position={[-0.07, 0.22, side * 0.12]}><sphereGeometry args={[0.032, 8, 6]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

/** A giraffe: long legs with knobbly knees, a brown patchy coat, a short mane, ossicones on the head,
 * long-lashed eyes, and a dark tongue. */
function Giraffe({ neck, k = 1 }: { neck?: RefObject<Group | null>; k?: number }) {
  const c = '#F2C46B', patch = '#B5651D'
  const body: V3[] = []
  for (const x of [-0.8, -0.4, 0, 0.4, 0.8]) for (const y of [-0.25, 0.1]) body.push([x + (y > 0 ? 0.2 : 0), y, 0])
  return (
    <group scale={k}>
      {[[0.7, 0.3], [0.7, -0.3], [-0.7, 0.3], [-0.7, -0.3]].map(([x, z]) => (
        <group key={`${x}${z}`}>
          <Rod p={[x, 1.3, z]} h={2.6} r={0.1} r2={0.13} c={c} />
          {/* knobbly knees, and patches high on the legs */}
          <mesh position={[x, 1.25, z]}><sphereGeometry args={[0.13, 16, 12]} /><meshStandardMaterial color={c} /></mesh>
          {[2.05, 2.35].map((y) => <mesh key={y} position={[x + 0.05, y, z * 1.32]} scale={[1, 0.85, 0.4]}><sphereGeometry args={[0.07, 10, 8]} /><meshStandardMaterial color={patch} /></mesh>)}
          <Rod p={[x, 0.06, z]} h={0.12} r={0.12} c="#4A3A2A" />
        </group>
      ))}
      <Egg s={[1.2, 0.6, 0.55]} p={[0, 2.9, 0]} c={c} />
      {body.map(([x, y]) => [1, -1].map((side) => {
        const z = 0.55 * Math.sqrt(Math.max(0, 1 - (x / 1.2) ** 2 - (y / 0.6) ** 2))
        return <mesh key={`${x}${y}${side}`} position={[x, 2.9 + y, side * z]} scale={[1, 0.85, 0.35]}><sphereGeometry args={[0.13, 10, 8]} /><meshStandardMaterial color={patch} /></mesh>
      }))}
      <Rod p={[-1.25, 2.5, 0]} h={1.1} r={0.03} c={c} rz={-0.15} />
      <Egg s={[0.08, 0.16, 0.08]} p={[-1.33, 1.95, 0]} c="#3A2A1A" />
      {/* the neck and head lean forward from the shoulders, swaying gently as she eats */}
      <group ref={neck} position={[0.95, 3.1, 0]}>
        <Rod p={[0.61, 1.26, 0]} h={2.8} r={0.15} r2={0.28} c={c} rz={-0.45} />
        {/* a short brown mane down the back of the neck */}
        {Array.from({ length: 11 }, (_, j) => {
          const along = 0.15 + j * 0.25, r = 0.3 - j * 0.014
          return <mesh key={`m${j}`} position={[along * 0.435 - r * 0.9, along * 0.9 + r * 0.435 - 0.06, 0]} rotation-z={-0.45}><boxGeometry args={[0.1, 0.2, 0.06]} /><meshStandardMaterial color="#8A4A1A" /></mesh>
        })}
        {[0.5, 1, 1.5, 2].map((d) => [1, -1].map((side) => (
          <mesh key={`${d}${side}`} position={[d * 0.435 + 0.08, d * 0.9, side * (0.24 - d * 0.04)]} scale={[1, 0.85, 0.35]}>
            <sphereGeometry args={[0.1, 10, 8]} /><meshStandardMaterial color={patch} />
          </mesh>
        )))}
        <group position={[1.32, 2.6, 0]}>
          <Egg s={[0.45, 0.2, 0.2]} p={[0.15, 0, 0]} r={[0, 0, -0.3]} c={c} />
          <Egg s={[0.16, 0.13, 0.15]} p={[0.48, -0.1, 0]} r={[0, 0, -0.3]} c="#C9955A" />
          {[1, -1].map((side) => <mesh key={`n${side}`} position={[0.6, -0.06, side * 0.06]}><sphereGeometry args={[0.018, 8, 6]} /><meshStandardMaterial color="#3A2A1A" /></mesh>)}
          {[1, -1].map((side) => (
            <group key={side}>
              <Rod p={[-0.08, 0.28, side * 0.08]} h={0.3} r={0.035} c={c} />
              <mesh position={[-0.08, 0.44, side * 0.08]}><sphereGeometry args={[0.055, 10, 8]} /><meshStandardMaterial color="#4A3A2A" /></mesh>
              <Egg s={[0.14, 0.05, 0.06]} p={[-0.2, 0.15, side * 0.2]} r={[0, side * 0.5, 0]} c={c} />
              <Egg s={[0.09, 0.02, 0.035]} p={[-0.2, 0.15, side * 0.23]} r={[0, side * 0.5, 0]} c="#E9A89A" />
              {/* big dark eyes with long lashes */}
              <mesh position={[0.08, 0.1, side * 0.16]}><sphereGeometry args={[0.045, 16, 12]} /><meshStandardMaterial color="#1C1C1E" roughness={0.2} /></mesh>
              <Shine p={[0.11, 0.12, side * 0.195]} r={0.012} />
              {[-0.02, 0.02].map((d) => <Rod key={d} p={[0.1 + d, 0.15, side * 0.19]} h={0.05} r={0.004} c="#1C1C1E" rz={-0.6} />)}
            </group>
          ))}
          {/* the long dark tongue reaches up to the leaves */}
          <Rod p={[0.62, 0.02, 0]} h={0.3} r={0.035} c="#4A3A6B" rz={-1.2} />
        </group>
      </group>
    </group>
  )
}

/** A flat-topped acacia tree of the savanna: a forked trunk, spreading branches, layers of small
 * leaves in flat clouds, and white thorns. */
function Acacia() {
  return (
    <group>
      <Rod p={[0, 1.6, 0]} h={3.2} r={0.15} r2={0.26} c="#6B4A2E" />
      {[[-0.75, 3.9, 0.1, 0.55, 0.2], [0.7, 4, -0.1, -0.6, -0.2], [0.1, 4.2, 0.6, 0.05, 0.6], [-0.2, 4.1, -0.6, 0.1, -0.6]].map(([x, y, z, rz, rx]) => (
        <mesh key={`${x}${z}`} position={[x, y, z]} rotation={[rx, 0, rz]} castShadow><cylinderGeometry args={[0.06, 0.11, 1.8, 16]} /><meshStandardMaterial color="#6B4A2E" roughness={0.9} /></mesh>
      ))}
      {[[0, 5.05, 0, 2.4, 1.8, '#6E9A3A'], [-1.1, 4.85, 0.4, 1.3, 1, '#628E34'], [1.2, 4.9, -0.3, 1.4, 1.1, '#7DAA45'], [0.3, 5.35, 0.2, 1.7, 1.2, '#86B24E'], [-0.4, 5.2, -0.8, 1.2, 0.9, '#729F3E']].map(([x, y, z, w, d, c]) => (
        <Egg key={`${x}${z}`} s={[w as number, 0.32, d as number]} p={[x as number, y as number, z as number]} c={c as string} />
      ))}
      {[[-1.6, 0.5], [1.5, -0.6], [0.2, 1.3], [-0.6, -1.2], [1.9, 0.6], [-1.9, -0.5]].map(([x, z]) => <Point key={`${x}${z}`} p={[x, 4.75, z]} h={0.25} r={0.025} c="#F4F0E0" rz={Math.PI} />)}
    </group>
  )
}

/** A leafy tree: a trunk that widens at the roots, two branches, and a crown of round clumps in a few greens. */
function Tree({ greens = ['#3F9A3E', '#358A38', '#4FAA46'], h = 2.2 }: { greens?: string[]; h?: number }) {
  return (
    <group>
      <Rod p={[0, h / 2, 0]} h={h} r={0.2} r2={0.3} c="#7A5636" />
      {[1, -1].map((side) => <Point key={side} p={[side * 0.26, 0.1, side * 0.1]} h={0.3} r={0.14} c="#6E4C2E" rz={side * -1.2} />)}
      {[1, -1].map((side) => <Rod key={`b${side}`} p={[side * 0.42, h + 0.15, 0]} h={1} r={0.07} r2={0.12} c="#7A5636" rz={side * -0.7} />)}
      {[[0, h + 1, 0, 1.15, 0], [0.75, h + 0.6, 0.3, 0.8, 1], [-0.75, h + 0.6, -0.2, 0.85, 2], [0.2, h + 1.55, -0.2, 0.75, 2], [-0.35, h + 0.85, 0.65, 0.7, 1], [0.45, h + 1.2, -0.6, 0.7, 0]].map(([x, y, z, r, g]) => (
        <mesh key={`${x}${z}`} position={[x, y, z]} castShadow><sphereGeometry args={[r, 28, 20]} /><meshStandardMaterial color={greens[g]} roughness={0.9} /></mesh>
      ))}
    </group>
  )
}

/** A fern: toothed fronds arching out from the middle, in two greens. */
function Fern({ k = 1, seed = 0 }: { k?: number; seed?: number }) {
  return (
    <group scale={k} rotation-y={seed}>
      {Array.from({ length: 7 }, (_, j) => (
        <group key={j} rotation={[0, (j / 7) * Math.PI * 2, 0.55 + (j % 2) * 0.15]}>
          <mesh rotation-x={-Math.PI / 2} position={[0, 0.05, 0]} scale={0.38}>
            <shapeGeometry args={[FROND]} /><meshStandardMaterial color={j % 2 ? '#2F7A35' : '#3C8A3A'} side={2} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/** A small wooden signpost with a coloured board, one for each part of the park. */
function Signpost({ c, icon }: { c: string; icon: string }) {
  return (
    <group>
      <Rod p={[0, 0.7, 0]} h={1.4} r={0.06} c="#8A5A32" />
      <B s={[0.9, 0.5, 0.08]} p={[0, 1.15, 0]} c={c} />
      <B s={[0.98, 0.06, 0.1]} p={[0, 1.66, 0]} c="#8A5A32" />
      <mesh position={[0, 1.4, 0.05]}><circleGeometry args={[0.15, 32]} /><meshStandardMaterial color={icon} /></mesh>
    </group>
  )
}

/** A termite mound on the savanna: tall knobbly towers of red earth. */
function TermiteMound() {
  return (
    <group>
      <Point p={[0, 1.1, 0]} h={2.2} r={0.55} c="#B0703E" />
      <Point p={[0.4, 0.7, 0.15]} h={1.4} r={0.38} c="#A5683A" rz={-0.15} />
      <Point p={[-0.35, 0.55, -0.1]} h={1.1} r={0.33} c="#B97A46" rz={0.2} />
      <Egg s={[0.75, 0.3, 0.7]} p={[0, 0.1, 0]} c="#A5683A" />
      {[[0.2, 1.3, 0.3], [-0.15, 0.9, 0.38], [0.45, 0.6, 0.38]].map(([x, y, z]) => <mesh key={y} position={[x, y, z]}><sphereGeometry args={[0.05, 12, 8]} /><meshStandardMaterial color="#4A2A14" /></mesh>)}
    </group>
  )
}

/** A bamboo leaf spray: thin leaves fanning out from a node. */
function BambooLeaves({ y, a }: { y: number; a: number }) {
  return (
    <group position={[0, y, 0]} rotation-y={a}>
      {[-0.5, 0, 0.5, 1].map((d, j) => <Egg key={d} s={[0.55, 0.03, 0.09]} p={[0.42, -0.08 - j * 0.03, d * 0.12]} r={[0, d * 0.5, -0.45]} c={j % 2 ? '#5E9A35' : '#73AE45'} />)}
    </group>
  )
}

/** A giant panda sitting up like a person on the floor: white with black legs, arms, shoulder band,
 * ears and eye patches, chewing a bamboo stalk held in its front paws. Made from the black bear's shape. */
function Panda({ chew }: { chew: RefObject<Group | null> }) {
  const w = '#F4F2EA', k = '#1C1C1E'
  return (
    <group>
      <Egg s={[0.92, 1.05, 0.82]} p={[0, 1.15, 0]} c={w} />
      {/* the black band over the shoulders and the black front legs */}
      <Egg s={[0.97, 0.34, 0.86]} p={[0, 1.85, -0.02]} c={k} />
      {[1, -1].map((side) => (
        <group key={side}>
          <Egg s={[0.22, 0.6, 0.24]} p={[side * 0.42, 1.7, 0.5]} r={[1.05, 0, side * -0.35]} c={k} />
          <mesh position={[side * 0.2, 1.62, 0.95]}><sphereGeometry args={[0.17, 16, 12]} /><meshStandardMaterial color={k} /></mesh>
          {/* back legs stretched out in front, with pale pads */}
          <Egg s={[0.3, 0.27, 0.5]} p={[side * 0.5, 0.25, 0.45]} c={k} />
          <Egg s={[0.15, 0.13, 0.04]} p={[side * 0.5, 0.25, 0.94]} c="#4A4A52" />
        </group>
      ))}
      {/* the bamboo stalk, held up to the mouth */}
      <group position={[0.05, 1.6, 1.0]} rotation={[0, 0, -0.35]}>
        <Rod p={[0, 0.5, 0]} h={2.2} r={0.06} c="#7DB845" />
        {[-0.2, 0.4, 1].map((y) => <mesh key={y} position={[0, y, 0]}><cylinderGeometry args={[0.075, 0.075, 0.04, 10]} /><meshStandardMaterial color="#4F7F2A" /></mesh>)}
        <BambooLeaves y={1.55} a={0.4} />
        <BambooLeaves y={1.4} a={2.6} />
      </group>
      <group ref={chew} position={[0, 2.5, 0.05]}>
        <mesh castShadow><sphereGeometry args={[0.55, 28, 20]} /><meshStandardMaterial color={w} roughness={0.9} /></mesh>
        {[1, -1].map((side) => (
          <group key={side}>
            <mesh position={[side * 0.4, 0.42, -0.05]}><sphereGeometry args={[0.18, 16, 12]} /><meshStandardMaterial color={k} /></mesh>
            <Egg s={[0.13, 0.17, 0.06]} p={[side * 0.2, 0.08, 0.47]} r={[0, side * 0.3, side * 0.55]} c={k} />
            <mesh position={[side * 0.2, 0.1, 0.52]}><sphereGeometry args={[0.045, 12, 8]} /><meshStandardMaterial color="#3A2A1E" roughness={0.25} /></mesh>
            <Shine p={[side * 0.2 + 0.015, 0.12, 0.56]} r={0.014} />
          </group>
        ))}
        <Egg s={[0.25, 0.17, 0.2]} p={[0, -0.12, 0.42]} c={w} />
        <mesh position={[0, -0.04, 0.6]}><sphereGeometry args={[0.07, 16, 12]} /><meshStandardMaterial color="#111111" roughness={0.3} /></mesh>
      </group>
    </group>
  )
}

/** A eucalyptus tree: a pale, smooth trunk, thin branches and drooping grey-green leaves. With `fork`,
 * the trunk splits low, so a koala can sit in it. */
function Eucalyptus({ fork = false }: { fork?: boolean }) {
  const bark = '#E6DCCB'
  const leaves: [number, number, number, number, string][] = [[0, 5.6, 0, 1.3, '#8FAF94'], [1, 5.1, 0.3, 0.95, '#7E9F86'], [-1.1, 5.2, -0.2, 1, '#9DBBA2'], [0.3, 6.3, -0.3, 0.9, '#9DBBA2'], [-0.4, 5.9, 0.7, 0.8, '#7E9F86']]
  return (
    <group>
      <Rod p={[0, fork ? 1.3 : 2.3, 0]} h={fork ? 2.6 : 4.6} r={0.2} r2={0.3} c={bark} />
      {fork && [1, -1].map((side) => <Rod key={side} p={[side * 0.5, 3.7, -0.1]} h={2.6} r={0.12} r2={0.18} c={bark} rz={side * -0.38} />)}
      {[1, -1].map((side) => <Rod key={`b${side}`} p={[side * 0.6, 4.7, 0]} h={1.3} r={0.05} r2={0.09} c={bark} rz={side * -0.9} />)}
      {/* patches of peeling, darker bark */}
      {[0.8, 1.7].map((y) => <mesh key={y} position={[0.05, y, 0.26]} scale={[1, 1.6, 0.3]}><sphereGeometry args={[0.1, 10, 8]} /><meshStandardMaterial color="#B9A98E" /></mesh>)}
      {leaves.map(([x, y, z, r, c]) => (
        <mesh key={`${x}${z}`} position={[x, y, z]} scale={[1, 0.75, 1]} castShadow><sphereGeometry args={[r, 20, 14]} /><meshStandardMaterial color={c} roughness={0.95} /></mesh>
      ))}
      {/* long thin leaves hanging down from the crown */}
      {leaves.flatMap(([x, y, z, r], i) => [0, 1, 2].map((j) => {
        const a = i * 1.9 + j * 2.1
        return <Egg key={`l${i}${j}`} s={[0.05, 0.3, 0.1]} p={[x + Math.cos(a) * r * 0.8, y - r * 0.6, z + Math.sin(a) * r * 0.8]} c="#7E9F86" />
      }))}
    </group>
  )
}

/** A red kangaroo mother: big back legs and long feet, a thick tail resting on the ground, short arms,
 * long ears, and a joey peeking out of the pouch on her belly. She faces +x. */
function Kangaroo({ joey }: { joey: RefObject<Group | null> }) {
  const c = '#C0653A', pale = '#E3A57E', dark = '#8E4424'
  return (
    <group>
      {/* the thick tail, from the hips down to the ground behind her */}
      <Rod p={[-1.1, 0.44, 0]} h={1.8} r={0.06} r2={0.2} c={c} rz={1.99} />
      {[1, -1].map((side) => (
        <group key={side}>
          <Egg s={[0.45, 0.5, 0.22]} p={[-0.1, 0.72, side * 0.24]} c={c} />
          <Rod p={[-0.15, 0.3, side * 0.24]} h={0.5} r={0.07} c={c} rz={-0.3} />
          <Egg s={[0.5, 0.07, 0.11]} p={[0.15, 0.06, side * 0.22]} c={dark} />
          {/* short arms with small dark paws */}
          <Rod p={[0.55, 1.6, side * 0.17]} h={0.5} r={0.05} c={c} rz={0.5} />
          <mesh position={[0.68, 1.37, side * 0.17]}><sphereGeometry args={[0.06, 10, 8]} /><meshStandardMaterial color={dark} /></mesh>
          {/* long ears and dark eyes */}
          <Egg s={[0.06, 0.24, 0.1]} p={[0.32, 2.48, side * 0.1]} r={[side * 0.25, 0, 0.25]} c={c} />
          <Egg s={[0.03, 0.16, 0.06]} p={[0.34, 2.46, side * 0.12]} r={[side * 0.25, 0, 0.25]} c={pale} />
          <mesh position={[0.56, 2.25, side * 0.13]}><sphereGeometry args={[0.04, 12, 8]} /><meshStandardMaterial color="#1C1C1E" roughness={0.2} /></mesh>
          <Shine p={[0.585, 2.27, side * 0.15]} r={0.011} />
        </group>
      ))}
      <Egg s={[0.42, 0.78, 0.4]} p={[0.1, 1.35, 0]} r={[0, 0, -0.35]} c={c} />
      <Egg s={[0.28, 0.58, 0.33]} p={[0.24, 1.25, 0]} r={[0, 0, -0.35]} c={pale} />
      {/* the pouch: its lip on her belly, and the joey's head peeking over it */}
      <group ref={joey} position={[0.5, 1.14, 0]}>
        <mesh><sphereGeometry args={[0.12, 16, 12]} /><meshStandardMaterial color={c} /></mesh>
        <Egg s={[0.09, 0.06, 0.07]} p={[0.11, -0.02, 0]} c={pale} />
        {[1, -1].map((side) => <Egg key={side} s={[0.03, 0.09, 0.04]} p={[-0.02, 0.13, side * 0.05]} r={[side * 0.3, 0, 0.3]} c={c} />)}
        {[1, -1].map((side) => <mesh key={`e${side}`} position={[0.08, 0.04, side * 0.07]}><sphereGeometry args={[0.022, 8, 6]} /><meshStandardMaterial color="#1C1C1E" /></mesh>)}
      </group>
      <Egg s={[0.2, 0.2, 0.3]} p={[0.43, 0.9, 0]} c={pale} />
      <group position={[0.45, 2.18, 0]}>
        <Egg s={[0.26, 0.21, 0.19]} c={c} />
        <Egg s={[0.22, 0.12, 0.12]} p={[0.22, -0.06, 0]} c={c} />
        <mesh position={[0.43, -0.05, 0]}><sphereGeometry args={[0.04, 10, 8]} /><meshStandardMaterial color="#2A1A10" /></mesh>
      </group>
    </group>
  )
}

/** A koala, facing +z: grey fur, a pale chest, big round fluffy ears, a big dark nose and strong arms
 * holding the branches; a little joey rides on her back, peeking over her shoulder. */
function KoalaBody({ head }: { head: RefObject<Group | null> }) {
  const c = '#8E959D', pale = '#E4E0D8'
  return (
    <group>
      <Egg s={[0.36, 0.44, 0.32]} p={[0, 0.1, 0]} c={c} />
      <Egg s={[0.24, 0.32, 0.12]} p={[0, 0.08, 0.24]} c={pale} />
      {[1, -1].map((side) => (
        <group key={side}>
          <Egg s={[0.1, 0.3, 0.11]} p={[side * 0.34, 0.3, 0.1]} r={[0, 0, side * -0.9]} c={c} />
          <Egg s={[0.13, 0.1, 0.18]} p={[side * 0.24, -0.3, 0.14]} c={c} />
        </group>
      ))}
      <group ref={head} position={[0, 0.62, 0.04]}>
        <mesh castShadow><sphereGeometry args={[0.3, 24, 18]} /><meshStandardMaterial color={c} roughness={0.95} /></mesh>
        {[1, -1].map((side) => (
          <group key={side}>
            <mesh position={[side * 0.3, 0.17, -0.02]} scale={[1, 1, 0.55]}><sphereGeometry args={[0.17, 16, 12]} /><meshStandardMaterial color={c} /></mesh>
            <mesh position={[side * 0.3, 0.17, 0.06]} scale={[1, 1, 0.4]}><sphereGeometry args={[0.11, 14, 10]} /><meshStandardMaterial color="#F4F1EA" roughness={1} /></mesh>
            <mesh position={[side * 0.12, 0.06, 0.25]}><sphereGeometry args={[0.035, 12, 8]} /><meshStandardMaterial color="#1C1C1E" roughness={0.2} /></mesh>
            <Shine p={[side * 0.12 + 0.01, 0.075, 0.28]} r={0.01} />
          </group>
        ))}
        <Egg s={[0.08, 0.12, 0.07]} p={[0, -0.06, 0.28]} c="#2A2A2E" />
      </group>
      {/* her joey, on her back, peeks over her shoulder */}
      <group position={[0.24, 0.5, -0.24]} scale={0.45}>
        <mesh><sphereGeometry args={[0.3, 20, 14]} /><meshStandardMaterial color={c} /></mesh>
        {[1, -1].map((side) => <mesh key={side} position={[side * 0.28, 0.16, 0]} scale={[1, 1, 0.55]}><sphereGeometry args={[0.15, 12, 10]} /><meshStandardMaterial color={c} /></mesh>)}
        <Egg s={[0.08, 0.11, 0.07]} p={[0, -0.05, 0.28]} c="#2A2A2E" />
        {[1, -1].map((side) => <mesh key={`e${side}`} position={[side * 0.12, 0.06, 0.25]}><sphereGeometry args={[0.04, 10, 8]} /><meshStandardMaterial color="#1C1C1E" /></mesh>)}
      </group>
    </group>
  )
}

/** A little songbird: a blue body, a pale belly, an orange beak, a forked tail, and two wings that flap. */
function Bird({ wings }: { wings: RefObject<(Group | null)[]> }) {
  return (
    <group>
      <Egg s={[0.42, 0.26, 0.26]} c="#5C8FC9" />
      <Egg s={[0.3, 0.15, 0.2]} p={[0.04, -0.1, 0]} c="#E9EEF5" />
      <mesh position={[0.38, 0.14, 0]}><sphereGeometry args={[0.17, 20, 16]} /><meshStandardMaterial color="#5C8FC9" /></mesh>
      <Point p={[0.6, 0.12, 0]} h={0.18} r={0.05} c="#F2A33A" rz={-Math.PI / 2} />
      {[1, -1].map((side) => <mesh key={side} position={[0.47, 0.2, side * 0.12]}><sphereGeometry args={[0.03, 10, 8]} /><meshStandardMaterial color="#1C1C1E" /></mesh>)}
      {[1, -1].map((side) => <Egg key={`t${side}`} s={[0.28, 0.03, 0.08]} p={[-0.52, 0.04, side * 0.06]} r={[0, side * 0.3, 0.15]} c="#3F6FA8" />)}
      {[1, -1].map((side, i) => (
        <group key={`w${side}`} ref={(g) => { wings.current[i] = g }} position={[0.04, 0.12, side * 0.14]} scale={[1, 1, side]}>
          <Egg s={[0.3, 0.035, 0.55]} p={[-0.06, 0, 0.5]} c="#3F6FA8" />
        </group>
      ))}
    </group>
  )
}

/** A food-chain board on two posts: grass, a grasshopper, a frog and a heron, joined by arrows. */
function FoodChainBoard() {
  return (
    <group>
      {[-1.7, 1.7].map((x) => <Rod key={x} p={[x, 0.9, 0]} h={1.8} r={0.08} c="#8A5A32" />)}
      <B s={[3.9, 1.3, 0.12]} p={[0, 0.9, 0]} c="#F4ECD8" />
      <B s={[4.06, 0.1, 0.18]} p={[0, 2.2, 0]} c="#8A5A32" />
      <B s={[4.06, 0.1, 0.18]} p={[0, 0.82, 0]} c="#8A5A32" />
      {/* grass */}
      {[-0.12, 0, 0.12].map((x, i) => <Point key={x} p={[-1.45 + x, 1.45, 0.1]} h={0.5 + (i % 2) * 0.12} r={0.05} c="#4E9A3E" rz={x * 1.5} />)}
      {/* a grasshopper */}
      <group position={[-0.5, 1.48, 0.12]}>
        <Egg s={[0.26, 0.08, 0.08]} c="#7DBA3A" />
        <mesh position={[0.24, 0.04, 0]}><sphereGeometry args={[0.08, 14, 10]} /><meshStandardMaterial color="#7DBA3A" /></mesh>
        <Rod p={[-0.05, 0.1, 0]} h={0.3} r={0.02} c="#5E9A2A" rz={0.9} />
        <Rod p={[0.3, 0.16, 0]} h={0.22} r={0.01} c="#5E9A2A" rz={-0.6} />
      </group>
      {/* a frog */}
      <group position={[0.5, 1.44, 0.12]}>
        <Egg s={[0.22, 0.15, 0.12]} c="#5DBB4A" />
        {[-0.09, 0.09].map((x) => <mesh key={x} position={[x, 0.15, 0.04]}><sphereGeometry args={[0.06, 12, 10]} /><meshStandardMaterial color="#1C1C1E" /></mesh>)}
      </group>
      {/* a heron */}
      <group position={[1.45, 1.36, 0.12]}>
        <Egg s={[0.2, 0.12, 0.08]} c="#B9C2CC" />
        <Rod p={[0.1, 0.24, 0]} h={0.34} r={0.03} c="#B9C2CC" rz={-0.3} />
        <mesh position={[0.18, 0.42, 0]}><sphereGeometry args={[0.06, 12, 10]} /><meshStandardMaterial color="#B9C2CC" /></mesh>
        <Point p={[0.3, 0.42, 0]} h={0.18} r={0.025} c="#E8B23A" rz={-Math.PI / 2} />
        {[-0.05, 0.05].map((x) => <Rod key={x} p={[x, -0.2, 0]} h={0.3} r={0.012} c="#C98A3A" />)}
      </group>
      {/* arrows: "is eaten by" */}
      {[-1, 0, 1].map((x) => (
        <group key={x} position={[x, 1.45, 0.1]}>
          <Rod p={[-0.05, 0, 0]} h={0.2} r={0.025} c="#E8A33A" rz={Math.PI / 2} />
          <Point p={[0.1, 0, 0]} h={0.12} r={0.06} c="#E8A33A" rz={-Math.PI / 2} />
        </group>
      ))}
    </group>
  )
}

/** A stick insect: a long, thin brown body, six long thin legs and two feelers, like one more twig. */
function StickInsect() {
  return (
    <group>
      <Rod p={[0, 0, 0]} h={1.3} r={0.035} c="#8E6E46" rz={Math.PI / 2} />
      <Rod p={[0.78, 0.06, 0]} h={0.3} r={0.012} c="#8E6E46" rz={-1.3} ry={0.3} />
      <Rod p={[0.78, 0.06, 0]} h={0.3} r={0.012} c="#8E6E46" rz={-1.3} ry={-0.3} />
      {[-0.35, 0.05, 0.4].flatMap((x) => [1, -1].map((side) => (
        <Rod key={`${x}${side}`} p={[x, -0.08, side * 0.14]} h={0.36} r={0.01} c="#8E6E46" rz={0.5} ry={side * 1.2} />
      )))}
    </group>
  )
}

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const fly = useRef<Group>(null)
  const bWings = useRef<(Group | null)[]>([])
  const bees = useRef<(Group | null)[]>([])
  const beeWings = useRef<(Group | null)[]>([])
  const throat = useRef<Mesh>(null)
  const tads = useRef<(Group | null)[]>([])
  const ears = useRef<(Group | null)[]>([])
  const trunk = useRef<(Group | null)[]>([])
  const calfEars = useRef<(Group | null)[]>([])
  const calfTrunk = useRef<(Group | null)[]>([])
  const panda = useRef<Group>(null)
  const roo = useRef<Group>(null)
  const joey = useRef<Group>(null)
  const koalaHead = useRef<Group>(null)
  const cub = useRef<Group>(null)
  const catTail = useRef<Group>(null)
  const cat = useRef<Group>(null)
  const neck = useRef<Group>(null)
  const calfNeck = useRef<Group>(null)
  const bird = useRef<Group>(null)
  const birdWings = useRef<(Group | null)[]>([])
  const stick = useRef<Group>(null)
  const time = useRef(2)

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    // The butterfly flies slow loops round the milkweed, flapping.
    if (fly.current) {
      const a = t * 0.5
      fly.current.position.set(Math.cos(a) * 1.9, 3.6 + Math.sin(a * 2) * 0.5, Math.sin(a) * 1.4)
      fly.current.rotation.y = -a - Math.PI / 2
    }
    const flap = still ? 0.3 : Math.sin(t * 7) * 0.7
    bWings.current.forEach((w) => { if (w) w.rotation.x = flap })
    // Bees buzz round the hive in little loops; their wings beat too fast to see.
    bees.current.forEach((g, i) => {
      if (!g) return
      const a = t * (0.9 + i * 0.15) + i * 2.1
      g.position.set(Math.cos(a) * (1.8 + i * 0.3), 2 + Math.sin(a * 3) * 0.3 + i * 0.4, Math.sin(a) * (1.4 + i * 0.2))
      g.rotation.y = -a - Math.PI / 2
    })
    beeWings.current.forEach((w, i) => { if (w) w.rotation.x = still ? 0.3 : Math.sin(t * 40 + i) * 0.5 })
    // The frog's throat puffs in and out.
    throat.current?.scale.setScalar(still ? 1 : 1 + Math.max(0, Math.sin(t * 2.5)) * 0.35)
    // Tadpoles wiggle round the lily pads.
    tads.current.forEach((g, i) => {
      if (!g) return
      const a = t * 0.4 + i * 1.6
      g.position.set(Math.cos(a) * (2.6 + (i % 2) * 0.6), 0.12, Math.sin(a) * 1.8)
      g.rotation.y = -a - Math.PI / 2 + (still ? 0 : Math.sin(t * 8 + i) * 0.25)
    })
    // The elephants flap their ears to cool down and swing their trunks.
    const ear = still ? 0 : Math.sin(t * 1.3) * 0.35
    ears.current.forEach((g, i) => { if (g) g.rotation.y = (i ? -1 : 1) * ear })
    calfEars.current.forEach((g, i) => { if (g) g.rotation.y = (i ? -1 : 1) * (still ? 0 : Math.sin(t * 1.6 + 1) * 0.35) })
    trunk.current.forEach((g, j) => { if (g) g.rotation.z = (j ? 0.12 : 0.15) + (still ? 0 : Math.sin(t * 0.8 - j * 0.3) * 0.08) })
    calfTrunk.current.forEach((g, j) => { if (g) g.rotation.z = (j ? 0.2 : 0.2) + (still ? 0 : Math.sin(t * 1.1 - j * 0.3) * 0.08) })
    // The panda chews its bamboo, nodding a little.
    if (panda.current) panda.current.rotation.x = still ? 0 : Math.sin(t * 3) * 0.06
    // The bear cub climbs up the trunk and slides back down; the leopard cat pads to and fro, tail swinging.
    if (cub.current) cub.current.position.y = 0.6 + (still ? 1 : (1 - Math.cos(t * 0.7)) * 1.1)
    if (catTail.current) catTail.current.rotation.y = still ? 0 : Math.sin(t * 2.2) * 0.5
    if (cat.current) {
      const a = Math.sin(t * 0.35)
      cat.current.position.x = still ? 0 : a * 0.9
      cat.current.rotation.y = still ? 0 : (Math.cos(t * 0.35) >= 0 ? 0 : Math.PI)
    }
    // The giraffes sway their necks as they eat.
    if (neck.current) neck.current.rotation.z = still ? 0 : Math.sin(t * 0.8) * 0.05
    if (calfNeck.current) calfNeck.current.rotation.z = still ? 0 : Math.sin(t * 1.1 + 1) * 0.08
    // The kangaroo hops twice now and then, then rests; her joey peeks out of the pouch and back in.
    if (roo.current) {
      const p = (t * 0.25) % 1
      roo.current.position.y = still || p > 0.4 ? 0 : Math.abs(Math.sin((p / 0.4) * Math.PI * 2)) * 0.55
    }
    if (joey.current) joey.current.position.y = 1.14 + (still ? 0.04 : Math.max(0, Math.sin(t * 0.7)) * 0.1 - 0.05)
    // The koala turns its head slowly as it chews.
    if (koalaHead.current) koalaHead.current.rotation.y = still ? 0 : Math.sin(t * 0.5) * 0.25
    // The bird flies wide loops round its perch, flapping; with reduced motion it sits on the perch.
    if (bird.current) {
      const a = -t * 0.6
      if (still) bird.current.position.set(0, 2.42, 0)
      else bird.current.position.set(Math.cos(a) * 2.2, 3.2 + Math.sin(a * 2) * 0.35, Math.sin(a) * 1.6)
      bird.current.rotation.y = still ? 0 : -a + Math.PI
    }
    birdWings.current.forEach((w) => { if (w) w.rotation.x = still ? -0.9 : Math.sin(t * 9) * 0.6 })
    // The stick insect sways a little, like a twig in the wind.
    if (stick.current) stick.current.rotation.x = still ? 0 : Math.sin(t * 0.9) * 0.08
  })

  const s = (id: string, where: V3, children: ReactNode) => (
    <Spot id={id} live={live.has(id)} at={where} spots={spots}>{children}</Spot>
  )

  return (
    <>
      <color attach="background" args={['#BFE6FA']} />
      <hemisphereLight args={['#FFFFFF', '#8FAF6F', 1.6]} />
      <directionalLight position={[-14, 24, 16]} intensity={2.1} castShadow shadow-mapSize={[4096, 4096]}
        shadow-camera-left={-40} shadow-camera-right={40} shadow-camera-top={20} shadow-camera-bottom={-16} />

      {/* the land zones: meadow, pond, Asian forest, African savanna and Australia's red earth, each with its own ground */}
      {([[-18, 12, '#8CCB5E'], [-6, 12, '#7DBF5A'], [6.5, 13, '#6FAE52'], [18, 10, '#D9C27A'], [30, 14, '#C9733F']] as const).map(([x, w, c]) => (
        <B key={x} s={[w, 0.6, 28]} p={[x, -0.6, -6]} c={c} />
      ))}
      <B s={[47, 2.6, 28]} p={[-0.5, -3.2, -6]} c="#9C7A52" />
      <B s={[14, 2.6, 28]} p={[30, -3.2, -6]} c="#9A4E2C" />
      {/* a low wooden fence between the land zones */}
      {[-12, 0, 13, 23].map((x) => (
        <group key={x} position={[x, 0, -2]}>
          {[-8, -6.5, -5, -3.5, -2, -0.5, 1, 2.5, 4, 5.5, 7].map((z, i) => (
            <group key={z} position={[0, 0, z]}>
              <Rod p={[0, 0.5, 0]} h={1} r={0.09} c={i % 2 ? '#94603A' : '#9A6538'} />
              <Point p={[0, 1.07, 0]} h={0.14} r={0.1} c="#85552F" />
            </group>
          ))}
          {[0.35, 0.75].map((y) => <B key={y} s={[0.08, 0.1, 15]} p={[0, y, -0.5]} c="#B07A4A" />)}
        </group>
      ))}
      {/* the far hills stand on the land's back strip, so no sky shows under them; then trees and the sun */}
      <mesh position={[-14, 0, -16]} scale={[10, 6, 3.9]}><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#79B356" /></mesh>
      <mesh position={[4, 0, -16]} scale={[9, 6.5, 3.9]}><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#4F8F45" /></mesh>
      <mesh position={[18, 0, -16]} scale={[5, 3.5, 3.9]}><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#B9A65E" /></mesh>
      <mesh position={[31, 0, -16]} scale={[6.5, 1.8, 3.9]}><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#B8592E" /></mesh>
      <mesh position={[-26, 22, -30]}><sphereGeometry args={[2, 32, 24]} /><meshBasicMaterial color="#FFD23F" /></mesh>
      {[[-20, -10], [-9, -11], [-14, -12], [-23, -15], [-6, -15]].map(([x, z], i) => (
        <group key={x} position={[x, 0, z]} scale={0.8 + (i % 2) * 0.3} rotation-y={i * 1.3}>
          <Tree greens={i % 2 ? ['#3F9A3E', '#358A38', '#5CB04F'] : ['#4AA344', '#3C913C', '#66B856']} h={1.6} />
        </group>
      ))}

      {/* grass in every zone, many small flowers, rocks and pebbles: each kind drawn in one go */}
      <Many at={MEADOW_GRASS}><coneGeometry args={[0.045, 0.55, 6]} /><meshStandardMaterial color="#4FA34A" /></Many>
      <Many at={MEADOW_GRASS2}><coneGeometry args={[0.04, 0.45, 6]} /><meshStandardMaterial color="#63B556" /></Many>
      <Many at={POND_GRASS}><coneGeometry args={[0.045, 0.6, 6]} /><meshStandardMaterial color="#4A9C46" /></Many>
      <Many at={FOREST_GRASS}><coneGeometry args={[0.045, 0.5, 6]} /><meshStandardMaterial color="#2F7A35" /></Many>
      <Many at={SAVANNA_GRASS}><coneGeometry args={[0.05, 0.95, 6]} /><meshStandardMaterial color="#C2A852" /></Many>
      <Many at={SPINIFEX}><coneGeometry args={[0.035, 0.5, 5]} /><meshStandardMaterial color="#C9B458" /></Many>
      <Many at={STEMS}><cylinderGeometry args={[0.018, 0.018, 1, 6]} /><meshStandardMaterial color="#3E8A3E" /></Many>
      {['#FF8FB1', '#FFFFFF', '#B46BD6'].map((c, i) => <Many key={c} at={HEADS[i]}><sphereGeometry args={[0.13, 16, 8]} /><meshStandardMaterial color={c} /></Many>)}
      <Many at={MIDDLES}><sphereGeometry args={[0.05, 10, 8]} /><meshStandardMaterial color="#FFD23F" /></Many>
      <Many at={ROCKS} shadow><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#9C9A94" roughness={0.95} flatShading /></Many>
      <Many at={RED_ROCKS} shadow><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#A5522E" roughness={0.95} flatShading /></Many>
      <Many at={PEBBLES}><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#A8A196" roughness={0.9} flatShading /></Many>
      {/* a signpost at the front of each part of the park */}
      {([[-22.8, 7, '#F4B942', '#FF8FB1'], [-11, 7, '#5FA8D3', '#5DBB4A'], [0.8, 7.3, '#3C7A3A', '#F4F0E0'], [14.2, 7, '#C98A3A', '#F2C46B'], [24.4, 7.3, '#B5532B', '#8FAF94']] as const).map(([x, z, c, icon]) => (
        <group key={x} position={[x, 0, z]} rotation-y={0.15}><Signpost c={c} icon={icon} /></group>
      ))}
      {[[-22, 4], [-14, 5], [-19, -6], [-13, -1], [-23, -2]].map(([x, z], i) => (
        <group key={`f${x}${z}`} position={[x, 0, z]}><Flower c={['#FF8FB1', '#FFFFFF', '#B46BD6'][i % 3]} k={0.7} /></group>
      ))}

      {/* the monarch butterfly and the milkweed plant: eggs, a caterpillar and a green chrysalis on it */}
      {s('butterfly', [-18.8, 0, 0], <>
        {[[0, 0], [0.4, 0.3], [-0.3, 0.4]].map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <Rod p={[0, 1.5 + i * 0.2, 0]} h={3 + i * 0.4} r={0.06} c="#5E8F3E" />
            {[0.9, 1.6, 2.3].map((y, j) => [1, -1].map((side) => <Egg key={`${y}${side}`} s={[0.5, 0.05, 0.2]} p={[side * 0.4, y + i * 0.1, 0]} r={[0, j, side * 0.3]} c="#6FA85A" />))}
            <group position={[0, 3.1 + i * 0.4, 0]}>
              {Array.from({ length: 9 }, (_, j) => <mesh key={j} position={[Math.cos(j * 2.4) * 0.25, Math.sin(j * 1.3) * 0.08, Math.sin(j * 2.4) * 0.25]}><sphereGeometry args={[0.1, 10, 8]} /><meshStandardMaterial color="#E58AB5" /></mesh>)}
            </group>
          </group>
        ))}
        {/* the caterpillar: yellow, black and white stripes */}
        <group position={[0.55, 1.68, 0.05]} rotation-z={0.25}>
          {Array.from({ length: 9 }, (_, j) => <mesh key={j} position={[j * 0.11 - 0.45, 0.06, 0]}><sphereGeometry args={[0.08, 12, 10]} /><meshStandardMaterial color={['#FFD23F', '#1B1B1B', '#FFFFFF'][j % 3]} /></mesh>)}
          {[1, -1].map((side) => <Rod key={side} p={[0.48, 0.18, side * 0.04]} h={0.18} r={0.012} c="#1B1B1B" rz={-0.5} />)}
        </group>
        {/* the chrysalis hangs under a leaf, green with gold dots */}
        <group position={[-0.45, 2, 0]}>
          <Rod p={[0, 0.08, 0]} h={0.12} r={0.015} c="#1B1B1B" />
          <Egg s={[0.13, 0.22, 0.13]} p={[0, -0.15, 0]} c="#58C27A" />
          {[0, 1.5, 3].map((a) => <mesh key={a} position={[Math.cos(a) * 0.12, -0.08, Math.sin(a) * 0.12]}><sphereGeometry args={[0.02, 6, 6]} /><meshBasicMaterial color="#FFD23F" /></mesh>)}
        </group>
        <group ref={fly}><Butterfly wings={bWings} /></group>
      </>)}

      {/* the bees' hive on a stand, with sunflowers round it */}
      {s('honeybee', [-15, 0, -5], <>
        <B s={[1.6, 1, 1.6]} c="#9A6538" />
        {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} position={[0, 1.15 + i * 0.32, 0]} rotation-x={Math.PI / 2} castShadow><torusGeometry args={[0.95 - i * 0.14, 0.2, 12, 32]} /><meshStandardMaterial color={i % 2 ? '#E0B25C' : '#D4A24A'} roughness={0.95} /></mesh>)}
        <mesh position={[0, 1.15 + 1.8, 0]}><sphereGeometry args={[0.25, 16, 12]} /><meshStandardMaterial color="#D4A24A" /></mesh>
        <mesh position={[0, 1.2, 0.95]} scale={[1, 0.6, 0.3]}><sphereGeometry args={[0.2, 16, 10]} /><meshStandardMaterial color="#2A1D12" /></mesh>
        {[0, 1, 2].map((i) => <group key={i} ref={(g) => { bees.current[i] = g }}><Bee wings={beeWings} n={i} /></group>)}
        {[[1.8, 0.8, 2.6], [-1.6, 1.2, 3], [2.2, -1.3, 2.3]].map(([x, z, h]) => <group key={x} position={[x, 0, z]}><Sunflower h={h} /></group>)}
      </>)}

      {/* a fly resting on a big flower: its eyes are made of many tiny lenses */}
      {s('fly-eyes', [-10.2, 0, 3.6], <>
        <Rod p={[0, 1, 0]} h={2} r={0.07} c="#3E8A3E" />
        <Egg s={[0.55, 0.06, 0.3]} p={[0.35, 0.8, 0]} r={[0, 0, 0.4]} c="#4FA34A" />
        <group position={[0, 2.05, 0]}>
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2
            return <Egg key={i} s={[0.5, 0.06, 0.22]} p={[Math.cos(a) * 0.5, 0, Math.sin(a) * 0.5]} r={[0, -a, 0.15]} c="#FFFFFF" />
          })}
          <mesh position={[0, 0.05, 0]} scale={[1, 0.4, 1]}><sphereGeometry args={[0.28, 20, 12]} /><meshStandardMaterial color="#FFC21A" /></mesh>
          <group position={[0, 0.5, 0]} rotation-y={-0.5} scale={1.15}>
            <Egg s={[0.4, 0.3, 0.3]} p={[0, 0.05, 0]} c="#3A3A3A" />
            <Egg s={[0.5, 0.26, 0.3]} p={[-0.6, 0, 0]} c="#6B6B6B" />
            {[-0.45, -0.75].map((x) => <Egg key={x} s={[0.06, 0.25, 0.31]} p={[x, 0.01, 0]} c="#2A2A2A" />)}
            <mesh position={[0.45, 0.08, 0]}><sphereGeometry args={[0.24, 20, 14]} /><meshStandardMaterial color="#3A3A3A" /></mesh>
            <FlyEye p={[0.55, 0.15, 0.22]} />
            <FlyEye p={[0.55, 0.15, -0.22]} />
            {[1, -1].map((side) => (
              <mesh key={side} position={[-0.45, 0.3, side * 0.35]} rotation={[-Math.PI / 2, 0, side * -0.35]} scale={[0.7, 0.3, 1]}><circleGeometry args={[1, 24]} /><meshStandardMaterial color="#EAF4FF" transparent opacity={0.5} side={2} /></mesh>
            ))}
            {[-0.2, 0.05, 0.3].flatMap((x) => [1, -1].map((side) => <Rod key={`${x}${side}`} p={[x, -0.25, side * 0.25]} h={0.5} r={0.02} c="#1B1B1B" rz={0.15} ry={side * 0.6} />))}
          </group>
        </group>
      </>)}

      {/* the pond: lily pads, a water lily, reeds with brown tops, and a clump of frog eggs */}
      <group position={[-5.5, 0.03, 0]}>
        <mesh rotation-x={-Math.PI / 2} scale={[1.3, 1, 1]}><circleGeometry args={[4, 64]} /><meshStandardMaterial color="#4FA3D9" roughness={0.3} /></mesh>
        <mesh rotation-x={-Math.PI / 2} position={[0, -0.01, 0]} scale={[1.3, 1, 1]}><ringGeometry args={[4, 4.5, 64]} /><meshStandardMaterial color="#B49A6A" /></mesh>
        {[[-2.4, 1.2, 0.7], [2.6, -0.8, 0.6], [1.6, 2, 0.5], [-1.6, -2, 0.55]].map(([x, z, r], i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, i * 1.7]} position={[x, 0.04, z]}><circleGeometry args={[r, 32, 0.25, Math.PI * 2 - 0.5]} /><meshStandardMaterial color="#3E9A4A" side={2} /></mesh>
        ))}
        <group position={[1.6, 0.06, 2]}>
          {Array.from({ length: 8 }, (_, i) => <Egg key={i} s={[0.24, 0.07, 0.1]} p={[Math.cos(i * 0.785) * 0.18, 0.1, Math.sin(i * 0.785) * 0.18]} r={[0, -i * 0.785, 0.5]} c="#FFB3CF" />)}
          <mesh position={[0, 0.15, 0]}><sphereGeometry args={[0.08, 10, 8]} /><meshStandardMaterial color="#FFD23F" /></mesh>
        </group>
        {[[-4.8, -1], [-4.6, 0.2], [4.9, 1], [4.6, -1.6], [-4.2, 1.4]].map(([x, z], i) => (
          <group key={`r${i}`} position={[x, 0, z]}>
            <Rod p={[0, 1.1, 0]} h={2.2 + (i % 2) * 0.4} r={0.04} c="#5E8F3E" />
            <Rod p={[0, 2.2 + (i % 2) * 0.2, 0]} h={0.5} r={0.1} c="#7A4B2A" />
          </group>
        ))}
        <group position={[-1.2, 0.08, 2.4]}>
          {Array.from({ length: 12 }, (_, i) => (
            <group key={i} position={[Math.cos(i * 2.4) * 0.35 * Math.sqrt(i / 12), 0.05 + (i % 3) * 0.06, Math.sin(i * 2.4) * 0.35 * Math.sqrt(i / 12)]}>
              <mesh><sphereGeometry args={[0.1, 12, 10]} /><meshStandardMaterial color="#DDEFF5" transparent opacity={0.7} /></mesh>
              <mesh><sphereGeometry args={[0.035, 8, 6]} /><meshStandardMaterial color="#1B1B1B" /></mesh>
            </group>
          ))}
        </group>
        {[0, 1, 2, 3].map((i) => (
          <group key={`t${i}`} ref={(g) => { tads.current[i] = g }}>
            <Egg s={[0.16, 0.1, 0.12]} c="#2E3A2A" />
            <mesh position={[-0.28, 0, 0]} rotation-x={-Math.PI / 2} scale={[0.25, 0.07, 1]}><circleGeometry args={[1, 16]} /><meshStandardMaterial color="#4A5A44" side={2} /></mesh>
          </group>
        ))}
      </group>

      {/* the frog on the biggest lily pad */}
      {s('frog', [-8.4, 0.05, 1.2], <group scale={1.5}>
        <mesh rotation={[-Math.PI / 2, 0, 0.5]}><circleGeometry args={[1, 40, 0.25, Math.PI * 2 - 0.5]} /><meshStandardMaterial color="#2F8A3E" side={2} /></mesh>
        <group rotation-y={0.4} position={[0, 0.05, 0]}>
          <Egg s={[0.75, 0.5, 0.6]} p={[0, 0.45, 0]} r={[0, 0, 0.3]} c="#5DBB4A" />
          <Egg s={[0.55, 0.3, 0.45]} p={[0.05, 0.3, 0]} r={[0, 0, 0.3]} c="#E8F0B0" />
          <mesh ref={throat} position={[0.5, 0.4, 0]}><sphereGeometry args={[0.22, 16, 12]} /><meshStandardMaterial color="#F5F0C0" /></mesh>
          {/* big eyes on top, golden with a dark slit */}
          {[1, -1].map((side) => (
            <group key={side} position={[0.42, 0.95, side * 0.25]}>
              <mesh><sphereGeometry args={[0.2, 20, 16]} /><meshStandardMaterial color="#5DBB4A" /></mesh>
              <mesh position={[0.08, 0.06, side * 0.06]}><sphereGeometry args={[0.15, 20, 16]} /><meshStandardMaterial color="#F2C230" /></mesh>
              <mesh position={[0.17, 0.08, side * 0.09]} scale={[0.3, 0.4, 1]}><sphereGeometry args={[0.1, 16, 12]} /><meshStandardMaterial color="#111111" roughness={0.15} /></mesh>
              <Shine p={[0.2, 0.13, side * 0.11]} r={0.022} />
            </group>
          ))}
          <mesh position={[0.62, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.32, 0.02, 6, 24, Math.PI]} /><meshStandardMaterial color="#2E6A2A" /></mesh>
          {[[-0.3, 0.75], [-0.4, 1.2], [-0.1, 1.05], [-0.5, 0.9], [0.05, 0.8], [-0.2, 1.3]].map(([x, z]) => <Egg key={z} s={[0.09, 0.05, 0.09]} p={[x, 0.78 - Math.abs(x) * 0.2, (z - 1) * 0.35]} c="#2F7A2E" />)}
          {[1, -1].map((side) => <Egg key={`ridge${side}`} s={[0.45, 0.04, 0.04]} p={[-0.1, 0.72, side * 0.26]} r={[0, 0, 0.3]} c="#8FD06A" />)}
          {/* folded back legs with webbed feet, and front legs */}
          {[1, -1].map((side) => (
            <group key={side}>
              <Egg s={[0.5, 0.22, 0.22]} p={[-0.35, 0.25, side * 0.55]} r={[0, side * 0.3, 0]} c="#4FAE3E" />
              <Egg s={[0.4, 0.12, 0.14]} p={[0, 0.12, side * 0.7]} r={[0, -side * 0.3, 0]} c="#4FAE3E" />
              {[-0.3, 0, 0.3].map((a) => <Egg key={a} s={[0.18, 0.03, 0.05]} p={[0.3 + Math.cos(a) * 0.1, 0.03, side * 0.78 + Math.sin(a) * 0.2]} r={[0, -a, 0]} c="#3F9A34" />)}
              {/* thin webs of skin between the toes, for swimming */}
              <mesh rotation-x={-Math.PI / 2} position={[0.32, 0.035, side * 0.78]}><circleGeometry args={[0.2, 24, -0.32, 0.64]} /><meshStandardMaterial color="#7FC46A" side={2} transparent opacity={0.85} /></mesh>
              <Rod p={[0.45, 0.18, side * 0.32]} h={0.35} r={0.06} c="#4FAE3E" rz={0.3} />
            </group>
          ))}
        </group>
      </group>)}

      {/* Asian forest: bamboo, ferns, broad-leaved trees, a shady tree and a mud pool */}
      {[[1.2, -6], [1.9, -4.9], [0.7, -4.4], [11.6, -7], [12.2, -5.8]].map(([x, z], i) => (
        <group key={`b${x}${z}`} position={[x, 0, z]}>
          {Array.from({ length: 6 + (i % 3) }, (_, j) => <Rod key={j} p={[0, 0.4 + j * 0.8, 0]} h={0.78} r={0.11} c={j % 2 ? '#6FA83A' : '#7DB845'} />)}
          {Array.from({ length: 5 + (i % 3) }, (_, j) => <mesh key={`n${j}`} position={[0, 0.8 + j * 0.8, 0]}><cylinderGeometry args={[0.13, 0.13, 0.06, 12]} /><meshStandardMaterial color="#4F7F2A" /></mesh>)}
          {Array.from({ length: 3 + (i % 3) }, (_, j) => <BambooLeaves key={`l${j}`} y={2.4 + j * 0.8} a={j * 2.1 + i} />)}
        </group>
      ))}
      {[[0.9, 3.6], [2.2, 5.8], [7.6, 6.9], [12, 1.4], [10.2, 3.4], [8.4, -7.4], [5.6, -8.2], [10.6, 6.4]].map(([x, z], i) => (
        <group key={`fern${i}`} position={[x, 0, z]}><Fern seed={i * 1.1} k={0.85 + (i % 3) * 0.15} /></group>
      ))}
      {[[9, -9, 1.1], [3.8, -10.5, 1], [12, -10.2, 0.9]].map(([x, z, k]) => (
        <group key={`ft${x}`} position={[x, 0, z]} scale={k * 1.25}>
          <Tree greens={['#2E7A3A', '#25693A', '#3B8A40']} h={2.6} />
        </group>
      ))}
      <group position={[2, 0, -7]} scale={1.3}>
        <Tree greens={['#3F8A35', '#347A30', '#4E9A40']} h={2.5} />
      </group>
      <mesh rotation-x={-Math.PI / 2} position={[7.6, 0.03, 4.6]} scale={[1.4, 1, 1]}><circleGeometry args={[1.4, 40]} /><meshStandardMaterial color="#7A5A3A" roughness={0.6} /></mesh>

      {/* an Asian elephant and her calf */}
      {s('elephant', [4.2, 0, -1.5], <>
        <group rotation-y={0.3}><Elephant ears={ears} trunk={trunk} tusks={false} /></group>
        <group position={[3.2, 0, 2.2]} rotation-y={0.6}><Elephant ears={calfEars} trunk={calfTrunk} k={0.48} tusks={false} /></group>
      </>)}

      {/* a Formosan black bear mother sits under a tree, and her cub climbs the trunk */}
      {s('black-bear', [10, 0, -2], <>
        <group position={[1.5, 0, -0.6]}>
          <Rod p={[0, 2.8, 0]} h={5.6} r={0.32} r2={0.42} c="#5E4630" />
          {[1, -1].map((side) => <Rod key={side} p={[side * 0.5, 5.3, 0]} h={1.2} r={0.08} r2={0.14} c="#5E4630" rz={side * -0.7} />)}
          {[[0, 6.2, 0, 1.5, '#2E7A3A'], [1, 5.6, 0.3, 1.1, '#25693A'], [-1, 5.7, -0.2, 1.1, '#3B8A40'], [0.2, 6.9, -0.2, 1, '#3B8A40'], [-0.5, 6.5, 0.7, 0.8, '#25693A'], [0.7, 6.4, -0.7, 0.85, '#2E7A3A']].map(([x, y, z, r, c]) => <mesh key={`${x}${z}`} position={[x as number, y as number, z as number]} castShadow><sphereGeometry args={[r as number, 28, 20]} /><meshStandardMaterial color={c as string} roughness={0.9} /></mesh>)}
          <group ref={cub} position={[0, 1.6, 0.42]} rotation-y={Math.PI}>
            <BlackBear k={0.42} v={false} />
          </group>
        </group>
        <group rotation-y={-0.25}><BlackBear /></group>
      </>)}

      {/* a leopard cat pads among the ferns at the forest's edge */}
      {s('leopard-cat', [4.6, 0, 6], <>
        <group ref={cat} scale={2}><LeopardCat tail={catTail} /></group>
      </>)}

      {/* a giant panda sits up among the bamboo, chewing a stalk it holds in its front paws */}
      {s('giant-panda', [12, 0, 5.2], <group rotation-y={-0.35} scale={1.05}><Panda chew={panda} /></group>)}

      {/* African savanna: dry grass (above), termite mounds and flat-topped acacia trees */}
      <group position={[20.8, 0, 4.6]}><TermiteMound /></group>
      <group position={[14.6, 0, -12]} scale={0.7}><TermiteMound /></group>
      {[[15, -8, 0.8], [21.5, -6.5, 0.9], [19, -15, 0.75]].map(([x, z, k]) => (
        <group key={`ac${x}`} position={[x, 0, z]} scale={k}><Acacia /></group>
      ))}

      {/* a giraffe eats acacia leaves with her long tongue, and her calf stands close */}
      {s('giraffe', [17, 0, -1], <>
        <group position={[4.4, 0, -1.2]} scale={0.85}><Acacia /></group>
        <Giraffe neck={neck} />
        <group position={[-1.1, 0, 1.5]} rotation-y={-0.3}><Giraffe neck={calfNeck} k={0.42} /></group>
      </>)}

      {/* Australia: pale-barked eucalyptus trees on red earth, spinifex grass and red rocks (above) */}
      {[[25.2, -6.5, 1], [35, -4, 0.85], [29.5, -12, 0.9], [34.5, 4.5, 0.75]].map(([x, z, k], i) => (
        <group key={`eu${x}`} position={[x, 0, z]} scale={k} rotation-y={i * 1.7}><Eucalyptus /></group>
      ))}

      {/* a red kangaroo mother, her joey peeking out of her pouch, hops now and then */}
      {s('red-kangaroo', [26, 0, 1.5], <group rotation-y={-0.9} scale={1.35}>
        <group ref={roo}><Kangaroo joey={joey} /></group>
      </group>)}

      {/* a koala sits in the fork of a eucalyptus tree, chewing its leaves */}
      {s('koala', [30.5, 0, -3], <>
        <Eucalyptus fork />
        <group position={[0, 2.75, 0.36]} scale={1.4}><KoalaBody head={koalaHead} /></group>
      </>)}

      {/* a little bird flies loops round its wooden perch in the meadow */}
      {s('bird-flight', [-14.6, 0, 2.8], <>
        <Rod p={[0, 1.1, 0]} h={2.2} r={0.07} c="#8A5A32" />
        <Rod p={[0, 2.24, 0]} h={0.9} r={0.04} c="#8A5A32" rz={Math.PI / 2} />
        <group ref={bird} position={[0, 2.42, 0]}><Bird wings={birdWings} /></group>
      </>)}

      {/* behind the pond, a board shows a food chain: grass, a grasshopper, a frog and a heron */}
      {s('food-chain', [-5.5, 0, -5.8], <group scale={1.3}><FoodChainBoard /></group>)}

      {/* at the Asian forest's edge, among the ferns, a stick insect hides on a bush among its twigs */}
      {s('camouflage', [17.4, 0, 4.4], <group scale={1.5}>
        {[[0, 0.5, 0, 0.6], [0.45, 0.4, 0.2, 0.45], [-0.4, 0.4, 0.15, 0.45], [0.1, 0.85, -0.1, 0.45]].map(([x, y, z, r]) => (
          <mesh key={`${x}${y}`} position={[x, y, z]} castShadow><sphereGeometry args={[r, 20, 14]} /><meshStandardMaterial color="#4E8A3A" roughness={0.9} /></mesh>
        ))}
        {[[-0.3, 1.25, 0.2, 0.5], [0.35, 1.3, 0.1, -0.4], [0.1, 1.4, -0.2, 0.1]].map(([x, y, z, rz]) => (
          <Rod key={`${x}${y}`} p={[x, y, z]} h={0.8} r={0.03} c="#8E6E46" rz={rz} />
        ))}
        <group ref={stick} position={[0.05, 1.2, 0.45]} rotation-z={0.35} scale={1.1}><StickInsect /></group>
      </group>)}

      <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} anchor={ANCHOR} />
    </>
  )
}

/** Keeps the whole park in view; a tall phone shows the middle, and two fingers slide. */
function Fit() {
  const { camera, size, controls } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360) * (size.width / size.height)
    const portrait = size.width < size.height
    const d = (portrait ? 11 : 28) / tan
    // A phone shows only a part of the park: start on the pond and the forest, where the frog, elephant and bear are.
    const target = new Vector3(portrait ? -2 : 6.5, 4, 0)
    const orbit = controls as unknown as { target: Vector3; update: () => void } | null
    if (orbit) { orbit.target.copy(target); orbit.update() }
    camera.position.copy(target.clone().add(new Vector3(0, 0.45, 0.9).normalize().multiplyScalar(d)))
  }, [camera, size.width, size.height, controls])
  return null
}

/** ids: the shelf's topics that exist. */
export default function Animals3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const { held, props } = useHold()
  const live = new Set(ids.filter((id) => id in names))
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className="street3d world-animals" role="group" aria-label="3D 動物公園：點動物打開主題 A 3D animal park: tap an animal to open its topic" {...props}>
      <Canvas shadows="percentage" camera={{ position: [0, 20, 40], fov: 42 }} dpr={[1, 2]}>
        <Fit />
        <Glints world="animals" still={still}>
          <World live={live} pins={pins} still={still} held={held} />
        </Glints>
        <OrbitControls makeDefault target={[6.5, 4, 0]} enableDamping minDistance={8} maxDistance={70} screenSpacePanning={false}
          onChange={(e) => {
            // Sliding stays in the park: only left and right.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-19, Math.min(32, t.x)), 4, 0)
          }}
          minPolarAngle={0.6} maxPolarAngle={1.5} minAzimuthAngle={-0.9} maxAzimuthAngle={0.9} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <WorldHint text="一指轉，兩指滑或縮放，點動物或泡泡；手放上去，會動的東西會停 One finger turns, two slide or zoom. Touch it and moving things stop" />
    </div>
  )
}

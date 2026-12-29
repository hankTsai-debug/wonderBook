import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useMemo, useRef } from 'react'
import { AdditiveBlending, BufferAttribute, Color, Euler, ExtrudeGeometry, type Group, type InstancedMesh, Matrix4, type Mesh, Object3D, PlaneGeometry, type PointsMaterial, Quaternion, Shape, SphereGeometry, Vector3 } from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { NAMES } from '../worldNames.ts'
import { BubbleLinks, Bubbles, Egg, Eye, FROND, type Pins, Point, Rod, Shine, Spot, useHold, type V3, Glints } from '../world3d.tsx'
import WorldHint from '../WorldHint.tsx'
import { Chick, Krill, Penguin, Seal } from './polar3d.tsx'

// 海洋 shelf page: the sea cut open like a fish tank, from a sunny reef by an island down to the dark
// deep. Each animal is a topic: the coral reef with a clownfish in its anemone, a sea turtle, a
// jellyfish, a dolphin leaping at the surface, a shark, a seahorse holding seaweed, an octopus on the
// seabed, a blue whale and an anglerfish with its glowing lure in the deep. Scenery that is not a topic
// fills the sea (Hank's O1, 2026-12-26): a kelp forest, rocks and patches of darker sand, a school of
// small fish that turns together, a few loose fish, waves on the surface, a seabird, and specks of
// living light in the deep. A red-and-white ball rides the waves (海浪). At the right end, far from the
// warm island, the top of the sea is an Antarctic corner (Hank, 2026-12-29): the water there turns a
// paler, colder blue (the only sign that it is cold and far away), sea ice floats on the surface by an
// iceberg, and snow falls. On the ice an emperor penguin dad keeps an egg on his feet beside two chicks,
// a Weddell seal rests by its breathing hole while a friend pops up in it, and a swarm of krill, drawn
// much bigger than life, swims under the ice. The anglerfish keeps the deep below. The animals swim
// slowly; while a finger or the mouse is on the picture they stop, so a small child can tap a bubble.
// The water gets darker the deeper it goes.

const names = NAMES.ocean

/** One kelp stalk's leaves, merged into one simple shape, so the forest stays quick to draw. */
function kelpLeaves(h: number) {
  const m = new Matrix4(), q = new Quaternion(), e = new Euler()
  const leaves = Array.from({ length: Math.round(h * 1.4) }, (_, j) => {
    const side = j % 2 ? 1 : -1
    return new SphereGeometry(1, 10, 6).applyMatrix4(m.compose(new Vector3(side * 0.35, 0.6 + j * 0.7, 0), q.setFromEuler(e.set(0, 0, side * 0.5)), new Vector3(0.45, 0.08, 0.16)))
  })
  const g = mergeGeometries(leaves)
  if (!g) throw new Error('Ocean3D: kelp leaves could not be merged')
  return g
}
const KELP_H = [4.5, 6, 5, 6.5, 5.5]
const KELP = KELP_H.map(kelpLeaves)
const FOLLOW = new Set(['sea-turtle', 'shark', 'blue-whale', 'dolphin', 'jellyfish', 'waves'])
const LIFT: Record<string, number> = {
  'coral-reef': 0.6, 'sea-turtle': 0.5, shark: 0.5, octopus: 0.4, 'blue-whale': 0.6,
  jellyfish: 0.5, clownfish: 0.5, dolphin: 0.6, seahorse: 0.4, anglerfish: 0.5, waves: 0.6,
  penguin: 0.5, 'weddell-seal': 0.6,
}
// The krill swim about under the ice; their bubble points at the top of the swarm.
const ANCHOR: Record<string, V3> = { krill: [0, 0.6, 0] }
const DEEP = -26
// Where the 海浪 ball floats on the surface: between the island and the dolphin's leaps.
const BUOY: V3 = [-6, 0, 3]
// The Antarctic corner: the cold water fades in from COLD_FROM to COLD_FULL, and the sea ice floats at ICE.
const COLD_FROM = 16
const COLD_FULL = 24
const ICE: V3 = [26.5, 0.35, 0]

/** The cold corner's paler water: a see-through sheet laid over a wall, clearest near the surface and
 * fading out downwards (to COLD_DOWN) and, on a wall along the sea, towards the warm side. */
const COLD_DOWN = -15
function coldWater(w: number, x0: number, along: boolean, most: number) {
  const g = new PlaneGeometry(w, -COLD_DOWN, 8, 6)
  const pos = g.getAttribute('position'), c = new Color('#D9F3FF')
  const col: number[] = []
  for (let i = 0; i < pos.count; i++) {
    const x = x0 + pos.getX(i) + w / 2, y = pos.getY(i) + COLD_DOWN / 2
    const sideways = along ? Math.min(1, Math.max(0, (x - COLD_FROM) / (COLD_FULL - COLD_FROM))) : 1
    col.push(c.r, c.g, c.b, most * sideways * (1 - y / COLD_DOWN))
  }
  g.setAttribute('color', new BufferAttribute(new Float32Array(col), 4))
  return g
}
// The sheets stop at the corner (x 33.95, z ±6.95), so two see-through sheets never overlap there:
// an overlap showed as a thin bright line down the back-right corner.
const COLD_END = 33.95
const COLD_BACK = coldWater(COLD_END - COLD_FROM, COLD_FROM, true, 0.75)
const COLD_SIDE = coldWater(13.9, 0, false, 0.75)
const COLD_FRONT = coldWater(COLD_END - COLD_FROM, COLD_FROM, true, 0.22)

/** A wall of water, light blue at the top and dark blue at the bottom. */
function WaterWall({ w, at, ry = 0 }: { w: number; at: V3; ry?: number }) {
  const geo = useMemo(() => {
    const g = new PlaneGeometry(w, -DEEP, 1, 12)
    const top = new Color('#5FB4FF'), low = new Color('#0A2246'), c = new Color()
    const pos = g.getAttribute('position')
    const col: number[] = []
    for (let i = 0; i < pos.count; i++) {
      c.copy(top).lerp(low, 0.5 - pos.getY(i) / -DEEP)
      col.push(c.r, c.g, c.b)
    }
    g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3))
    return g
  }, [w])
  return <mesh geometry={geo} position={[at[0], DEEP / 2, at[2]]} rotation-y={ry}><meshBasicMaterial vertexColors /></mesh>
}

/** The seabed: shallow by the island on the left, sloping down to the deep on the right. */
function Seabed() {
  const geo = useMemo(() => {
    const s = new Shape()
    const pts: [number, number][] = [[-34, -27], [-34, -1], [-27, -1], [-22, -7], [-13, -8], [-6, -13], [4, -19], [14, -23], [34, -24], [34, -27]]
    s.moveTo(...pts[0])
    pts.slice(1).forEach((p) => s.lineTo(...p))
    const g = new ExtrudeGeometry(s, { depth: 14, bevelEnabled: false })
    g.translate(0, 0, -7)
    return g
  }, [])
  return <mesh geometry={geo} receiveShadow><meshStandardMaterial color="#D9C08A" roughness={1} /></mesh>
}

/** A fin or tail lobe: a flat curved triangle. */
const FIN = (() => {
  const f = new Shape()
  f.moveTo(0, 0)
  f.quadraticCurveTo(0.2, 0.6, -0.35, 1)
  f.quadraticCurveTo(-0.45, 0.45, -0.9, 0)
  f.lineTo(0, 0)
  return f
})()

function Fin({ p, s, c, r = [0, 0, 0] }: { p: V3; s: V3; c: string; r?: V3 }) {
  return (
    <mesh position={p} rotation={r} scale={s}>
      <shapeGeometry args={[FIN]} />
      <meshStandardMaterial color={c} side={2} roughness={0.6} />
    </mesh>
  )
}

/** A reef fish: a round body, a forked tail, fins on its back and sides, an eye, and bands of colour. */
function Fish({ c, band, tail, s = 1 }: { c: string; band?: string; tail?: string; s?: number }) {
  return (
    <group scale={s}>
      <Egg s={[0.4, 0.24, 0.14]} c={c} />
      {band && [-0.12, 0.14].map((x) => <Egg key={x} s={[0.05, 0.245 * Math.sqrt(1 - (x / 0.4) ** 2) + 0.005, 0.145 * Math.sqrt(1 - (x / 0.4) ** 2) + 0.005]} p={[x, 0, 0]} c={band} />)}
      <Fin p={[-0.36, 0, 0]} s={[0.35, 0.32, 1]} r={[0, 0, 0.1]} c={tail ?? c} />
      <Fin p={[-0.36, 0, 0]} s={[0.35, -0.32, 1]} r={[0, 0, -0.1]} c={tail ?? c} />
      <Fin p={[0.12, 0.2, 0]} s={[0.4, 0.22, 1]} c={tail ?? c} />
      {[1, -1].map((side) => <Fin key={side} p={[0.1, -0.06, side * 0.12]} s={[0.18, 0.14, 1]} r={[side * -1.2, 0, -0.4]} c={tail ?? c} />)}
      {[1, -1].map((side) => <Eye key={side} p={[0.25, 0.06, side * 0.08]} r={0.05} side={side} />)}
    </group>
  )
}

/** The turtle: a domed shell with plates and a rim, a beaked head, paddle flippers and a short tail. */
function Turtle({ flippers }: { flippers: RefObject<(Group | null)[]> }) {
  const shell = '#5E8F3E', plate = '#76A852', skin = '#9CC07A'
  return (
    <group>
      <Egg s={[1.55, 0.25, 1.25]} p={[0, -0.12, 0]} c="#E3D38E" />
      <mesh scale={[1.5, 0.6, 1.2]} castShadow><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={shell} roughness={0.7} /></mesh>
      <mesh rotation-x={-Math.PI / 2} scale={[1.55, 1.25, 1]}><ringGeometry args={[0.93, 1, 48]} /><meshStandardMaterial color="#4B7531" side={2} /></mesh>
      {/* the plates on the shell */}
      {[[0, 0.6, 0], [0.75, 0.48, 0], [-0.75, 0.48, 0], [0.35, 0.45, 0.65], [0.35, 0.45, -0.65], [-0.4, 0.45, 0.65], [-0.4, 0.45, -0.65]].map(([x, y, z]) => (
        <mesh key={`${x}${z}`} position={[x, y, z]} rotation={[z * 0.6, 0, -x * 0.5]}><cylinderGeometry args={[0.36, 0.38, 0.06, 6]} /><meshStandardMaterial color={plate} /></mesh>
      ))}
      <group position={[1.6, 0.05, 0]}>
        <Egg s={[0.32, 0.18, 0.18]} p={[-0.25, 0, 0]} c={skin} />
        <Egg s={[0.45, 0.33, 0.33]} p={[0.15, 0.05, 0]} c={skin} />
        <Point p={[0.58, -0.02, 0]} h={0.22} r={0.12} c="#6E7F4A" rz={-Math.PI / 2 - 0.4} />
        {[1, -1].map((side) => <Eye key={side} p={[0.3, 0.17, side * 0.22]} r={0.08} side={side} />)}
      </group>
      {/* front flippers are long; back ones short. They paddle as it swims. */}
      {([[0.75, 1, 1.4], [0.75, -1, 1.4], [-1.05, 1, 0.7], [-1.05, -1, 0.7]] as const).map(([x, side, len], i) => (
        <group key={i} ref={(g) => { flippers.current[i] = g }} position={[x, -0.1, side * 0.95]}>
          <Egg s={[0.32, 0.07, len * 0.5]} p={[-0.15, 0, side * len * 0.45]} r={[0, side * 0.5, 0]} c={skin} />
        </group>
      ))}
      <Point p={[-1.6, -0.05, 0]} h={0.35} r={0.1} c={skin} rz={Math.PI / 2} />
    </group>
  )
}

/** The shark: a long body that narrows to the tail, a pointed snout, gill slits, fins and a tall tail. */
function Shark({ tail }: { tail: RefObject<Group | null> }) {
  const c = '#7B8EA3', fin = '#6A7C90'
  return (
    <group>
      <Egg s={[2.5, 0.78, 0.68]} c={c} />
      <Egg s={[2.2, 0.42, 0.6]} p={[0.2, -0.35, 0]} c="#E9EDF3" />
      <Egg s={[1, 0.5, 0.48]} p={[2.1, 0.02, 0]} c={c} />
      <Egg s={[0.5, 0.18, 0.3]} p={[2.6, -0.3, 0]} c="#E9EDF3" />
      <Egg s={[1.5, 0.42, 0.38]} p={[-2.4, 0.05, 0]} c={c} />
      {[1, -1].flatMap((side) => [
        <Eye key={`e${side}`} p={[2.3, 0.18, side * 0.4]} r={0.09} side={side} />,
        ...[0, 1, 2, 3, 4].map((i) => <mesh key={`g${side}${i}`} position={[1.25 - i * 0.16, 0, side * 0.62]} rotation-y={side * 0.2}><boxGeometry args={[0.03, 0.42, 0.04]} /><meshStandardMaterial color="#4E5E70" /></mesh>),
        <Fin key={`p${side}`} p={[0.7, -0.35, side * 0.45]} s={[1.3, 0.9, 1]} r={[side * -1.1, 0, Math.PI + 0.5]} c={fin} />,
      ])}
      <mesh position={[2.55, -0.32, 0]} scale={[0.35, 0.04, 0.3]}><sphereGeometry args={[1, 20, 10]} /><meshStandardMaterial color="#3B2A2A" /></mesh>
      <Fin p={[0.6, 0.6, 0]} s={[1.4, 1.5, 1]} c={fin} />
      <Fin p={[-2, 0.3, 0]} s={[0.4, 0.45, 1]} c={fin} />
      <group ref={tail} position={[-3.6, 0.1, 0]}>
        <Fin p={[0, 0, 0]} s={[1.1, 1.8, 1]} r={[0, 0, 0.25]} c={fin} />
        <Fin p={[0, 0, 0]} s={[0.8, -1.1, 1]} r={[0, 0, -0.2]} c={fin} />
      </group>
    </group>
  )
}

/** One octopus arm: pieces that curl, getting thinner, with pale suckers underneath. */
function Arm({ curls, i }: { curls: RefObject<(Group | null)[]>; i: number }) {
  const n = 7
  const piece = (j: number): ReactNode => {
    if (j === n) return null
    const r = 0.24 * (1 - j / (n + 1))
    return (
      <group ref={(g) => { curls.current[i * n + j] = g }} position={[j === 0 ? 0.6 : r * 1.9, 0, 0]}>
        <mesh scale={[1.6, 1, 1]} castShadow><sphereGeometry args={[r, 16, 12]} /><meshStandardMaterial color="#D9583B" /></mesh>
        <mesh position={[0, -r * 0.8, 0]}><sphereGeometry args={[r * 0.4, 10, 8]} /><meshStandardMaterial color="#F7C2A8" /></mesh>
        {piece(j + 1)}
      </group>
    )
  }
  return <>{piece(0)}</>
}

/** The blue whale: a very long body, grooves under its throat, long flippers, a small back fin and a wide tail. */
function Whale({ fluke }: { fluke: RefObject<Group | null> }) {
  const c = '#4A6A8A'
  return (
    <group>
      <Egg s={[6.2, 1.6, 1.4]} c={c} />
      <Egg s={[2.4, 1.2, 1.25]} p={[4.6, -0.1, 0]} c={c} />
      <Egg s={[4.4, 0.7, 1.15]} p={[2, -0.95, 0]} c="#9DB4C8" />
      {/* the throat grooves that let its mouth stretch wide */}
      {[-0.8, -0.45, -0.1, 0.25, 0.6, 0.95].map((z) => <Egg key={z} s={[3.6, 0.04, 0.05]} p={[2.3, -1.32 + Math.abs(z) * 0.18, z]} c="#7D93A8" />)}
      {/* pale speckles on its back */}
      {[[-3, 1.3, 0.5], [-1.5, 1.45, -0.4], [0.5, 1.5, 0.6], [2, 1.35, -0.5], [-4.5, 1, -0.3], [1, 1.45, -0.1]].map(([x, y, z]) => (
        <mesh key={`${x}${z}`} position={[x, y, z]} scale={[0.35, 0.06, 0.25]}><sphereGeometry args={[1, 16, 8]} /><meshStandardMaterial color="#7393B0" /></mesh>
      ))}
      <mesh position={[6.6, -0.25, 0]} scale={[0.6, 0.05, 1]}><sphereGeometry args={[1, 24, 8]} /><meshStandardMaterial color="#2E4660" /></mesh>
      {[1, -1].flatMap((side) => [
        <Eye key={`e${side}`} p={[5.2, -0.05, side * 1.05]} r={0.14} side={side} />,
        <Egg key={`f${side}`} s={[1.3, 0.1, 0.35]} p={[2.4, -0.9, side * 1.6]} r={[side * 0.4, side * 0.6, -0.3]} c={c} />,
        <mesh key={`b${side}`} position={[4.5, 1.25, side * 0.12]}><sphereGeometry args={[0.08, 12, 8]} /><meshStandardMaterial color="#22344A" /></mesh>,
      ])}
      <Point p={[-3.8, 1.45, 0]} h={0.6} r={0.25} c={c} rz={0.9} />
      <group ref={fluke} position={[-6, 0.1, 0]}>
        <Egg s={[1.2, 0.5, 0.45]} p={[-0.6, 0, 0]} c={c} />
        {[1, -1].map((side) => <Egg key={side} s={[0.6, 0.08, 1.4]} p={[-1.6, 0, side * 1.1]} r={[0, side * 0.5, 0]} c={c} />)}
      </group>
    </group>
  )
}

/** A bottlenose dolphin: a long grey body with a pale belly, a beak, a curved back fin, flippers and flat tail flukes. */
function DolphinBody() {
  const c = '#7C93AD', fin = '#6A819B'
  return (
    <group>
      <Egg s={[1.7, 0.5, 0.48]} c={c} />
      <Egg s={[1.4, 0.3, 0.4]} p={[0.15, -0.2, 0]} c="#DCE5EE" />
      <Egg s={[0.45, 0.13, 0.14]} p={[1.75, -0.12, 0]} c={c} />
      {[1, -1].map((side) => <Eye key={side} p={[1.25, 0.08, side * 0.33]} r={0.07} side={side} />)}
      <Fin p={[0.1, 0.42, 0]} s={[0.7, 0.7, 1]} c={fin} />
      {[1, -1].map((side) => <Fin key={side} p={[0.7, -0.3, side * 0.35]} s={[0.55, 0.4, 1]} r={[side * -1.1, 0, Math.PI + 0.4]} c={fin} />)}
      <group position={[-1.7, 0.05, 0]}>
        <Egg s={[0.5, 0.22, 0.2]} p={[-0.2, 0, 0]} c={c} />
        {[1, -1].map((side) => <Egg key={side} s={[0.3, 0.05, 0.55]} p={[-0.6, 0, side * 0.35]} r={[0, side * 0.6, 0]} c={fin} />)}
      </group>
    </group>
  )
}

/** A jellyfish: a see-through bell that pulses, frilly mouth arms and long thin tentacles that sway. */
function JellyBody({ bell, arms }: { bell: RefObject<Group | null>; arms: RefObject<(Group | null)[]> }) {
  return (
    <group>
      <group ref={bell}>
        <mesh><sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#F7B8D8" emissive="#F48FC1" emissiveIntensity={0.35} transparent opacity={0.8} side={2} /></mesh>
        <mesh rotation-x={-Math.PI / 2}><ringGeometry args={[0.25, 1, 32]} /><meshStandardMaterial color="#F9CFE4" transparent opacity={0.6} side={2} /></mesh>
      </group>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2
        return (
          <group key={i} ref={(g) => { arms.current[i] = g }} position={[Math.cos(a) * 0.8, 0, Math.sin(a) * 0.8]}>
            <Rod p={[0, -1.2, 0]} h={2.4} r={0.03} c="#F7B8D8" />
          </group>
        )
      })}
      {[0, 2.1, 4.2].map((a) => <Rod key={a} p={[Math.cos(a) * 0.2, -0.7, Math.sin(a) * 0.2]} h={1.4} r={0.05} r2={0.1} c="#F48FC1" />)}
    </group>
  )
}

/** A seahorse: a horse-like head with a long snout, a body of rings that curls into a gripping tail, and a little back fin. */
function SeahorseBody() {
  const c = '#F2A93B'
  const chain: V3[] = [[0, 0.9, 0], [0.06, 0.6, 0], [0.08, 0.3, 0], [0.04, 0, 0], [-0.06, -0.28, 0], [-0.18, -0.5, 0], [-0.34, -0.6, 0], [-0.48, -0.55, 0], [-0.54, -0.42, 0]]
  return (
    <group>
      {chain.map((p, i) => <mesh key={i} position={p}><sphereGeometry args={[0.28 - i * 0.025, 16, 12]} /><meshStandardMaterial color={c} /></mesh>)}
      <Egg s={[0.32, 0.24, 0.22]} p={[0.15, 1.2, 0]} c={c} />
      <Rod p={[0.5, 1.15, 0]} h={0.45} r={0.06} r2={0.08} c={c} rz={Math.PI / 2} />
      <Point p={[0.08, 1.45, 0]} h={0.2} r={0.08} c="#E08C20" />
      {[1, -1].map((side) => <Eye key={side} p={[0.25, 1.27, side * 0.17]} r={0.06} side={side} />)}
      <Fin p={[-0.22, 0.2, 0]} s={[0.35, 0.4, 1]} r={[0, 0, 2.6]} c="#FFD27A" />
    </group>
  )
}

/** A deep-sea anglerfish: a dark round body, a huge jaw with pointed teeth, and a rod with a glowing lure on its head. */
function Angler({ lure }: { lure: RefObject<Mesh | null> }) {
  const c = '#3A3F4E', dark = '#2A2E3A'
  return (
    <group>
      <Egg s={[1.1, 0.9, 0.8]} c={c} />
      <Egg s={[0.7, 0.32, 0.62]} p={[0.65, -0.38, 0]} c={dark} />
      {[-0.36, -0.12, 0.12, 0.36].map((z) => <Point key={z} p={[1.12, -0.18, z]} h={0.24} r={0.05} c="#EEF2F4" />)}
      {[1, -1].map((side) => <Eye key={side} p={[0.75, 0.35, side * 0.5]} r={0.09} side={side} />)}
      <Fin p={[-1, 0, 0]} s={[0.5, 0.6, 1]} c={dark} />
      <Fin p={[-1, 0, 0]} s={[0.5, -0.6, 1]} c={dark} />
      <Rod p={[0.45, 1.2, 0]} h={0.85} r={0.035} c="#4A5062" rz={-0.6} />
      <mesh ref={lure} position={[0.78, 1.58, 0]}><sphereGeometry args={[0.17, 16, 12]} /><meshStandardMaterial color="#BFFFF7" emissive="#7FF3FF" emissiveIntensity={2} /></mesh>
      <pointLight position={[0.8, 1.6, 0.4]} color="#7FF3FF" intensity={6} distance={5} />
    </group>
  )
}

/** A seagull: a white body, grey wings that flap, a yellow beak. */
function Gull({ wings }: { wings: RefObject<(Group | null)[]> }) {
  return (
    <group>
      <Egg s={[0.6, 0.22, 0.22]} c="#FFFFFF" />
      <Point p={[0.65, 0, 0]} h={0.25} r={0.06} c="#F2B134" rz={-Math.PI / 2} />
      {[1, -1].map((side, i) => (
        <group key={side} ref={(g) => { wings.current[i] = g }} position={[0, 0.05, side * 0.15]}>
          <Egg s={[0.3, 0.04, 0.8]} p={[0, 0, side * 0.75]} c="#B9C4CF" />
        </group>
      ))}
    </group>
  )
}

/** The school's fish: many copies of one small fish shape, drawn in one go. */
const SCHOOL = 22
const SCHOOL_AT: V3[] = Array.from({ length: SCHOOL }, (_, i) => {
  const a = i * 2.4, r = 0.6 + (i % 5) * 0.35
  return [Math.cos(a) * r * 1.6, Math.sin(a * 1.3) * r * 0.7, Math.sin(a) * r]
})

/** The glowing specks of the deep: fixed random places in the dark part of the sea. */
const SPECKS = (() => {
  const pts: number[] = []
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < 70; i++) pts.push(4 + rnd() * 29, -24 + rnd() * 9, -5 + rnd() * 10)
  return new Float32Array(pts)
})()

/** The surface: a sheet of water with gentle waves. */
const WAVES = (() => {
  const g = new PlaneGeometry(68, 14, 68, 6)
  g.rotateX(-Math.PI / 2)
  return g
})()

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const turtle = useRef<Group>(null)
  const shark = useRef<Group>(null)
  const whale = useRef<Group>(null)
  const school = useRef<Group>(null)
  const curls = useRef<(Group | null)[]>([])
  const flippers = useRef<(Group | null)[]>([])
  const sharkTail = useRef<Group>(null)
  const fluke = useRef<Group>(null)
  const weed = useRef<(Group | null)[]>([])
  const air = useRef<(Mesh | null)[]>([])
  const dolphin = useRef<Group>(null)
  const buoy = useRef<Group>(null)
  const jelly = useRef<Group>(null)
  const bell = useRef<Group>(null)
  const jellyArms = useRef<(Group | null)[]>([])
  const seahorse = useRef<Group>(null)
  const clown = useRef<Group>(null)
  const lure = useRef<Mesh>(null)
  const kelp = useRef<(Group | null)[]>([])
  const fishes = useRef<(Group | null)[]>([])
  const shoal = useRef<Group>(null)
  const shoalFish = useRef<InstancedMesh>(null)
  const bird = useRef<Group>(null)
  const birdWings = useRef<(Group | null)[]>([])
  const specks = useRef<PointsMaterial>(null)
  const flippers2 = useRef<(Group | null)[]>([])
  const chicks = useRef<(Group | null)[]>([])
  const sealHead = useRef<Group>(null)
  const krill = useRef<(Group | null)[]>([])
  const snow = useRef<(Mesh | null)[]>([])
  const dummy = useMemo(() => new Object3D(), [])
  const time = useRef(6)

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    // Each swimmer goes to and fro along its own depth, and turns round at each end.
    const swim = (g: Group | null, x0: number, span: number, y: number, speed: number, bob: number) => {
      if (!g) return
      const a = t * speed
      g.position.set(x0 + Math.sin(a) * span, y + Math.sin(a * 2.3) * bob, 0)
      g.rotation.y = Math.cos(a) >= 0 ? 0 : Math.PI
    }
    swim(turtle.current, -10, 5, -4.5, 0.22, 0.5)
    swim(shark.current, 6, 9, -10, 0.16, 0.3)
    swim(whale.current, 15, 5, -18.5, 0.07, 0.4)
    if (school.current) school.current.rotation.y = t * 0.6
    // The octopus's arms curl and uncurl slowly, each a little after the one before.
    // The first piece of each arm reaches down to the rock; the rest curl up at the tip.
    curls.current.forEach((g, i) => {
      if (g) g.rotation.z = i % 7 === 0 ? -0.75 : 0.2 + (still ? 0 : Math.sin(t * 1.2 + Math.floor(i / 7) * 0.8) * 0.12)
    })
    flippers.current.forEach((g, i) => { if (g) g.rotation.x = (i % 2 ? -1 : 1) * (still ? 0 : Math.sin(t * 2 + (i < 2 ? 0 : 1.5)) * 0.35) })
    if (sharkTail.current) sharkTail.current.rotation.y = still ? 0 : Math.sin(t * 3) * 0.3
    if (fluke.current) fluke.current.rotation.z = still ? 0 : Math.sin(t * 1.2) * 0.2
    weed.current.forEach((g, i) => { if (g) g.rotation.z = still ? 0 : Math.sin(t * 0.9 + i) * 0.12 })
    air.current.forEach((m, i) => {
      if (!m) return
      const k = (t * 0.25 + i / air.current.length) % 1
      m.position.set(-17 + (i % 3) * 1.2, -7 + k * 7, 1 + (i % 2))
      m.visible = !still
    })

    // The dolphin swims just under the surface, then leaps out in an arc and dives back in. Each leap
    // goes the other way. With reduced motion it stays in the air, mid-leap, so it is easy to see.
    if (dolphin.current) {
      const n = Math.floor(t * 0.3), p = still ? 0.85 : (t * 0.3) % 1, dir = n % 2 ? -1 : 1
      const leap = p > 0.7 ? Math.sin((Math.PI * (p - 0.7)) / 0.3) : 0
      dolphin.current.position.set(7 + dir * (p - 0.5) * 10, -2 + leap * 4.5, 0)
      dolphin.current.rotation.set(0, dir > 0 ? 0 : Math.PI, p > 0.7 ? Math.cos((Math.PI * (p - 0.7)) / 0.3) * 0.7 : 0)
    }
    // The jellyfish drifts up and down, its bell pulsing and its tentacles trailing.
    if (jelly.current) jelly.current.position.set(4 + Math.sin(t * 0.15) * 1.5, -5.5 + Math.sin(t * 0.5) * 1, 0)
    if (bell.current) bell.current.scale.set(1 + (still ? 0 : Math.sin(t * 2.5) * 0.08), 1 - (still ? 0 : Math.sin(t * 2.5) * 0.1), 1 + (still ? 0 : Math.sin(t * 2.5) * 0.08))
    jellyArms.current.forEach((g, i) => { if (g) g.rotation.z = still ? 0 : Math.sin(t * 1.3 + i) * 0.15 })
    // The clownfish darts about inside its anemone; the seahorse sways with its seaweed.
    if (clown.current) clown.current.position.set(Math.sin(t * 0.9) * 0.35, Math.sin(t * 1.7) * 0.15, Math.cos(t * 0.9) * 0.25)
    if (seahorse.current) seahorse.current.rotation.z = still ? 0 : Math.sin(t * 0.8) * 0.06
    if (lure.current) lure.current.scale.setScalar(1 + (still ? 0 : Math.sin(t * 3) * 0.15))
    kelp.current.forEach((g, i) => { if (g) g.rotation.z = still ? 0 : Math.sin(t * 0.7 + i * 0.8) * 0.08 })
    // A few loose fish, each at its own depth.
    fishes.current.forEach((g, i) => swim(g, [-6, 12, 4, 20][i], [6, 8, 4, 6][i], [-3, -8, -13.5, -16][i], [0.18, 0.12, 0.15, 0.1][i], 0.3))
    // The school swims across the sea and turns round together; each fish wiggles in its place.
    swim(shoal.current, 6, 14, -7, 0.05, 0.6)
    if (shoalFish.current) {
      SCHOOL_AT.forEach(([x, y, z], i) => {
        dummy.position.set(x + (still ? 0 : Math.sin(t * 2 + i) * 0.12), y + (still ? 0 : Math.cos(t * 1.7 + i) * 0.1), z)
        dummy.rotation.set(0, still ? 0 : Math.sin(t * 3 + i) * 0.15, 0)
        dummy.scale.set(0.32, 0.14, 0.09)
        dummy.updateMatrix()
        shoalFish.current!.setMatrixAt(i, dummy.matrix)
      })
      shoalFish.current.instanceMatrix.needsUpdate = true
    }
    // A seagull glides in a wide circle over the sea, flapping now and then.
    if (bird.current) {
      const a = t * 0.12
      bird.current.position.set(Math.cos(a) * 14 - 4, 7 + Math.sin(a * 2) * 0.6, Math.sin(a) * 4 - 3)
      bird.current.rotation.y = -a - Math.PI / 2
    }
    birdWings.current.forEach((g, i) => { if (g) g.rotation.x = (i ? -1 : 1) * (still ? 0.1 : Math.max(0, Math.sin(t * 4)) * 0.5) })
    // Gentle waves on the surface, and the specks of light in the deep twinkle.
    const pos = WAVES.getAttribute('position')
    for (let i = 0; i < pos.count; i++) pos.setY(i, still ? 0 : Math.sin(pos.getX(i) * 0.5 + t * 1.4) * 0.12 + Math.sin(pos.getZ(i) * 0.9 + t) * 0.06)
    pos.needsUpdate = true
    // 海浪: a red-and-white ball rides the waves round a small circle and stays where it is.
    if (buoy.current) {
      const k = still ? 0 : t * 1.4
      buoy.current.position.set(BUOY[0] + Math.sin(k) * 0.12, 0.15 + (still ? 0 : Math.sin(BUOY[0] * 0.5 + t * 1.4) * 0.12 + Math.sin(BUOY[2] * 0.9 + t) * 0.06), BUOY[2])
    }
    if (specks.current) specks.current.opacity = still ? 0.6 : 0.45 + Math.sin(t * 1.5) * 0.25
    // The Antarctic corner: the penguin dad lifts his flippers, the chicks wobble, the seal's friend
    // bobs up in the breathing hole, the krill swim round together under the ice, and snow falls.
    flippers2.current.forEach((g, i) => { if (g) g.rotation.z = (i ? -1 : 1) * (still ? 0 : Math.max(0, Math.sin(t * 0.9)) * 0.4) })
    chicks.current.forEach((g, i) => { if (g) g.rotation.z = still ? 0 : Math.sin(t * 2 + i * 1.7) * 0.08 })
    if (sealHead.current) sealHead.current.position.y = still ? 0 : Math.max(0, Math.sin(t * 0.9)) * 0.35 - 0.2
    krill.current.forEach((g, i) => {
      if (!g) return
      const a = t * 0.5 + (i % 10) * 0.63
      const r = 1.2 + (i % 4) * 0.45
      g.position.set(Math.cos(a) * r * 1.5, -(i % 5) * 0.3 + Math.sin(t * 2 + i) * 0.06, Math.sin(a) * r * 0.8)
      g.rotation.y = -a - Math.PI / 2
    })
    snow.current.forEach((m, i) => {
      if (!m) return
      const k = (t * 0.1 + i * 0.071) % 1
      m.position.set(21 + ((i * 37) % 13) + Math.sin(t + i) * 0.3, 9 - k * 9, -6 + ((i * 53) % 12))
      m.visible = !still
    })
  })

  const s = (id: string, where: V3, children: ReactNode) => (
    <Spot id={id} live={live.has(id)} at={where} spots={spots}>{children}</Spot>
  )

  return (
    <>
      <color attach="background" args={['#CFE6F7']} />
      <hemisphereLight args={['#FFFFFF', '#2B5E8C', 1.6]} />
      <directionalLight position={[-10, 30, 18]} intensity={1.6} />

      {/* the tank: back and side walls of water, the surface, the seabed */}
      <WaterWall w={68} at={[0, 0, -7]} />
      <WaterWall w={14} at={[-34, 0, 0]} ry={Math.PI / 2} />
      <WaterWall w={14} at={[34, 0, 0]} ry={-Math.PI / 2} />
      <mesh geometry={WAVES}><meshStandardMaterial color="#8FD0FF" transparent opacity={0.45} side={2} /></mesh>
      <Seabed />
      {/* patches of darker sand and rocks down the slope */}
      {/* each patch lies along the slope where it is: [x, the sand's height there, z, the slope's angle] */}
      {([[-18, -7.44, 3, -0.11], [-9, -10.86, -3, -0.62], [0, -16.6, 3.5, -0.54], [10, -21.4, -2.5, -0.38], [24, -23.5, 2, -0.05]] as const).map(([x, y, z, a]) => (
        <mesh key={`p${x}`} position={[x, y + 0.03, z]} rotation-z={a} scale={[3.2, 0.1, 2]}><sphereGeometry args={[1, 24, 8]} /><meshStandardMaterial color="#C4A86E" roughness={1} /></mesh>
      ))}
      {([[-12, -8.7, -3, 0.9], [-4, -14.2, 3, 0.7], [-3.2, -13.7, 2, 0.45], [8, -20.6, 2.5, 1.1], [18, -23.2, -2, 0.8], [31, -23.8, 3, 1]] as const).map(([x, y, z, k], i) => (
        <mesh key={`r${x}`} position={[x, y + k * 0.4, z]} rotation={[i, i * 2, 0]} scale={[k, k * 0.7, k]}><dodecahedronGeometry args={[1, 0]} /><meshStandardMaterial color={i % 2 ? '#7E838C' : '#8E939A'} roughness={1} flatShading /></mesh>
      ))}
      {/* a kelp forest in the shallow water by the island: tall stalks with leaves that sway */}
      {([[-25.5, -2.8, -3, 4.5], [-24, -4.6, 2.5, 6], [-23, -5.8, -1.5, 5], [-21, -7.1, 3.5, 6.5], [-19.5, -7.3, -3.5, 5.5]] as const).map(([x, y, z, h], i) => (
        <group key={`k${x}`} ref={(g) => { kelp.current[i] = g }} position={[x, y, z]}>
          <Rod p={[0, h / 2, 0]} h={h} r={0.07} c="#5E7A2A" />
          <mesh geometry={KELP[i]}><meshStandardMaterial color={i % 2 ? '#6E9A34' : '#82A83C'} roughness={0.85} /></mesh>
        </group>
      ))}
      {/* a school of small yellow fish, and a few loose fish */}
      <group ref={shoal}>
        <instancedMesh ref={shoalFish} args={[undefined, undefined, SCHOOL]}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#FFD23F" /></instancedMesh>
      </group>
      {(['#5BC0EB', '#FF6B6B', '#9BE564', '#C3A6FF'] as const).map((c, i) => (
        <group key={c} ref={(g) => { fishes.current[i] = g }}><Fish c={c} band={i % 2 ? '#FFFFFF' : undefined} s={1.4} /></group>
      ))}
      {/* a seagull over the sea */}
      <group ref={bird}><Gull wings={birdWings} /></group>
      {/* specks of living light in the dark deep */}
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[SPECKS, 3]} /></bufferGeometry>
        <pointsMaterial ref={specks} color="#7FF3FF" size={0.3} transparent opacity={0.6} blending={AdditiveBlending} depthWrite={false} />
      </points>
      {/* sunbeams in the sunny top of the sea */}
      {[-24, -12, 0].map((x) => (
        <mesh key={x} position={[x, -5, -5]} rotation-z={0.35}><boxGeometry args={[2.2, 12, 0.1]} /><meshBasicMaterial color="#FFF6C8" transparent opacity={0.12} blending={AdditiveBlending} depthWrite={false} /></mesh>
      ))}
      {/* a little island with a palm tree, above the reef */}
      <mesh position={[-30, -1, 0]} scale={[5, 2.4, 5]}><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#E8D29A" /></mesh>
      {Array.from({ length: 8 }, (_, i) => <Rod key={i} p={[-30 + i * 0.08, 1.25 + i * 0.5, 0]} h={0.5} r={0.2 - i * 0.006} r2={0.25 - i * 0.006} c={i % 2 ? '#7A5A3C' : '#8A6A4A'} rz={-0.1} />)}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <group key={i} position={[-29.4, 5, 0]} rotation={[0, (i / 7) * Math.PI * 2, 0.15]}>
          <mesh rotation={[-Math.PI / 2, 0, -0.35]} scale={[1.3, 1.2, 1]}><shapeGeometry args={[FROND]} /><meshStandardMaterial color={i % 2 ? '#3F9A4E' : '#4FAE5C'} emissive="#2F7A3A" emissiveIntensity={0.6} side={2} /></mesh>
        </group>
      ))}
      {[0, 2.1, 4.2].map((a) => <mesh key={a} position={[-29.4 + Math.cos(a) * 0.3, 4.75, Math.sin(a) * 0.3]}><sphereGeometry args={[0.22, 16, 12]} /><meshStandardMaterial color="#6B4A2A" /></mesh>)}

      {s('coral-reef', [-17, -7.6, 0], <>
        {/* brain coral, with ridges round it */}
        {([[-2.6, 1, '#FF7A7A', 1.1], [2.4, -0.6, '#FFB400', 1]] as const).map(([x, z, c, k]) => (
          <group key={c} position={[x, 0, z]} scale={k}>
            <mesh position={[0, 0.5, 0]} scale={[1, 0.75, 1]}><sphereGeometry args={[0.9, 32, 20]} /><meshStandardMaterial color={c} roughness={0.9} /></mesh>
            {[0.15, 0.4, 0.65].map((y, i) => <mesh key={y} position={[0, 0.5 + y * 0.75 * 0.9, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.9 * Math.sqrt(1 - y * y), 0.04, 8, 40]} /><meshStandardMaterial color={i % 2 ? '#FFFFFF' : c} roughness={0.9} /></mesh>)}
          </group>
        ))}
        {/* branching coral */}
        {([[-1, -1.5, '#B46BD6'], [0.8, 1.2, '#FF8FB1'], [3.6, 1.4, '#FF9F1C']] as const).map(([x, z, c], k) => (
          <group key={c} position={[x, 0, z]} rotation-y={k}>
            <Rod p={[0, 0.6, 0]} h={1.2} r={0.14} r2={0.2} c={c} />
            {[[-0.5, 1.5], [0.45, 1.3], [0, 1.75], [-0.25, 1.1], [0.3, 1.7]].map(([dx, h], j) => (
              <group key={j} position={[0, 0.9, 0]} rotation={[j * 0.4 - 0.8, 0, -dx]}>
                <Rod p={[0, h / 2, 0]} h={h} r={0.07} r2={0.12} c={c} />
                <mesh position={[0, h, 0]}><sphereGeometry args={[0.1, 12, 8]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
              </group>
            ))}
          </group>
        ))}
        {/* a sea fan and a sea anemone */}
        <group position={[-4.6, 0, -2]} scale={1.3}>
          {[-1.1, -0.8, -0.5, -0.25, 0, 0.25, 0.5, 0.8, 1.1].map((a) => <Rod key={a} p={[-Math.sin(a) * 0.75, Math.cos(a) * 0.75, 0]} h={1.5} r={0.035} r2={0.06} c="#E84C8B" rz={a} />)}
          {[0.8, 1.25].map((r) => <mesh key={r} rotation-z={Math.PI / 2 - 1.15}><torusGeometry args={[r, 0.03, 6, 32, 2.3]} /><meshStandardMaterial color="#E84C8B" /></mesh>)}
        </group>
        <group position={[1.6, 0, 0.4]}>
          <Rod p={[0, 0.2, 0]} h={0.4} r={0.35} c="#FF7AA8" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2
            return <Rod key={i} p={[Math.cos(a) * 0.25, 0.65, Math.sin(a) * 0.25]} h={0.6} r={0.035} r2={0.05} c="#FFB3CF" rz={-Math.cos(a) * 0.4} />
          })}
        </group>
        {/* a starfish on the sand */}
        <group position={[-0.8, 0.08, 1.8]}>
          {[0, 1, 2, 3, 4].map((i) => <Point key={i} p={[Math.cos((i / 5) * Math.PI * 2) * 0.28, 0, Math.sin((i / 5) * Math.PI * 2) * 0.28]} h={0.6} r={0.12} c="#FF6B3D" rz={-Math.PI / 2} ry={-(i / 5) * Math.PI * 2} />)}
        </group>
        <group ref={school} position={[0, 3.5, 0]}>
          {[0, 1, 2, 3, 4].map((i) => (
            <group key={i} position={[Math.cos(i * 1.26) * 2.4, (i % 2) * 0.6, Math.sin(i * 1.26) * 2.4]} rotation-y={-i * 1.26 - Math.PI / 2}>{i % 2 ? <Fish c="#FF8A1F" band="#FFFFFF" /> : <Fish c="#2F6FDB" tail="#FFD23F" />}</group>
          ))}
        </group>
      </>)}
      {/* seaweed that sways, and shells on the sand */}
      {[[-25, -7, -3], [-21, -7.4, 3], [-9, -9.6, -4], [-3, -14, 3.5], [8, -20.6, -4], [20, -23.4, 3], [26, -23.6, -3]].map(([x, y, z], i) => (
        <group key={`w${x}`} ref={(g) => { weed.current[i] = g }} position={[x, y, z]}>
          {[0, 1, 2].map((j) => <Rod key={j} p={[(j - 1) * 0.3, 1.2 + j * 0.3, 0]} h={2.4 + j * 0.6} r={0.08} r2={0.14} c={j % 2 ? '#3E8A3E' : '#4FA34A'} rz={(j - 1) * 0.15} />)}
        </group>
      ))}
      {[[-24, -6.9, 2], [-12, -8.4, 3], [5, -19.4, 2.5], [16, -23.2, -2]].map(([x, y, z], i) => (
        <mesh key={`s${x}`} position={[x, y, z]} rotation={[-0.3, i, 0]} scale={[1, 0.5, 1]}><sphereGeometry args={[0.4, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={i % 2 ? '#F4D3C4' : '#FFF0E0'} /></mesh>
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} ref={(m) => { air.current[i] = m }}><sphereGeometry args={[0.15, 16, 12]} /><meshBasicMaterial color="#E8F6FF" transparent opacity={0.7} /></mesh>
      ))}

      {s('sea-turtle', [0, 0, 1], (
        <group ref={turtle}><Turtle flippers={flippers} /></group>
      ))}

      {s('shark', [0, 0, -1], (
        <group ref={shark}><Shark tail={sharkTail} /></group>
      ))}

      {s('octopus', [-1, -15.4, 1.5], <>
        <mesh position={[1.8, 0.6, -1]} scale={[2, 1.2, 1.5]}><sphereGeometry args={[1, 28, 20]} /><meshStandardMaterial color="#8B8F96" roughness={1} /></mesh>
        <Egg s={[0.95, 1.15, 0.95]} p={[-0.1, 1.9, 0]} r={[0, 0, 0.3]} c="#D9583B" />
        {[[0.3, 2.4, 0.5], [-0.4, 2.2, -0.6], [0.1, 2.9, -0.3]].map(([x, y, z]) => <mesh key={x} position={[x, y, z]} scale={[1, 1, 0.5]}><sphereGeometry args={[0.12, 12, 8]} /><meshStandardMaterial color="#B8432B" /></mesh>)}
        {[1, -1].map((side) => (
          <group key={side} position={[0.55, 1.5, side * 0.45]}>
            <mesh><sphereGeometry args={[0.22, 20, 16]} /><meshStandardMaterial color="#FFF4D6" /></mesh>
            <mesh position={[0.12, 0, side * 0.12]} scale={[0.4, 0.15, 1]}><sphereGeometry args={[0.18, 16, 10]} /><meshStandardMaterial color="#1B2238" /></mesh>
          </group>
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <group key={i} position={[0, 0.9, 0]} rotation-y={(i / 8) * Math.PI * 2 + 0.2}><Arm curls={curls} i={i} /></group>
        ))}
      </>)}

      {s('blue-whale', [0, 0, -2], (
        <group ref={whale}><Whale fluke={fluke} /></group>
      ))}

      {s('waves', [0, 0, 0], (
        <group ref={buoy}>
          <mesh><sphereGeometry args={[0.45, 32, 20]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          <mesh><sphereGeometry args={[0.46, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#E6261F" /></mesh>
        </group>
      ))}
      {s('dolphin', [0, 0, 2], (
        <group ref={dolphin}><DolphinBody /></group>
      ))}

      {s('jellyfish', [0, 0, 2.5], (
        <group ref={jelly}><JellyBody bell={bell} arms={jellyArms} /></group>
      ))}

      {/* the clownfish lives in the reef's sea anemone */}
      {s('clownfish', [-15.4, -6.6, 1], (
        <group ref={clown}><group rotation-y={-0.4}><Fish c="#FF7A1A" band="#FFFFFF" tail="#FF7A1A" s={1.3} /></group>
          {/* a larger, unseen area round the small fish, so a child's finger does not have to hit it exactly */}
          <mesh><sphereGeometry args={[0.9, 10, 8]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>
        </group>
      ))}

      {/* the seahorse curls its tail round a stalk of seaweed */}
      {s('seahorse', [-8.5, -11.2, 2.5], <>
        <Rod p={[-0.55, 2.1, 0]} h={4.2} r={0.07} c="#3E8A3E" />
        {[0.8, 1.6, 2.4, 3.2].map((y, j) => <Egg key={y} s={[0.35, 0.06, 0.14]} p={[-0.55 + (j % 2 ? 0.3 : -0.3), y, 0]} r={[0, 0, (j % 2 ? 1 : -1) * 0.5]} c="#4FA34A" />)}
        <group ref={seahorse} position={[0, 1.75, 0]} scale={1.5}><SeahorseBody /></group>
        <mesh position={[-0.2, 1.9, 0]} scale={[0.9, 1.6, 0.6]}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>
      </>)}

      {/* the Antarctic corner: paler, colder water on the walls, sea ice, an iceberg and falling snow */}
      <mesh geometry={COLD_BACK} position={[(COLD_END + COLD_FROM) / 2, COLD_DOWN / 2, -6.95]}><meshBasicMaterial vertexColors transparent depthWrite={false} /></mesh>
      <mesh geometry={COLD_SIDE} position={[33.95, COLD_DOWN / 2, 0]} rotation-y={-Math.PI / 2}><meshBasicMaterial vertexColors transparent depthWrite={false} /></mesh>
      <mesh geometry={COLD_FRONT} position={[(COLD_END + COLD_FROM) / 2, COLD_DOWN / 2, 6.95]}><meshBasicMaterial vertexColors transparent depthWrite={false} /></mesh>
      <group position={ICE}>
        <mesh position={[0, -0.5, 0]} scale={[6.6, 1, 4.6]}><cylinderGeometry args={[1, 0.9, 1, 9]} /><meshStandardMaterial color="#F6FCFF" emissive="#A9D4EC" emissiveIntensity={0.45} flatShading /></mesh>
        <mesh position={[0, -1.05, 0]} scale={[6.1, 0.3, 4.2]}><cylinderGeometry args={[0.9, 0.7, 1, 9]} /><meshStandardMaterial color="#BFE2F4" flatShading /></mesh>
        {[[-1, -2.8, 1.2], [5, -2.2, 1], [1.2, 3.2, 0.8]].map(([x, z, k], i) => (
          <mesh key={`d${x}`} position={[x, 0, z]} rotation-y={i} scale={[1.4 * k, 0.4 * k, k]}><sphereGeometry args={[1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        ))}
      </group>
      {/* an iceberg at the back: most of it is under the water */}
      <group position={[32, 0, -4.8]}>
        <mesh position={[0, 1.3, 0]} rotation-y={0.4}><cylinderGeometry args={[1.3, 2, 2.6, 6]} /><meshStandardMaterial color="#E4F4FF" flatShading /></mesh>
        <mesh position={[0.3, 3.2, 0]} rotation-y={0.9}><coneGeometry args={[1.3, 1.4, 6]} /><meshStandardMaterial color="#F2FAFF" flatShading /></mesh>
        <mesh position={[0, -2.6, 0]} rotation-y={0.2}><cylinderGeometry args={[2.2, 1.1, 5.2, 6]} /><meshStandardMaterial color="#A9D8EF" flatShading /></mesh>
      </group>
      {Array.from({ length: 30 }, (_, i) => <mesh key={`snow${i}`} ref={(m) => { snow.current[i] = m }}><sphereGeometry args={[0.08, 8, 6]} /><meshBasicMaterial color="#FFFFFF" /></mesh>)}

      {/* an emperor penguin dad with the egg on his feet, a mum, and two chicks huddled close */}
      {s('penguin', [ICE[0] + 3.6, ICE[1], -0.4], <group scale={1.15}>
        <group rotation-y={-0.2}><Penguin flippers={flippers2} egg /></group>
        <group position={[-1.6, 0, -1]} rotation-y={0.4}><Penguin k={0.95} /></group>
        {[[1.4, 0.8], [2.2, 0.1]].map(([x, z], i) => (
          <group key={i} ref={(g) => { chicks.current[i] = g }} position={[x, 0, z]} rotation-y={-0.4 - i * 0.2}><Chick /></group>
        ))}
      </group>)}

      {/* a Weddell seal rests by its breathing hole in the ice; a friend pops up through it for air */}
      {s('weddell-seal', [ICE[0] - 4.6, ICE[1], 1.2], <group scale={1.3}>
        <Seal />
        <mesh rotation-x={-Math.PI / 2} position={[0.2, 0.02, 1.6]}><circleGeometry args={[0.6, 32]} /><meshStandardMaterial color="#1F5F98" /></mesh>
        <mesh rotation-x={-Math.PI / 2} position={[0.2, 0.015, 1.6]}><ringGeometry args={[0.6, 0.75, 32]} /><meshStandardMaterial color="#CFE6F5" /></mesh>
        <group ref={sealHead} position={[0.2, 0, 1.6]}>
          <mesh position={[0, 0.18, 0]}><sphereGeometry args={[0.3, 20, 16]} /><meshStandardMaterial color="#5E6773" /></mesh>
          <Egg s={[0.12, 0.1, 0.14]} p={[0.06, 0.14, 0.24]} c="#8A929C" />
          {[1, -1].map((side) => <mesh key={side} position={[side * 0.12, 0.27, 0.22]}><sphereGeometry args={[0.05, 14, 10]} /><meshStandardMaterial color="#111111" roughness={0.15} /></mesh>)}
          {[1, -1].map((side) => <Shine key={`s${side}`} p={[side * 0.12 + 0.012, 0.29, 0.265]} r={0.013} />)}
          {[1, -1].map((side) => [-0.02, 0.02].map((d) => <Rod key={`w${side}${d}`} p={[side * 0.14, 0.13 + d, 0.33]} h={0.2} r={0.004} c="#E6E9ED" rz={Math.PI / 2} ry={side * -0.4} />))}
        </group>
      </group>)}

      {/* a swarm of Antarctic krill under the ice: the penguins' and seals' food */}
      {s('krill', [ICE[0], -4.6, 1], <>
        {Array.from({ length: 50 }, (_, i) => <group key={i} ref={(g) => { krill.current[i] = g }} scale={2}><Krill /></group>)}
      </>)}

      {/* the anglerfish waits in the dark deep with its glowing lure */}
      {s('anglerfish', [28.5, -21.4, 1.5], <group rotation-y={Math.PI} scale={1.5}><Angler lure={lure} /></group>)}

      <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} anchor={ANCHOR} follow={FOLLOW} />
    </>
  )
}

/** Keeps the whole sea in view; a tall phone shows the middle, and two fingers slide. */
function Fit() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360) * (size.width / size.height)
    const d = (size.width < size.height ? 17 : 36) / tan
    camera.position.copy(new Vector3(0, -11, 0).add(new Vector3(0, 0.12, 1).normalize().multiplyScalar(d)))
  }, [camera, size.width, size.height])
  return null
}

/** ids: the shelf's topics that exist. */
export default function Ocean3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const { held, props } = useHold()
  const live = new Set(ids.filter((id) => id in names))
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className="street3d world-ocean" role="group" aria-label="3D 海洋：點動物打開主題 A 3D sea: tap an animal to open its topic" {...props}>
      <Canvas camera={{ position: [0, -8, 60], fov: 42 }} dpr={[1, 2]}>
        <Fit />
        <Glints world="ocean" still={still}>
          <World live={live} pins={pins} still={still} held={held} />
        </Glints>
        <OrbitControls target={[0, -11, 0]} enableDamping minDistance={14} maxDistance={110} screenSpacePanning
          onChange={(e) => {
            // Sliding stays inside the sea.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-26, Math.min(26, t.x)), Math.max(-20, Math.min(-3, t.y)), 0)
          }}
          minPolarAngle={1.1} maxPolarAngle={1.85} minAzimuthAngle={-0.7} maxAzimuthAngle={0.7} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <WorldHint text="一指轉，兩指滑或縮放，點動物或泡泡；手放上去動物會停 One finger turns, two slide or zoom. Touch it and the animals stop" />
    </div>
  )
}

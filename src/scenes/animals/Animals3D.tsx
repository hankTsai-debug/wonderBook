import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useRef } from 'react'
import { type Group, type Mesh, Shape, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { B, BubbleLinks, Bubbles, Egg, type Pins, Point, Rod, Spot, useHold, type V3 } from '../world3d.tsx'

// 動物 shelf page: an animal park in zones side by side, like a picture book. In the meadow a
// monarch butterfly flies round the milkweed it grew up on, bees buzz round their hive, and a fly sits
// on a flower with its big eyes. In the pond a frog sits on a lily pad with tadpoles round it. In an
// Asian forest of bamboo and ferns an Asian elephant and her calf flap their ears, a Formosan black
// bear sits under a tree while her cub climbs it, and a leopard cat walks among the ferns. On the
// African savanna a giraffe eats acacia leaves beside her calf. Across a strip of cold sea, where a
// swarm of krill swims, lies an ice shelf of its own (penguins live far away, round Antarctica): an
// emperor penguin dad keeps an egg warm on his feet beside the chicks, and a Weddell seal rests by its
// breathing hole. Insects and krill are drawn much bigger than life, so a child can see them. While a
// finger or the mouse is on the picture, everything stops.

const names = NAMES.animals
const LIFT: Record<string, number> = { 'fly-eyes': 0.4, frog: 0.5, elephant: 0.5, penguin: 0.5, 'leopard-cat': 0.5, 'weddell-seal': 0.6, giraffe: 0.3 }
// The butterfly and the bees fly about; their bubbles sit on the plant and the hive they fly round.
// The bear's bubble sits over the mother, not the tree; the krill swim under the water.
const ANCHOR: Record<string, V3> = { butterfly: [0, 4.4, 0], honeybee: [0, 3.4, 0], 'black-bear': [0, 3.6, 0.3], krill: [0, 0.9, 0] }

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

/** An Asian elephant: a high, double-domed head, small round ears, a long trunk and small tusks. */
function Elephant({ ears, trunk, k = 1, tusks = true }: { ears: RefObject<(Group | null)[]>; trunk: RefObject<(Group | null)[]>; k?: number; tusks?: boolean }) {
  const c = '#8E9AA6', dark = '#7A8692'
  const n = 7
  const piece = (j: number): ReactNode => {
    if (j === n) return null
    const r = 0.32 * (1 - j / (n + 2))
    return (
      <group ref={(g) => { trunk.current[j] = g }} position={[0, j === 0 ? 0 : -r * 1.8, 0]}>
        <mesh scale={[1, 1.4, 1]} castShadow><sphereGeometry args={[r, 20, 14]} /><meshStandardMaterial color={c} roughness={0.95} /></mesh>
        {j < n - 1 && <mesh position={[r * 0.6, -r * 0.3, 0]} rotation-z={Math.PI / 2}><torusGeometry args={[r * 0.75, 0.012, 4, 16, Math.PI]} /><meshStandardMaterial color={dark} /></mesh>}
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
          {[-0.25, 0, 0.25].map((d) => <mesh key={d} position={[0.48, 0.12, d]} scale={[0.6, 0.8, 1]}><sphereGeometry args={[0.13, 12, 8]} /><meshStandardMaterial color="#EDE6D6" /></mesh>)}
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
            <mesh position={[0.62, 0.15, side * 0.62]}><sphereGeometry args={[0.1, 14, 10]} /><meshStandardMaterial color="#2B2238" /></mesh>
            {tusks && <Point p={[0.85, -0.75, side * 0.35]} h={0.6} r={0.08} c="#FFF8E7" rz={-2.3} />}
            {/* a small round ear, flapping to keep cool */}
            <group ref={(g) => { ears.current[side > 0 ? 0 : 1] = g }} position={[-0.35, 0.2, side * 0.8]}>
              <mesh position={[-0.55, -0.1, side * 0.05]} scale={[0.75, 0.95, 0.12]} castShadow><sphereGeometry args={[1, 28, 16]} /><meshStandardMaterial color={dark} /></mesh>
            </group>
          </group>
        ))}
        <group position={[0.75, -0.5, 0]}>{piece(0)}</group>
      </group>
    </group>
  )
}

/** An emperor penguin: black back, white belly, yellow ear patches and an orange stripe on the beak. */
function Penguin({ flippers, k = 1, egg = false }: { flippers?: RefObject<(Group | null)[]>; k?: number; egg?: boolean }) {
  return (
    <group scale={k}>
      <Egg s={[0.8, 1.45, 0.75]} p={[0, 1.55, 0]} c="#1E2433" />
      <Egg s={[0.7, 1.3, 0.55]} p={[0, 1.5, 0.28]} c="#FBFBF6" />
      <Egg s={[0.45, 0.35, 0.3]} p={[0, 2.55, 0.42]} c="#FFE7A3" />
      <mesh position={[0, 3.1, 0]}><sphereGeometry args={[0.5, 32, 24]} /><meshStandardMaterial color="#1E2433" /></mesh>
      {[1, -1].map((side) => (
        <group key={side}>
          <Egg s={[0.12, 0.22, 0.1]} p={[side * 0.42, 2.85, 0.15]} r={[0, 0, side * 0.3]} c="#FFB21A" />
          <mesh position={[side * 0.2, 3.2, 0.38]}><sphereGeometry args={[0.06, 12, 8]} /><meshStandardMaterial color="#111111" /></mesh>
          <group ref={(g) => { if (flippers) flippers.current[side > 0 ? 0 : 1] = g }} position={[side * 0.72, 2.2, 0]}>
            <Egg s={[0.12, 0.75, 0.3]} p={[side * 0.05, -0.6, 0]} r={[0, 0, side * 0.15]} c="#1E2433" />
          </group>
          <Egg s={[0.22, 0.08, 0.32]} p={[side * 0.25, 0.08, 0.25]} c="#2A2A2A" />
        </group>
      ))}
      <Point p={[0, 3.02, 0.66]} h={0.5} r={0.08} c="#1E2433" rx={Math.PI / 2 + 0.2} />
      <Egg s={[0.04, 0.03, 0.2]} p={[0, 2.97, 0.6]} r={[0.2, 0, 0]} c="#FF8A3D" />
      {egg && <>
        {/* the egg sits on his feet, under a warm fold of skin */}
        <Egg s={[0.28, 0.36, 0.28]} p={[0, 0.42, 0.45]} c="#F4EFE4" />
        <Egg s={[0.5, 0.25, 0.4]} p={[0, 0.72, 0.42]} c="#E9E6DC" />
      </>}
    </group>
  )
}

/** A fluffy grey chick with a white face and a black cap. */
function Chick() {
  return (
    <group>
      <Egg s={[0.55, 0.75, 0.5]} p={[0, 0.75, 0]} c="#A9AFB8" />
      <mesh position={[0, 1.65, 0]}><sphereGeometry args={[0.38, 24, 18]} /><meshStandardMaterial color="#1E2433" /></mesh>
      <Egg s={[0.28, 0.22, 0.2]} p={[0, 1.6, 0.24]} c="#FFFFFF" />
      {[1, -1].map((side) => <mesh key={side} position={[side * 0.12, 1.66, 0.4]}><sphereGeometry args={[0.045, 10, 8]} /><meshStandardMaterial color="#111111" /></mesh>)}
      <Point p={[0, 1.55, 0.48]} h={0.18} r={0.04} c="#1E2433" rx={Math.PI / 2} />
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
          <mesh position={[side * 0.17, 2.62, 0.43]}><sphereGeometry args={[0.07, 12, 8]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          <mesh position={[side * 0.17, 2.62, 0.49]}><sphereGeometry args={[0.04, 10, 8]} /><meshStandardMaterial color="#111111" /></mesh>
          {/* arms, with pale claws */}
          <Egg s={[0.22, 0.62, 0.24]} p={[side * 0.72, 1.45, 0.15]} r={[0, 0, side * 0.3]} c={c} />
          {[-0.08, 0, 0.08].map((d) => <Point key={d} p={[side * 0.86 + d, 0.86, 0.3]} h={0.16} r={0.03} c="#E9E2CF" rx={0.4} rz={Math.PI} />)}
          <Egg s={[0.3, 0.25, 0.45]} p={[side * 0.42, 0.2, 0.3]} c={c} />
        </group>
      ))}
      <Egg s={[0.26, 0.19, 0.24]} p={[0, 2.38, 0.44]} c="#8C6A4A" />
      <mesh position={[0, 2.46, 0.66]}><sphereGeometry args={[0.07, 12, 8]} /><meshStandardMaterial color="#111111" /></mesh>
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
      {[[0.38, 0.12], [0.38, -0.12], [-0.38, 0.12], [-0.38, -0.12]].map(([x, z]) => <Rod key={`${x}${z}`} p={[x, 0.27, z]} h={0.54} r={0.065} c={c} />)}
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
            <mesh position={[0.205, 0.04, side * 0.105]}><sphereGeometry args={[0.022, 8, 6]} /><meshStandardMaterial color="#111111" /></mesh>
            {/* black ears, a white spot on the back of each */}
            <Point p={[-0.02, 0.24, side * 0.12]} h={0.18} r={0.075} c="#2A2118" rx={side * 0.2} />
            <mesh position={[-0.07, 0.22, side * 0.12]}><sphereGeometry args={[0.032, 8, 6]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

/** A giraffe: long legs and neck, a brown patchy coat, ossicones on the head, and a dark tongue. */
function Giraffe({ neck, k = 1 }: { neck?: RefObject<Group | null>; k?: number }) {
  const c = '#F2C46B', patch = '#B5651D'
  const body: V3[] = []
  for (const x of [-0.8, -0.4, 0, 0.4, 0.8]) for (const y of [-0.25, 0.1]) body.push([x + (y > 0 ? 0.2 : 0), y, 0])
  return (
    <group scale={k}>
      {[[0.7, 0.3], [0.7, -0.3], [-0.7, 0.3], [-0.7, -0.3]].map(([x, z]) => (
        <group key={`${x}${z}`}>
          <Rod p={[x, 1.3, z]} h={2.6} r={0.1} r2={0.13} c={c} />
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
        {[0.5, 1, 1.5, 2].map((d) => [1, -1].map((side) => (
          <mesh key={`${d}${side}`} position={[d * 0.435 + 0.08, d * 0.9, side * (0.24 - d * 0.04)]} scale={[1, 0.85, 0.35]}>
            <sphereGeometry args={[0.1, 10, 8]} /><meshStandardMaterial color={patch} />
          </mesh>
        )))}
        <group position={[1.32, 2.6, 0]}>
          <Egg s={[0.45, 0.2, 0.2]} p={[0.15, 0, 0]} r={[0, 0, -0.3]} c={c} />
          {[1, -1].map((side) => (
            <group key={side}>
              <Rod p={[-0.08, 0.28, side * 0.08]} h={0.3} r={0.035} c={c} />
              <mesh position={[-0.08, 0.44, side * 0.08]}><sphereGeometry args={[0.055, 10, 8]} /><meshStandardMaterial color="#4A3A2A" /></mesh>
              <Egg s={[0.14, 0.05, 0.06]} p={[-0.2, 0.15, side * 0.2]} r={[0, side * 0.5, 0]} c={c} />
              <mesh position={[0.08, 0.1, side * 0.16]}><sphereGeometry args={[0.04, 10, 8]} /><meshStandardMaterial color="#1C1C1E" /></mesh>
            </group>
          ))}
          {/* the long dark tongue reaches up to the leaves */}
          <Rod p={[0.62, 0.02, 0]} h={0.3} r={0.035} c="#4A3A6B" rz={-1.2} />
        </group>
      </group>
    </group>
  )
}

/** A Weddell seal lying on the ice: grey with pale spots, a small round head and a short muzzle. */
function Seal() {
  return (
    <group>
      <Egg s={[1.15, 0.4, 0.48]} p={[0, 0.38, 0]} c="#5E6773" />
      <Egg s={[1, 0.26, 0.4]} p={[0, 0.24, 0]} c="#B9C2CC" />
      {[[-0.6, 0.15], [-0.2, -0.2], [0.25, 0.18], [0.55, -0.1], [-0.85, -0.1], [0, 0.05]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.7, z]} scale={[1, 0.3, 0.8]}><sphereGeometry args={[0.09, 10, 8]} /><meshStandardMaterial color="#C7CDD4" /></mesh>
      ))}
      <mesh position={[1.2, 0.52, 0]} castShadow><sphereGeometry args={[0.34, 24, 18]} /><meshStandardMaterial color="#5E6773" /></mesh>
      <Egg s={[0.16, 0.12, 0.17]} p={[1.48, 0.46, 0]} c="#8A929C" />
      <mesh position={[1.63, 0.48, 0]}><sphereGeometry args={[0.035, 8, 6]} /><meshStandardMaterial color="#111111" /></mesh>
      {[1, -1].map((side) => (
        <group key={side}>
          <mesh position={[1.4, 0.64, side * 0.17]}><sphereGeometry args={[0.06, 12, 8]} /><meshStandardMaterial color="#111111" /></mesh>
          <Egg s={[0.3, 0.05, 0.12]} p={[0.5, 0.15, side * 0.45]} r={[0, side * 0.5, 0]} c="#4B535E" />
          <Egg s={[0.32, 0.06, 0.13]} p={[-1.3, 0.25, side * 0.15]} r={[0, side * 0.35, 0]} c="#4B535E" />
          {[-0.04, 0.04].map((d) => <Rod key={d} p={[1.58, 0.44 + d, side * 0.14]} h={0.22} r={0.006} c="#E6E9ED" rz={Math.PI / 2} ry={side * 0.5} />)}
        </group>
      ))}
    </group>
  )
}

/** An Antarctic krill, drawn much bigger than life: see-through pink, with a green belly and black eyes. */
function Krill() {
  return (
    <group>
      <mesh scale={[0.2, 0.06, 0.06]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#F39A8A" transparent opacity={0.85} /></mesh>
      <mesh position={[-0.02, -0.005, 0]} scale={[0.09, 0.03, 0.035]}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#5DBB4A" /></mesh>
      <mesh position={[0.18, 0.02, 0]}><sphereGeometry args={[0.03, 8, 6]} /><meshStandardMaterial color="#111111" /></mesh>
    </group>
  )
}

/** A flat-topped acacia tree of the savanna, with a forked trunk and thorny twigs. */
function Acacia() {
  return (
    <group>
      <Rod p={[0, 1.8, 0]} h={3.6} r={0.16} r2={0.24} c="#6B4A2E" />
      <Rod p={[-0.6, 4, 0]} h={1.6} r={0.1} c="#6B4A2E" rz={0.6} />
      <Rod p={[0.6, 4.1, 0]} h={1.6} r={0.1} c="#6B4A2E" rz={-0.6} />
      <Egg s={[2.3, 0.4, 1.7]} p={[0, 5.1, 0]} c="#6E9A3A" />
      <Egg s={[1.6, 0.3, 1.2]} p={[0.3, 5.45, 0.1]} c="#7DAA45" />
      {[[-1.6, 0.5], [1.5, -0.6], [0.2, 1.3], [-0.6, -1.2]].map(([x, z]) => <Point key={`${x}${z}`} p={[x, 4.6, z]} h={0.25} r={0.025} c="#F4F0E0" rz={Math.PI} />)}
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
  const flippers = useRef<(Group | null)[]>([])
  const chicks = useRef<(Group | null)[]>([])
  const snow = useRef<(Mesh | null)[]>([])
  const cub = useRef<Group>(null)
  const catTail = useRef<Group>(null)
  const cat = useRef<Group>(null)
  const neck = useRef<Group>(null)
  const calfNeck = useRef<Group>(null)
  const sealHead = useRef<Group>(null)
  const krill = useRef<(Group | null)[]>([])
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
    flippers.current.forEach((g, i) => { if (g) g.rotation.z = (i ? -1 : 1) * (still ? 0 : Math.max(0, Math.sin(t * 0.9)) * 0.4) })
    chicks.current.forEach((g, i) => { if (g) g.rotation.z = still ? 0 : Math.sin(t * 2 + i * 1.7) * 0.08 })
    // Snow falls softly over the ice.
    snow.current.forEach((m, i) => {
      if (!m) return
      const k = (t * 0.12 + i * 0.071) % 1
      m.position.set(27.5 + ((i * 37) % 9) + Math.sin(t + i) * 0.3, 11 - k * 11, -6 + ((i * 53) % 12))
      m.visible = !still
    })
    // The bear cub climbs up the trunk and slides back down; the leopard cat pads to and fro, tail swinging.
    if (cub.current) cub.current.position.y = 0.6 + (still ? 1 : (1 - Math.cos(t * 0.7)) * 1.1)
    if (catTail.current) catTail.current.rotation.y = still ? 0 : Math.sin(t * 2.2) * 0.5
    if (cat.current) {
      const a = Math.sin(t * 0.35)
      cat.current.position.x = still ? 0 : a * 0.9
      cat.current.rotation.y = still ? 0 : (Math.cos(t * 0.35) >= 0 ? 0 : Math.PI)
    }
    // The giraffes sway their necks as they eat; the seal's friend bobs up in the breathing hole.
    if (neck.current) neck.current.rotation.z = still ? 0 : Math.sin(t * 0.8) * 0.05
    if (calfNeck.current) calfNeck.current.rotation.z = still ? 0 : Math.sin(t * 1.1 + 1) * 0.08
    if (sealHead.current) sealHead.current.position.y = still ? 0 : Math.max(0, Math.sin(t * 0.9)) * 0.35 - 0.2
    // The krill swim together in a big, slow loop under the water.
    krill.current.forEach((g, i) => {
      if (!g) return
      const a = t * 0.6 + (i % 8) * 0.35
      const r = 0.5 + (i % 3) * 0.25
      g.position.set(Math.cos(a) * r, -0.85 - (i % 4) * 0.12 + Math.sin(t * 2 + i) * 0.04, -2.6 + (i / 40) * 6 + Math.sin(a) * 0.35)
      g.rotation.y = -a - Math.PI / 2
    })
  })

  const s = (id: string, where: V3, children: ReactNode) => (
    <Spot id={id} live={live.has(id)} at={where} spots={spots}>{children}</Spot>
  )

  return (
    <>
      <color attach="background" args={['#BFE6FA']} />
      <hemisphereLight args={['#FFFFFF', '#8FAF6F', 1.6]} />
      <directionalLight position={[-14, 24, 16]} intensity={2.1} castShadow shadow-mapSize={[4096, 4096]}
        shadow-camera-left={-40} shadow-camera-right={44} shadow-camera-top={20} shadow-camera-bottom={-16} />

      {/* the land zones: meadow, pond, Asian forest and African savanna, each with its own ground */}
      {([[-18, 12, '#8CCB5E'], [-6, 12, '#7DBF5A'], [6.5, 13, '#6FAE52'], [18, 10, '#D9C27A']] as const).map(([x, w, c]) => (
        <B key={x} s={[w, 0.6, 28]} p={[x, -0.6, -6]} c={c} />
      ))}
      <B s={[47, 2.6, 28]} p={[-0.5, -3.2, -6]} c="#9C7A52" />
      {/* a strip of cold sea with floating ice, and beyond it an ice shelf: the penguins' home is far from
          the elephants' and the giraffes'. The top of the sea is see-through, so the krill show under it. */}
      <B s={[4, 1.6, 28]} p={[25, -3.2, -6]} c="#1F5F98" />
      <mesh position={[25, -0.975, -6]}><boxGeometry args={[4, 1.25, 28]} /><meshStandardMaterial color="#3D8FD0" transparent opacity={0.5} depthWrite={false} /></mesh>
      {[[24.2, -6, 0.9], [25.6, -1, 0.7], [24.4, 5.5, 0.8]].map(([x, z, k], i) => (
        <mesh key={`floe${i}`} position={[x, -0.3, z]} rotation-y={i * 1.3} scale={[k, 0.25, k * 0.8]}><dodecahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#F4FAFF" flatShading /></mesh>
      ))}
      <B s={[10, 0.6, 28]} p={[32, -0.6, -6]} c="#EEF6FF" />
      <B s={[10, 2.6, 28]} p={[32, -3.2, -6]} c="#BFDDF2" />
      {/* a low wooden fence between the land zones */}
      {[-12, 0, 13].map((x) => (
        <group key={x} position={[x, 0, -2]}>
          {[-8, -5, -2, 1, 4, 7].map((z) => <Rod key={z} p={[0, 0.5, z]} h={1} r={0.1} c="#9A6538" />)}
          {[0.35, 0.75].map((y) => <B key={y} s={[0.1, 0.12, 15]} p={[0, y, -0.5]} c="#B07A4A" />)}
        </group>
      ))}
      {/* the far hills stand on the land's back strip, so no sky shows under them; then trees and the sun */}
      <mesh position={[-14, 0, -16]} scale={[10, 6, 3.9]}><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#79B356" /></mesh>
      <mesh position={[4, 0, -16]} scale={[9, 6.5, 3.9]}><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#4F8F45" /></mesh>
      <mesh position={[18, 0, -16]} scale={[5, 3.5, 3.9]}><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#B9A65E" /></mesh>
      <mesh position={[-26, 22, -30]}><sphereGeometry args={[2, 32, 24]} /><meshBasicMaterial color="#FFD23F" /></mesh>
      {[[-20, -10], [-9, -11], [-14, -12]].map(([x, z], i) => (
        <group key={x} position={[x, 0, z]} scale={1 + (i % 2) * 0.3}>
          <Rod p={[0, 1, 0]} h={2} r={0.2} r2={0.28} c="#7A5636" />
          {[[0, 2.6, 0, 1.2], [0.7, 2.2, 0.3, 0.8], [-0.7, 2.2, -0.2, 0.85]].map(([x2, y, z2, r]) => <mesh key={x2} position={[x2, y, z2]} castShadow><sphereGeometry args={[r, 24, 18]} /><meshStandardMaterial color="#3F9A3E" /></mesh>)}
        </group>
      ))}

      {/* meadow: grass tufts and small flowers */}
      {Array.from({ length: 16 }, (_, i) => (
        <group key={i} position={[-23 + ((i * 7) % 11), 0, -8 + ((i * 5) % 15)]}>
          {[0, 1, 2].map((j) => <Point key={j} p={[(j - 1) * 0.1, 0.25, 0]} h={0.5} r={0.05} c="#4FA34A" rz={(j - 1) * 0.35} />)}
        </group>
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
              <mesh position={[0.17, 0.08, side * 0.09]} scale={[0.3, 0.4, 1]}><sphereGeometry args={[0.1, 14, 10]} /><meshStandardMaterial color="#111111" /></mesh>
            </group>
          ))}
          <mesh position={[0.62, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.32, 0.02, 6, 24, Math.PI]} /><meshStandardMaterial color="#2E6A2A" /></mesh>
          {[[-0.3, 0.75], [-0.4, 1.2]].map(([x, z]) => <Egg key={z} s={[0.1, 0.1, 0.1]} p={[x, 0.7, (z - 1) * 0.3]} c="#3F8A3A" />)}
          {/* folded back legs with webbed feet, and front legs */}
          {[1, -1].map((side) => (
            <group key={side}>
              <Egg s={[0.5, 0.22, 0.22]} p={[-0.35, 0.25, side * 0.55]} r={[0, side * 0.3, 0]} c="#4FAE3E" />
              <Egg s={[0.4, 0.12, 0.14]} p={[0, 0.12, side * 0.7]} r={[0, -side * 0.3, 0]} c="#4FAE3E" />
              {[-0.3, 0, 0.3].map((a) => <Egg key={a} s={[0.18, 0.03, 0.05]} p={[0.3 + Math.cos(a) * 0.1, 0.03, side * 0.78 + Math.sin(a) * 0.2]} r={[0, -a, 0]} c="#3F9A34" />)}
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
          {[0, 1, 2].map((j) => <Egg key={`l${j}`} s={[0.5, 0.04, 0.12]} p={[0.3, 3 + j * 1.2 + (i % 3) * 0.4, 0]} r={[0, j * 2, -0.4]} c="#5E9A35" />)}
        </group>
      ))}
      {[[0.9, 3.6], [1.8, 6.6], [7.6, 6.9], [12, 1.4], [12.4, 5.8], [8.4, -7.4], [5.6, -8.2], [10.6, 6.4]].map(([x, z], i) => (
        <group key={`fern${i}`} position={[x, 0, z]} rotation-y={i * 1.1}>
          {Array.from({ length: 7 }, (_, j) => (
            <group key={j} rotation-y={(j / 7) * Math.PI * 2}>
              <Egg s={[0.55, 0.05, 0.14]} p={[0.45, 0.32, 0]} r={[0, 0, 0.55]} c={j % 2 ? '#2F7A35' : '#3C8A3A'} />
            </group>
          ))}
        </group>
      ))}
      {[[9, -9, 1.1], [3.8, -10.5, 1], [12, -10.2, 0.9]].map(([x, z, k]) => (
        <group key={`ft${x}`} position={[x, 0, z]} scale={k}>
          <Rod p={[0, 1.6, 0]} h={3.2} r={0.22} r2={0.32} c="#5E4630" />
          {[[0, 3.8, 0, 1.4], [0.9, 3.2, 0.3, 1], [-0.9, 3.3, -0.2, 1.05], [0.2, 4.6, -0.2, 1]].map(([x2, y, z2, r]) => <mesh key={x2} position={[x2, y, z2]} castShadow><sphereGeometry args={[r, 24, 18]} /><meshStandardMaterial color="#2E7A3A" /></mesh>)}
        </group>
      ))}
      <group position={[2, 0, -7]}>
        <Rod p={[0, 1.6, 0]} h={3.2} r={0.25} r2={0.35} c="#7A5636" />
        {[[-1.2, 3.4, 0, 1.6], [1, 3.6, 0.2, 1.5], [0, 4.2, -0.3, 1.6], [0.3, 3.4, 0.9, 1.1]].map(([x, y, z, r]) => <mesh key={x} position={[x, y, z]} scale={[1, 0.6, 1]} castShadow><sphereGeometry args={[r, 24, 16]} /><meshStandardMaterial color="#3F8A35" /></mesh>)}
      </group>
      <mesh rotation-x={-Math.PI / 2} position={[7.6, 0.03, 4.6]} scale={[1.4, 1, 1]}><circleGeometry args={[1.4, 40]} /><meshStandardMaterial color="#7A5A3A" roughness={0.6} /></mesh>

      {/* an Asian elephant and her calf */}
      {s('elephant', [4.2, 0, -1.5], <>
        <group rotation-y={0.3}><Elephant ears={ears} trunk={trunk} /></group>
        <group position={[3.2, 0, 2.2]} rotation-y={0.6}><Elephant ears={calfEars} trunk={calfTrunk} k={0.48} tusks={false} /></group>
      </>)}

      {/* a Formosan black bear mother sits under a tree, and her cub climbs the trunk */}
      {s('black-bear', [10, 0, -2], <>
        <group position={[1.5, 0, -0.6]}>
          <Rod p={[0, 2.8, 0]} h={5.6} r={0.32} r2={0.42} c="#5E4630" />
          {[[0, 6.2, 0, 1.5], [1, 5.6, 0.3, 1.1], [-1, 5.7, -0.2, 1.1], [0.2, 6.9, -0.2, 1]].map(([x, y, z, r]) => <mesh key={x} position={[x, y, z]} castShadow><sphereGeometry args={[r, 24, 18]} /><meshStandardMaterial color="#2E7A3A" /></mesh>)}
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

      {/* African savanna: dry grass tufts and flat-topped acacia trees */}
      {Array.from({ length: 14 }, (_, i) => (
        <group key={`g${i}`} position={[13.8 + ((i * 7) % 9), 0, -8 + ((i * 5) % 15)]}>
          {[0, 1, 2, 3].map((j) => <Point key={j} p={[(j - 1.5) * 0.12, 0.45, 0]} h={0.9} r={0.06} c="#B8A04A" rz={(j - 1.5) * 0.3} />)}
        </group>
      ))}
      {[[15, -8, 0.8], [21.5, -6.5, 0.9]].map(([x, z, k]) => (
        <group key={`ac${x}`} position={[x, 0, z]} scale={k}><Acacia /></group>
      ))}

      {/* a giraffe eats acacia leaves with her long tongue, and her calf stands close */}
      {s('giraffe', [17, 0, -1], <>
        <group position={[4.4, 0, -1.2]} scale={0.85}><Acacia /></group>
        <Giraffe neck={neck} />
        <group position={[-1.1, 0, 1.5]} rotation-y={-0.3}><Giraffe neck={calfNeck} k={0.42} /></group>
      </>)}

      {/* the ice: snowdrifts, blocks of ice, an iceberg and the cold sea behind */}
      <mesh rotation-x={-Math.PI / 2} position={[32, 0.04, -10]}><planeGeometry args={[10, 4]} /><meshStandardMaterial color="#2B6FA8" roughness={0.3} /></mesh>
      <group position={[33, 0, -10]}>
        <mesh position={[0, 1.4, 0]} rotation-y={0.4}><cylinderGeometry args={[1.6, 2.4, 3, 6]} /><meshStandardMaterial color="#DDF1FF" flatShading /></mesh>
        <mesh position={[0.3, 3.3, 0]} rotation-y={0.9}><coneGeometry args={[1.5, 1.6, 6]} /><meshStandardMaterial color="#EEF8FF" flatShading /></mesh>
      </group>
      {[[28, -5, 1.4], [35.5, -3, 1.1], [35.5, 4, 1.6], [27.8, 6.5, 1]].map(([x, z, k], i) => (
        <mesh key={`i${i}`} position={[x, 0.3 * k, z]} rotation-y={i} scale={[k, k * 0.6, k]}><dodecahedronGeometry args={[0.8, 0]} /><meshStandardMaterial color="#CFEAFB" flatShading /></mesh>
      ))}
      {[[28.4, 1.5], [34, -6], [33.5, 6.5]].map(([x, z]) => <mesh key={`d${x}`} position={[x, 0, z]} scale={[2, 0.5, 1.4]}><sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#FFFFFF" /></mesh>)}
      {Array.from({ length: 30 }, (_, i) => <mesh key={`s${i}`} ref={(m) => { snow.current[i] = m }}><sphereGeometry args={[0.07, 8, 6]} /><meshBasicMaterial color="#FFFFFF" /></mesh>)}

      {/* an emperor penguin dad with the egg on his feet, and chicks huddled close */}
      {s('penguin', [31.6, 0, -0.5], <>
        <group rotation-y={-0.2}><Penguin flippers={flippers} egg /></group>
        <group position={[-1.8, 0, -0.8]} rotation-y={0.4}><Penguin k={0.95} /></group>
        {[[1.4, 0.8], [2.2, 0.1], [1.7, -0.7]].map(([x, z], i) => (
          <group key={i} ref={(g) => { chicks.current[i] = g }} position={[x, 0, z]} rotation-y={-0.4 - i * 0.2}><Chick /></group>
        ))}
      </>)}

      {/* a Weddell seal rests by its breathing hole; a friend pops up through it for air */}
      {s('weddell-seal', [28.4, 0, 4.4], <>
        <Seal />
        <mesh rotation-x={-Math.PI / 2} position={[2.4, 0.02, 0.3]}><circleGeometry args={[0.6, 32]} /><meshStandardMaterial color="#1F5F98" /></mesh>
        <mesh rotation-x={-Math.PI / 2} position={[2.4, 0.015, 0.3]}><ringGeometry args={[0.6, 0.75, 32]} /><meshStandardMaterial color="#CFE6F5" /></mesh>
        <group ref={sealHead} position={[2.4, 0, 0.3]}>
          <mesh position={[0, 0.18, 0]}><sphereGeometry args={[0.3, 20, 16]} /><meshStandardMaterial color="#5E6773" /></mesh>
          <Egg s={[0.12, 0.1, 0.14]} p={[0.06, 0.14, 0.24]} c="#8A929C" />
          {[1, -1].map((side) => <mesh key={side} position={[side * 0.12, 0.27, 0.22]}><sphereGeometry args={[0.05, 10, 8]} /><meshStandardMaterial color="#111111" /></mesh>)}
        </group>
      </>)}

      {/* a swarm of Antarctic krill under the sea, the penguins' and seals' food */}
      {s('krill', [25, 0, 1.5], <>
        {Array.from({ length: 40 }, (_, i) => <group key={i} ref={(g) => { krill.current[i] = g }}><Krill /></group>)}
      </>)}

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
      <Canvas shadows="soft" camera={{ position: [0, 20, 40], fov: 42 }} dpr={[1, 2]}>
        <Fit />
        <World live={live} pins={pins} still={still} held={held} />
        <OrbitControls makeDefault target={[6.5, 4, 0]} enableDamping minDistance={8} maxDistance={70} screenSpacePanning={false}
          onChange={(e) => {
            // Sliding stays in the park: only left and right.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-19, Math.min(32, t.x)), 4, 0)
          }}
          minPolarAngle={0.6} maxPolarAngle={1.5} minAzimuthAngle={-0.9} maxAzimuthAngle={0.9} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <p className="scene-hint">一指轉，兩指滑或縮放，點動物或泡泡；手放上去，會動的東西會停 One finger turns, two slide or zoom. Touch it and moving things stop</p>
    </div>
  )
}

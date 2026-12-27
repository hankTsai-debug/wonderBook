import { useFrame } from '@react-three/fiber'
import { type RefObject, useRef } from 'react'
import type { Group, Mesh } from 'three'
import Baked from './Baked.tsx'
import { DARK, IRON, type Kit, LAMP, RED, RUBBER, STEEL, WHITE, YELLOW, glassCab, lattice, mudguard, track, truckCab, truckWheel } from './kit.ts'

// The machines on the building site, each built from its real parts. Every machine faces +x: the
// cab, the blade, the drum or the arm is on the right. The parts that move are their own groups, and
// Site3D moves them.

type Ref = RefObject<Group | null>
const ORANGE = '#F28A1E'
const DIRT = '#8E6A44'

// 挖土機 -------------------------------------------------------------------------------------------

function excavatorBody(k: Kit) {
  track(k, -1.1, 4)
  track(k, 1.1, 4)
  k.box([2.4, 0.45, 1.5], [0, 0.25, 0], DARK)
  k.cyl(1.25, 0.2, [0, 0.95, 0], DARK, [0, 0, 0], 24)
  // the turning upper body: a deck, the engine cover with its grille, the round counterweight
  k.box([3.6, 0.28, 2.6], [0, 1.05, 0], YELLOW)
  k.box([1.8, 0.8, 2.5], [-0.75, 1.33, 0], YELLOW)
  for (const s of [1, -1]) for (let i = 0; i < 6; i++) k.cube([0.08, 0.5, 0.04], [-1.4 + i * 0.22, 1.75, s * 1.26], DARK)
  k.at([-1.5, 1.33, 0], [0, 0, 0], () => {
    k.cyl(1.3, 0.95, [0, 0.475, 0], YELLOW, [0, 0, 0], 24)
    k.cyl(1.31, 0.14, [0, 0.2, 0], DARK, [0, 0, 0], 24)
  }, [0.45, 1, 1])
  // the exhaust pipe and the rail on the engine cover
  k.cyl(0.07, 0.55, [-0.4, 2.4, -0.75], DARK)
  k.cyl(0.1, 0.08, [-0.4, 2.68, -0.75], DARK)
  k.rod([-1.6, 2.13, -1.15], [-1.6, 2.5, -1.15], 0.03, YELLOW)
  k.rod([-0.2, 2.13, -1.15], [-0.2, 2.5, -1.15], 0.03, YELLOW)
  k.rod([-1.6, 2.5, -1.15], [-0.2, 2.5, -1.15], 0.03, YELLOW)
  // a tool box on the right of the boom, and the brackets the boom and its cylinders sit on
  k.box([1.3, 0.75, 0.75], [0.95, 1.33, -1.0], YELLOW)
  for (const z of [-0.72, -0.08]) k.box([0.7, 1.05, 0.1], [1.25, 1.33, z], YELLOW)
  k.box([0.5, 0.55, 0.9], [1.75, 1.0, -0.4], YELLOW)
  // the cab: glass all round, corner posts, a lamp on its roof, a mirror and a step
  k.at([-0.4, 1.33, 0.55], [0, 0, 0], () => {
    glassCab(k, 1.4, 1.65, 1.15, YELLOW)
    k.cube([0.14, 0.12, 0.3], [0.62, 1.78, -0.2], LAMP)
    k.rod([0.6, 1.2, 0.6], [0.85, 1.4, 0.75], 0.025, DARK)
    k.cube([0.06, 0.28, 0.16], [0.86, 1.45, 0.78], DARK)
  })
  k.box([0.4, 0.06, 0.3], [0.4, 0.95, 1.35], DARK)
}

/** The boom, the stick and the bucket, from the boom's foot (the part that turns). */
function excavatorArm(k: Kit) {
  // the boom: a long bent arm, and the pins at its foot and its elbow
  k.slab([[-0.3, -0.28], [2.2, 0.22], [4.15, -0.05], [4.15, 0.42], [2.3, 0.88], [-0.3, 0.3]], 0.5, [0, 0, 0], YELLOW)
  k.wheel(0.17, 0.62, [0, 0, 0], STEEL, 12)
  k.wheel(0.16, 0.56, [4, 0.2, 0], STEEL, 12)
  // two boom cylinders from the body to the boom's belly
  for (const z of [-0.33, 0.33]) k.ram([0.35, -0.95, z], [1.75, 0.3, z], 0.12, YELLOW)
  // the stick cylinder on the boom's back
  k.ram([1.5, 0.85, 0], [4.1, 0.8, 0], 0.11, YELLOW)
  k.at([4, 0.2, 0], [0, 0, -1.9], () => {
    // the stick, and the bucket cylinder on its outer side
    k.slab([[-0.65, -0.22], [2.35, -0.16], [2.35, 0.16], [-0.65, 0.28]], 0.38, [0, 0, 0], YELLOW)
    k.ram([-0.2, 0.42, 0], [1.85, 0.38, 0], 0.09, YELLOW)
    k.beam([1.85, 0.38], [2.35, 0.42], 0.1, 0.42, DARK)
    k.wheel(0.12, 0.44, [2.3, 0, 0], STEEL, 12)
    // the bucket: a curved shell, two side plates and four teeth
    k.at([2.3, 0, 0], [0, 0, 0.35], () => {
      const R = 0.62, cx = 0.55, cy = 0.02, a0 = -0.35, a1 = 2.9, n = 9
      const pts: [number, number][] = [[0, 0.05]]
      for (let i = 0; i <= n; i++) {
        const a = a1 - (i / n) * (a1 - a0)
        pts.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R])
        if (i < n) {
          const m = a1 - ((i + 0.5) / n) * (a1 - a0)
          k.cube([R * ((a1 - a0) / n) + 0.02, 0.06, 1.0], [cx + Math.cos(m) * R, cy + Math.sin(m) * R, 0], IRON, [0, 0, m + Math.PI / 2])
        }
      }
      for (const z of [-0.5, 0.5]) k.slab(pts, 0.06, [0, 0, z], YELLOW)
      const lip: [number, number] = [cx + Math.cos(a0) * R, cy + Math.sin(a0) * R]
      for (const z of [-0.36, -0.12, 0.12, 0.36]) k.cube([0.08, 0.28, 0.12], [lip[0] - 0.02, lip[1] - 0.12, z], DARK, [0, 0, -0.2])
    })
  })
}

export function Excavator({ arm }: { arm: Ref }) {
  return (
    <>
      <Baked build={excavatorBody} />
      <group ref={arm} position={[1.2, 2.2, -0.4]}><Baked build={excavatorArm} /></group>
    </>
  )
}

// Trucks -----------------------------------------------------------------------------------------

/** The frame of a truck, its six wheels with mudguards, and the cab at the front (x from 1.6). */
function truckBase(k: Kit, cab: string, tank = IRON) {
  for (const z of [-0.55, 0.55]) k.box([6, 0.32, 0.18], [0, 0.8, z], DARK)
  for (const x of [-2.6, -1.2, 0.2, 1.6, 2.8]) k.box([0.18, 0.26, 1.1], [x, 0.83, 0], DARK)
  for (const z of [-1, 1]) {
    for (const x of [-1.9, -0.6, 2.35]) truckWheel(k, [x, 0.6, z], z)
    mudguard(k, [2.35, 0.6, z], 0.6, 0.5, cab)
    k.box([2.2, 0.06, 0.55], [-1.25, 1.28, z], DARK)
    // the fuel tank on the side, with its straps
    k.cyl(0.28, 0.9, [0.75, 0.92, z * 0.92], tank, [0, 0, Math.PI / 2], 14)
    for (const x of [0.45, 1.05]) k.ring(0.29, 0.025, [x, 0.92, z * 0.92], DARK, [0, Math.PI / 2, 0])
  }
  k.at([1.6, 1.12, 0], [0, 0, 0], () => truckCab(k, cab, 1.6, 2.0, 2.2))
  // the exhaust stack behind the cab
  k.cyl(0.08, 2.3, [1.5, 2.2, 0.85], STEEL, [0, 0, 0], 10)
}

function dumpBase(k: Kit) {
  truckBase(k, YELLOW)
  // the hinge the box turns on, at the back
  k.box([0.3, 0.3, 1.4], [-2.6, 0.85, 0], DARK)
  k.box([0.4, 0.2, 0.7], [1.3, 0.95, 0], DARK)
}

/** The box, from its hinge at the back: ribbed sides, a lip over the cab, a load of gravel. */
function dumpBox(k: Kit) {
  const RIB = '#A81C16'
  k.wheel(0.13, 1.5, [0, 0, 0], STEEL, 10)
  k.box([4.05, 0.16, 2.3], [2, 0.08, 0], RED)
  for (const s of [1, -1]) {
    k.slab([[0, 0.1], [4.05, 0.1], [4.05, 1.45], [0.25, 1.3]], 0.1, [0, 0, s * 1.15], RED)
    k.box([4.05, 0.12, 0.18], [2, 1.3, s * 1.18], RIB, [0, 0, 0.037])
    for (const x of [0.55, 1.35, 2.15, 2.95, 3.7]) k.box([0.12, 1.15 + x * 0.04, 0.08], [x, 0.12, s * 1.22], RIB)
    k.box([3.9, 0.1, 0.08], [2, 0.5, s * 1.22], RIB)
  }
  // the front wall and the lip that keeps stones off the cab; the tail gate at the back
  k.box([0.14, 1.65, 2.4], [4.0, 0.1, 0], RED)
  k.box([0.75, 0.1, 2.4], [4.32, 1.68, 0], RED, [0, 0, -0.12])
  for (const z of [-0.8, 0, 0.8]) k.box([0.1, 1.2, 0.1], [4.1, 0.2, z], RIB)
  k.box([0.12, 1.15, 2.36], [-0.04, 0.2, 0], RIB)
  // the gravel: lumpy grey stones
  const load: [number, number, number, number, string][] = [[1.0, 1.3, -0.4, 0.75, '#8C8C8C'], [2.1, 1.4, 0.3, 0.85, '#9A9893'], [3.1, 1.35, -0.3, 0.75, '#8C8C8C'], [1.7, 1.45, -0.5, 0.6, '#A9A49A'], [2.7, 1.5, 0.5, 0.6, '#A9A49A']]
  for (const [x, y, z, r, c] of load) k.ball(r, [x, y - 0.2, z], c, [1.3, 0.5, 1.15], 10)
}

/** A cylinder from a fixed point a to a moving point (to), redrawn each frame: a barrel and a rod. */
function Stretch({ a, to, r, c, stages = 1 }: { a: [number, number]; to: () => [number, number]; r: number; c: string; stages?: number }) {
  const g = useRef<Group>(null)
  const rods = useRef<(Mesh | null)[]>([])
  useFrame(() => {
    if (!g.current) return
    const [bx, by] = to()
    const dx = bx - a[0], dy = by - a[1], L = Math.hypot(dx, dy)
    g.current.rotation.z = Math.atan2(dy, dx) - Math.PI / 2
    rods.current.forEach((m, i) => {
      if (!m) return
      // Telescope stages: each one starts a little before the one under it ends.
      const from = stages > 1 ? (i / stages) * L * 0.95 : 0, len = stages > 1 ? L / stages + 0.05 * L : L
      m.position.y = from + len / 2
      m.scale.y = Math.max(0.01, len)
    })
  })
  return (
    <group ref={g} position={[a[0], a[1], 0]}>
      {Array.from({ length: stages }, (_, i) => (
        <mesh key={i} ref={(m) => { rods.current[i] = m }}>
          <cylinderGeometry args={[r * (1 - i * 0.22), r * (1 - i * 0.22), 1, 12]} />
          <meshStandardMaterial color={i === stages - 1 && stages > 1 ? '#D5DBE2' : c} roughness={0.4} metalness={i === stages - 1 && stages > 1 ? 0.5 : 0} />
        </mesh>
      ))}
    </group>
  )
}

export function DumpTruck({ bed }: { bed: Ref }) {
  // The box turns about its hinge at (-2.6, 1); the lifting cylinder pushes on it 3.5 from the hinge.
  const top = (): [number, number] => {
    const t = bed.current?.rotation.z ?? 0
    return [-2.6 + 3.5 * Math.cos(t) - 0.05 * Math.sin(t), 1 + 3.5 * Math.sin(t) + 0.05 * Math.cos(t)]
  }
  return (
    <>
      <Baked build={dumpBase} />
      <Stretch a={[1.3, 1.1]} to={top} r={0.15} c={YELLOW} stages={3} />
      <group ref={bed} position={[-2.6, 1, 0]}><Baked build={dumpBox} /></group>
    </>
  )
}

// 水泥攪拌車 -----------------------------------------------------------------------------------------

/** The mixer's drum outline, from its closed front (y -2.1) to its open back (y 2.15): [radius, y]. */
const DRUM: [number, number][] = [[0.05, -2.1], [0.55, -2.0], [1.0, -1.6], [1.3, -0.8], [1.38, -0.1], [1.25, 0.8], [0.92, 1.6], [0.62, 2.0], [0.58, 2.15]]
const drumR = (y: number) => {
  for (let i = 1; i < DRUM.length; i++) {
    const [r0, y0] = DRUM[i - 1], [r1, y1] = DRUM[i]
    if (y <= y1) return r0 + ((y - y0) / (y1 - y0)) * (r1 - r0)
  }
  return DRUM[DRUM.length - 1][0]
}

function mixerBase(k: Kit) {
  truckBase(k, WHITE, '#4F8FD9')
  // the stands the drum turns on, front and back
  k.box([0.35, 1.15, 1.3], [1.15, 1.0, 0], IRON)
  for (const z of [-0.7, 0.7]) k.rod([-2.4, 1.0, z], [-2.6, 2.4, z * 0.8], 0.09, IRON)
  k.wheel(0.18, 1.6, [-2.55, 2.42, 0], DARK, 12)
  // the hopper the concrete goes in, and the chute it comes down, folded at the back
  k.lathe([[0.22, 0], [0.75, 0.65], [0.78, 0.7]], [-3.25, 3.25, 0], YELLOW, [0, 0, 0], 16)
  k.cyl(0.24, 0.5, [-3.25, 3.05, 0], YELLOW)
  k.at([-3.4, 2.75, 0], [0, 0, -2.4], () => {
    k.box([1.1, 0.06, 0.5], [0.55, 0, 0], YELLOW)
    for (const z of [-0.25, 0.25]) k.box([1.1, 0.22, 0.04], [0.55, 0, z], YELLOW)
  })
  k.at([-4.15, 2.0, 0], [0, 0, -1.65], () => {
    k.box([0.9, 0.06, 0.45], [0.45, 0, 0], ORANGE)
    for (const z of [-0.22, 0.22]) k.box([0.9, 0.2, 0.04], [0.45, 0, z], ORANGE)
  })
  // a ladder up the back to the hopper, and the deck at its top
  for (const z of [-0.65, -0.25]) k.rod([-3.0, 0.5, z], [-2.75, 3.1, z], 0.04, IRON)
  for (let i = 0; i < 7; i++) {
    const y = 0.7 + i * 0.36
    k.rod([-3.0 + (y - 0.5) * 0.096, y, -0.65], [-3.0 + (y - 0.5) * 0.096, y, -0.25], 0.03, IRON)
  }
  k.box([0.8, 0.06, 0.6], [-2.85, 3.1, -0.45], IRON)
}

function mixerDrum(k: Kit) {
  k.lathe(DRUM, [0, 0, 0], WHITE, [0, 0, 0], 28)
  // two red spiral fins round the drum (inside a real drum they push the concrete); they turn with it
  for (const off of [0, Math.PI]) {
    for (let i = 0; i < 80; i++) {
      const y = -1.75 + (i / 79) * 3.5, a = off + (i / 79) * Math.PI * 3.2, r = drumR(y) + 0.01
      k.cube([0.08, 0.2, 0.26], [Math.cos(a) * r, y, Math.sin(a) * r], RED, [0, -a, 0])
    }
  }
  // the steel ring that rolls on the back rollers, and the open mouth
  k.ring(1.2, 0.07, [0, 1.0, 0], DARK, [Math.PI / 2, 0, 0])
  k.ring(0.58, 0.06, [0, 2.15, 0], DARK, [Math.PI / 2, 0, 0])
}

export function ConcreteMixer({ drum }: { drum: Ref }) {
  return (
    <>
      <Baked build={mixerBase} />
      {/* the drum leans back, so its open mouth is high at the back */}
      <group position={[-0.75, 2.75, 0]} rotation-z={-0.2}>
        <group ref={drum} rotation-z={Math.PI / 2}><Baked build={mixerDrum} /></group>
      </group>
    </>
  )
}

// 推土機 -------------------------------------------------------------------------------------------

function bulldozer(k: Kit) {
  track(k, -1.15, 3.7)
  track(k, 1.15, 3.7)
  k.box([3.2, 0.5, 1.5], [0, 0.3, 0], DARK)
  for (const z of [-1.15, 1.15]) k.box([3.5, 0.08, 0.92], [-0.1, 0.88, z], YELLOW)
  // the engine cover in front, with its grille and side louvres, and the body under the cab
  k.box([1.9, 1.05, 1.7], [0.85, 0.85, 0], YELLOW)
  for (let i = 0; i < 5; i++) k.cube([0.04, 0.08, 1.2], [1.81, 1.05 + i * 0.16, 0], DARK)
  for (const s of [1, -1]) for (let i = 0; i < 4; i++) k.cube([0.3, 0.06, 0.04], [0.85, 1.15 + i * 0.16, s * 0.86], DARK)
  k.box([1.6, 0.7, 2.3], [-0.8, 0.85, 0], YELLOW)
  // the exhaust stack with its cap, and the air cleaner
  k.cyl(0.08, 0.95, [1.25, 2.37, -0.45], DARK)
  k.cube([0.2, 0.04, 0.2], [1.25, 2.86, -0.45], DARK, [0, 0, 0.3])
  k.cyl(0.15, 0.4, [0.55, 2.1, 0.45], DARK)
  // the cab with glass, inside a strong roll-over frame (ROPS) that protects the driver
  k.at([-0.8, 1.55, 0], [0, 0, 0], () => glassCab(k, 1.3, 1.4, 1.5, YELLOW))
  for (const x of [-1.55, -0.05]) for (const z of [-0.9, 0.9]) k.box([0.16, 1.65, 0.16], [x, 1.55, z], DARK)
  k.box([1.8, 0.14, 2.0], [-0.8, 3.15, 0], YELLOW)
  for (const z of [-0.6, 0.6]) k.cube([0.08, 0.1, 0.2], [0.08, 3.12, z], LAMP)
  // the blade: curved, with a steel cutting edge, side plates and a lip on top
  const cx = 3.8, cy = 0.85, R = 1.25, a0 = 2.4, a1 = 3.9, n = 7
  for (let i = 0; i < n; i++) {
    const m = a0 + ((i + 0.5) / n) * (a1 - a0)
    k.cube([0.14, R * ((a1 - a0) / n) + 0.03, 3.7], [cx + Math.cos(m) * R, cy + Math.sin(m) * R, 0], YELLOW, [0, 0, m])
  }
  const bot: [number, number] = [cx + Math.cos(a1) * R, cy + Math.sin(a1) * R]
  k.cube([0.12, 0.2, 3.7], [bot[0] + 0.05, bot[1] + 0.05, 0], IRON, [0, 0, 0.4])
  const pts: [number, number][] = []
  for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * (a1 - a0); pts.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]) }
  pts.push([2.95, 0.05], [2.95, 1.65])
  for (const z of [-1.85, 1.85]) k.slab(pts, 0.08, [0, 0, z], YELLOW)
  for (const z of [-1.2, 0, 1.2]) k.beam([2.6, 1.0], [2.95, 1.55], 0.12, 0.1, DARK, z)
  // the push arms beside the tracks, and the two cylinders that lift the blade
  for (const z of [-1.68, 1.68]) {
    k.beam([0.1, 0.45], [2.75, 0.4], 0.25, 0.18, YELLOW, z)
    k.wheel(0.12, 0.25, [0.1, 0.45, z], STEEL, 10)
  }
  for (const z of [-0.65, 0.65]) k.ram([1.65, 1.75, z], [2.6, 1.3, z], 0.1, YELLOW)
  // the ripper at the back: a frame, a cylinder and one big hooked tooth
  k.box([0.25, 0.4, 1.2], [-1.95, 0.55, 0], DARK)
  k.beam([-1.95, 0.95], [-2.55, 0.85], 0.2, 0.9, YELLOW)
  k.ram([-1.85, 1.3, 0], [-2.5, 1.0, 0], 0.08, YELLOW)
  k.slab([[-2.45, 1.0], [-2.7, 1.0], [-2.65, 0.15], [-2.4, 0.0], [-2.48, 0.35]], 0.16, [0, 0, 0], DARK)
  for (const z of [-0.95, 0.95]) k.cube([0.06, 0.14, 0.2], [-1.62, 1.35, z], RED)
  // the dirt it pushes
  k.ball(1.2, [3.55, 0.25, 0], DIRT, [0.6, 0.38, 1.3], 14)
  k.ball(0.5, [4.15, 0.1, -0.9], DIRT, [1, 0.5, 1], 10)
}

export function Bulldozer({ dozer }: { dozer: Ref }) {
  return <group ref={dozer}><Baked build={bulldozer} /></group>
}

// 壓路機 -------------------------------------------------------------------------------------------

function roller(k: Kit) {
  // the smooth steel drum, its rims and hub, held in a yoke frame
  k.wheel(1, 2.4, [1.6, 1, 0], '#9AA5B1', 32)
  for (const z of [-1.2, 1.2]) k.ring(0.98, 0.045, [1.6, 1, z], DARK)
  k.wheel(0.35, 2.6, [1.6, 1, 0], IRON, 14)
  for (const z of [-1.38, 1.38]) {
    k.slab([[1.15, 0.75], [2.05, 0.75], [2.1, 2.15], [0.9, 2.15]], 0.14, [0, 0, z], YELLOW)
    k.wheel(0.22, 0.2, [1.6, 1, z], DARK, 12)
  }
  k.box([1.4, 0.32, 2.9], [1.5, 2.1, 0], YELLOW)
  // the scraper that keeps the drum clean, and the bar that sprays water on it
  k.cube([0.08, 0.1, 2.4], [2.62, 0.55, 0], DARK, [0, 0, 0.6])
  k.rod([2.72, 1.75, -1.2], [2.72, 1.75, 1.2], 0.04, STEEL)
  for (let i = 0; i < 7; i++) k.cube([0.08, 0.08, 0.06], [2.72, 1.68, -1.05 + i * 0.35], DARK)
  k.tube([[2.72, 1.75, 0], [2.6, 2.3, 0], [2.0, 2.55, 0]], 0.04, DARK)
  // the joint in the middle where the roller bends to steer
  k.box([0.7, 0.5, 0.8], [0.55, 0.75, 0], DARK)
  k.cyl(0.15, 0.7, [0.55, 1.0, 0], STEEL)
  // the engine at the back, its grille, the water tank on it, two tyres
  k.box([2.1, 1.15, 1.9], [-1.25, 0.65, 0], YELLOW)
  for (let i = 0; i < 4; i++) k.cube([0.04, 0.08, 1.3], [-2.31, 0.9 + i * 0.2, 0], DARK)
  for (const s of [1, -1]) for (let i = 0; i < 5; i++) k.cube([0.25, 0.06, 0.04], [-1.6 + i * 0.12, 1.4, s * 0.96], DARK, [0, 0, 1.2])
  k.box([0.8, 0.5, 1.7], [0.5, 1.25, 0], YELLOW)
  for (const z of [-1.05, 1.05]) {
    truckWheel(k, [-1.6, 0.72, z], z, 0.72, 0.55)
    mudguard(k, [-1.6, 0.72, z], 0.72, 0.6, YELLOW)
  }
  for (const s of [1, -1]) k.cube([0.04, 0.12, 0.22], [-2.32, 1.55, s * 0.7], RED)
  // the driver's place: a deck, a seat, a steering wheel, and a canopy roof on four posts
  k.box([2.0, 0.12, 2.0], [-1.1, 1.8, 0], DARK)
  k.box([0.55, 0.22, 0.6], [-1.3, 1.92, 0], DARK)
  k.box([0.14, 0.6, 0.6], [-1.6, 2.1, 0], DARK)
  k.rod([-0.45, 1.92, 0], [-0.75, 2.6, 0], 0.04, DARK)
  k.ring(0.22, 0.03, [-0.75, 2.62, 0], DARK, [Math.PI / 2, 0.45, 0])
  for (const x of [-2.0, -0.2]) for (const z of [-0.85, 0.85]) k.box([0.1, 1.75, 0.1], [x, 1.92, z], DARK)
  k.box([2.1, 0.14, 2.0], [-1.1, 3.67, 0], YELLOW)
  k.cyl(0.13, 0.22, [-1.1, 3.92, 0], ORANGE, [0, 0, 0], 12)
}

export function RoadRoller({ roll }: { roll: Ref }) {
  return <group ref={roll}><Baked build={roller} /></group>
}

// 打樁機 -------------------------------------------------------------------------------------------

const MAST_TOP = 13

function pileDriver(k: Kit) {
  track(k, -1.0, 3.8, 0.8, 0.7)
  track(k, 1.0, 3.8, 0.8, 0.7)
  k.box([2.2, 0.4, 1.3], [0, 0.25, 0], DARK)
  // the body with its counterweight and the cab
  k.box([3.3, 1.35, 2.2], [-0.35, 0.9, 0], YELLOW)
  k.box([0.6, 1.0, 2.3], [-2.1, 0.9, 0], DARK)
  for (const s of [1, -1]) for (let i = 0; i < 5; i++) k.cube([0.08, 0.6, 0.04], [-1.6 + i * 0.22, 1.6, s * 1.11], DARK)
  k.at([0.45, 2.25, 0.55], [0, 0, 0], () => glassCab(k, 1.2, 1.4, 1.0, YELLOW))
  k.cyl(0.07, 0.6, [-1.2, 2.55, -0.6], DARK)
  // the leader: a tall red lattice mast that holds the hammer straight, its guide rails and its foot
  lattice(k, 1.3, 1.8, -0.25, 0.25, 0.8, MAST_TOP, 0.7, 0.06, RED)
  for (const z of [-0.45, 0.45]) k.rod([1.85, 1.0, z], [1.85, MAST_TOP, z], 0.05, STEEL, 6)
  for (let y = 1.5; y < MAST_TOP; y += 1.4) k.cube([0.12, 0.08, 1.0], [1.82, y, 0], RED)
  k.box([1.0, 0.5, 1.0], [1.4, 0.45, 0], DARK)
  // the backstay that props the mast, and the head with its pulleys
  for (const z of [-0.6, 0.6]) k.rod([-1.3, 2.25, z], [1.3, 8.6, z * 0.3], 0.07, DARK)
  k.box([1.3, 0.4, 0.8], [1.75, MAST_TOP, 0], RED)
  k.wheel(0.25, 0.15, [2.2, MAST_TOP + 0.2, 0], STEEL, 14)
  k.wheel(0.25, 0.15, [1.3, MAST_TOP + 0.2, 0], STEEL, 14)
  k.cube([0.12, 0.12, 0.12], [1.55, MAST_TOP + 0.5, 0], RED)
  // the concrete pile going into the ground, with marks to see how deep it went, and the dug ring
  k.box([0.5, 6.9, 0.5], [2.2, 0, 0], '#C9CDD2')
  for (let y = 1; y < 6.9; y += 1) k.box([0.52, 0.05, 0.52], [2.2, y, 0], RED)
  k.box([0.62, 0.2, 0.62], [2.2, 6.75, 0], DARK)
  k.ball(0.8, [2.2, 0, 0], DIRT, [1, 0.25, 1], 12)
}

function hammer(k: Kit) {
  k.box([0.8, 1.6, 0.8], [0, 0, 0], DARK)
  for (const y of [0.3, 0.8, 1.3]) k.box([0.84, 0.1, 0.84], [0, y, 0], IRON)
  k.box([0.5, 0.2, 0.5], [0, 1.6, 0], STEEL)
  k.cube([0.15, 0.15, 0.15], [0, 1.85, 0], IRON)
  for (const z of [-0.45, 0.45]) k.box([0.2, 1.3, 0.14], [-0.35, 0.15, z], IRON)
}

export function PileDriver({ hammer: ham }: { hammer: Ref }) {
  // The hammer's rope runs from the top of the mast down to the hammer, so it grows as the hammer falls.
  const rope = useRef<Mesh>(null)
  useFrame(() => {
    const h = ham.current, m = rope.current
    if (!h || !m) return
    const from = h.position.y + 1.9, len = MAST_TOP + 0.2 - from
    m.position.y = from + len / 2
    m.scale.y = Math.max(0.01, len)
  })
  return (
    <>
      <Baked build={pileDriver} />
      <mesh ref={rope} position={[2.2, 10, 0]}><cylinderGeometry args={[0.035, 0.035, 1, 6]} /><meshStandardMaterial color={RUBBER} /></mesh>
      <group ref={ham} position={[2.2, 7, 0]}><Baked build={hammer} /></group>
    </>
  )
}


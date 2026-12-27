import type { RefObject } from 'react'
import type { Group } from 'three'
import Baked from './Baked.tsx'
import { CONCRETE, DARK, GLASS, IRON, type Kit, LAMP, RED, RUBBER, RUST, SAFETY, STEEL, WHITE, WOOD, YELLOW, glassCab, lattice, worker } from './kit.ts'

// The building site around the machines: the building going up, its scaffolding, the tower crane,
// the fence and its gate, the site office, and the small things that lie about on a real site.

const PLY = '#D98E3A'
const PIPE = '#9AA5B1'
const ORANGE = '#F26A1E'

// 起重機 -------------------------------------------------------------------------------------------

function craneMast(k: Kit) {
  // a concrete base with its bolts, and the lattice mast with a ladder inside
  k.box([3.4, 0.8, 3.4], [0, 0, 0], CONCRETE)
  for (const x of [-0.55, 0.55]) for (const z of [-0.55, 0.55]) k.box([0.35, 0.25, 0.35], [x, 0.8, z], DARK)
  lattice(k, -0.55, 0.55, -0.55, 0.55, 0.8, 15.8, 1.1, 0.07, YELLOW)
  for (const x of [-0.18, 0.18]) k.rod([x, 0.8, 0.3], [x, 15.8, 0.3], 0.025, IRON, 5)
  for (let y = 1.1; y < 15.8; y += 0.4) k.rod([-0.18, y, 0.3], [0.18, y, 0.3], 0.018, IRON, 4)
}

/** All that turns on top of the mast, from the slewing ring (y 16). */
function craneTop(k: Kit) {
  k.cyl(0.85, 0.35, [0, -0.1, 0], DARK, [0, 0, 0], 24)
  k.box([2.2, 0.35, 2.0], [0, 0.1, 0], YELLOW)
  // the operator's cab beside the jib, glass at the front and below
  k.at([1.1, -0.9, 1.35], [0, 0, 0], () => glassCab(k, 1.5, 1.4, 1.1, WHITE))
  k.box([1.4, 0.12, 0.8], [0.3, 0.42, 1.35], IRON)
  // the tower head: four legs up to a point, and the ties from it to both arms
  for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) k.rod([x, 0.45, z], [0, 4.2, 0], 0.07, YELLOW, 6)
  for (const y of [1.6, 2.8]) k.rod([-0.35, y, 0], [0.35, y, 0], 0.04, YELLOW, 5)
  k.cube([0.18, 0.18, 0.18], [0, 4.35, 0], RED)
  for (const z of [-0.06, 0.06]) {
    k.rod([0, 4.2, z], [10, 1.7, z], 0.03, DARK, 5)
    k.rod([0, 4.2, z], [-5.4, 0.8, z], 0.03, DARK, 5)
  }
  // the jib: a long triangle lattice, two chords below and one above, zigzag braces between
  const j0 = 0.8, j1 = 17
  for (const z of [-0.45, 0.45]) k.rod([j0, 0.5, z], [j1, 0.5, z], 0.07, YELLOW, 6)
  k.rod([j0, 1.7, 0], [j1 - 0.6, 1.7, 0], 0.07, YELLOW, 6)
  for (let x = j0; x < j1 - 0.6; x += 1) {
    for (const z of [-0.45, 0.45]) {
      k.rod([x, 0.5, z], [x + 0.5, 1.7, 0], 0.035, YELLOW, 5)
      k.rod([x + 0.5, 1.7, 0], [Math.min(j1, x + 1), 0.5, z], 0.035, YELLOW, 5)
    }
    k.rod([x, 0.5, -0.45], [x, 0.5, 0.45], 0.03, YELLOW, 5)
  }
  k.rod([j1 - 0.6, 1.7, 0], [j1, 0.5, 0], 0.05, YELLOW, 5)
  k.cube([0.15, 0.15, 0.15], [j1, 0.7, 0], RED)
  // the counter-jib: side beams, a walkway with a rail, the winch, and stacked concrete counterweights
  for (const z of [-0.6, 0.6]) k.box([5.6, 0.3, 0.15], [-3.0, 0.3, z], YELLOW)
  k.box([5.6, 0.05, 1.1], [-3.0, 0.4, 0], IRON)
  for (const x of [-1.2, -2.6, -4.0, -5.4]) k.rod([x, 0.6, 0.6], [x, 1.5, 0.6], 0.025, YELLOW, 4)
  k.rod([-0.4, 1.5, 0.6], [-5.6, 1.5, 0.6], 0.025, YELLOW, 4)
  k.wheel(0.35, 0.8, [-2.3, 0.85, 0], DARK, 16)
  k.box([0.6, 0.55, 0.5], [-2.3, 0.45, -0.75], IRON)
  for (let i = 0; i < 4; i++) k.box([0.55, 0.5, 1.5], [-5.1, -1.65 + i * 0.53, 0], i % 2 ? '#A9AFB6' : CONCRETE)
  // the trolley that runs along the jib, its wheels, and the hook's cables
  k.box([1.0, 0.25, 1.0], [11, 0.2, 0], DARK)
  for (const x of [10.6, 11.4]) for (const z of [-0.45, 0.45]) k.wheel(0.1, 0.06, [x, 0.5, z], IRON, 8)
  for (const z of [-0.18, 0.18]) k.rod([11, 0.2, z], [11, -2.6, z * 0.6], 0.02, RUBBER, 4)
  // the hook block with its pulley and the hook, and a load of beams hanging on two slings
  k.box([0.7, 0.7, 0.4], [11, -3.1, 0], SAFETY)
  k.wheel(0.22, 0.42, [11, -2.65, 0], STEEL, 12)
  k.ring(0.2, 0.06, [11, -3.45, 0], DARK, [0, 0, Math.PI], Math.PI * 1.4)
  for (const x of [10.2, 11.8]) k.rod([11, -3.55, 0], [x, -4.3, 0], 0.025, RUBBER, 4)
  for (const z of [-0.3, 0, 0.3]) k.box([2.2, 0.22, 0.22], [11, -4.6, z], RUST)
}

/** An invisible box that catches taps; it draws nothing and has no glow. */
function HitBox({ size, at }: { size: [number, number, number]; at: [number, number, number] }) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
    </mesh>
  )
}

export function Crane({ slew }: { slew: RefObject<Group | null> }) {
  return (
    <>
      <Baked build={craneMast} />
      {/* The mast and jib are thin rods, so invisible boxes round them keep the crane easy to tap. */}
      <HitBox size={[1.6, 15, 1.6]} at={[0, 8.3, 0]} />
      <group ref={slew} position={[0, 16, 0]}>
        <Baked build={craneTop} />
        <HitBox size={[16.4, 1.8, 1.4]} at={[8.9, 1.1, 0]} />
        <HitBox size={[6.4, 1.4, 1.4]} at={[-3, 0.6, 0]} />
      </group>
    </>
  )
}

// 混凝土和鋼筋 -------------------------------------------------------------------------------------

const COLS: [number, number][] = [[-4.5, -3], [4.5, -3], [-4.5, 3], [4.5, 3], [0, -3], [0, 3]]

function building(k: Kit) {
  k.box([10.8, 0.15, 7.8], [0, 0, 0], '#A9AFB6')
  for (let f = 0; f < 4; f++) {
    const y = f * 3.2
    for (const [x, z] of COLS) k.box([0.6, 2.75, 0.6], [x, y, z], '#A9AFB6')
    k.box([10.4, 0.45, 7.4], [0, y + 2.75, 0], CONCRETE)
    // the beams under the slab edges
    for (const z of [-3.4, 3.4]) k.box([10.4, 0.35, 0.4], [0, y + 2.4, z], '#AEB4BB')
    for (const x of [-5, 0, 5]) k.box([0.4, 0.35, 7.4], [x, y + 2.4, 0], '#AEB4BB')
  }
  // steel props still holding up the newest slab while its concrete hardens
  for (const x of [-3, -1.5, 1.5, 3]) for (const z of [-1.5, 1.5]) k.rod([x, 9.6, z], [x, 12.35, z], 0.05, STEEL, 6)
  // on the top: the left half is fresh concrete just poured, the right half a mat of rebar waiting
  k.box([4.8, 0.06, 6.8], [-2.5, 12.8, 0], '#8D949C')
  for (let x = 0.4; x <= 4.8; x += 0.4) k.rod([x, 12.95, -3.3], [x, 12.95, 3.3], 0.035, RUST, 4)
  for (let z = -3.2; z <= 3.2; z += 0.4) k.rod([0.2, 13.0, z], [4.9, 13.0, z], 0.035, RUST, 4)
  // rebar cages sticking up for the next columns: four bars tied with square hoops
  for (const [x, z] of COLS) {
    if (x === -4.5 && z === 3) continue
    for (const dx of [-0.18, 0.18]) for (const dz of [-0.18, 0.18]) k.rod([x + dx, 12.8, z + dz], [x + dx, 14.6, z + dz], 0.035, RUST, 5)
    for (const y of [13.3, 13.8, 14.3]) {
      for (const s of [-0.18, 0.18]) {
        k.cube([0.4, 0.03, 0.03], [x, y, z + s], RUST)
        k.cube([0.03, 0.03, 0.4], [x + s, y, z], RUST)
      }
    }
  }
  // one column already boxed in with plywood formwork, propped by two braces
  k.box([0.9, 1.7, 0.9], [-4.5, 12.8, 3], PLY)
  for (const y of [13.2, 13.9]) k.box([0.95, 0.1, 0.95], [-4.5, y, 3], WOOD)
  k.rod([-4.05, 14.0, 3], [-2.9, 12.85, 3], 0.05, WOOD, 5)
  k.rod([-4.5, 14.0, 2.55], [-4.5, 12.85, 1.4], 0.05, WOOD, 5)
  // the pump hose that brings the concrete up: over the edge, down the side, to a small pump
  k.tube([[-2.6, 12.95, 0.5], [-4.6, 13.15, 1.8], [-5.5, 12.6, 3.2], [-5.6, 8, 3.6], [-5.7, 3, 3.7], [-5.8, 0.4, 4.0], [-6.2, 0.25, 5.0]], 0.13, '#3B4450')
  k.ring(0.16, 0.05, [-2.6, 12.95, 0.5], ORANGE, [0, Math.PI / 2, 0])
  k.at([-6.6, 0, 5.6], [0, -0.4, 0], () => {
    k.box([1.6, 0.9, 1.0], [0, 0.35, 0], YELLOW)
    k.lathe([[0.2, 0], [0.5, 0.45]], [-0.4, 1.25, 0], DARK, [0, 0, 0], 12)
    for (const z of [-0.5, 0.5]) k.wheel(0.3, 0.15, [0.2, 0.3, z], RUBBER, 14)
  })
  // a worker pouring, on the fresh concrete
  worker(k, [-1.4, 12.85, 0.6], Math.PI * 0.75)
}

export function Building() {
  return <Baked build={building} />
}

// 施工架 -------------------------------------------------------------------------------------------

const POLES = [-4.6, -1.6, 1.4, 4.4]

function scaffold(k: Kit) {
  // standards on base plates, two rows; ledgers, cross pieces and planks at every floor
  for (const x of POLES) for (const z of [0, 1.1]) {
    k.box([0.3, 0.05, 0.3], [x, 0, z], DARK)
    k.rod([x, 0, z], [x, 13.8, z], 0.06, PIPE, 6)
  }
  for (let f = 0; f <= 4; f++) {
    const y = f * 3.2 + 0.15
    for (const z of [0, 1.1]) k.rod([-4.8, y, z], [4.6, y, z], 0.05, PIPE, 6)
    for (const x of POLES) k.rod([x, y, -0.1], [x, y, 1.2], 0.05, PIPE, 6)
    if (f === 0) continue
    for (const z of [0.2, 0.55, 0.9]) k.box([9.3, 0.06, 0.32], [-0.1, y + 0.05, z], WOOD)
    // the guard rails and the yellow toe board on the open side, so nobody and nothing falls
    for (const h of [0.55, 1.05]) k.rod([-4.8, y + h, 1.1], [4.6, y + h, 1.1], 0.04, PIPE, 6)
    k.box([9.3, 0.18, 0.04], [-0.1, y + 0.1, 1.12], SAFETY)
  }
  // diagonal braces up the outer face, and a ladder in the left bay
  for (let f = 0; f < 4; f++) {
    const a = f * 3.2 + 0.15, b = a + 3.2, i = f % 3
    k.rod([POLES[i], a, 1.15], [POLES[i + 1], b, 1.15], 0.04, PIPE, 5)
    k.rod([-3.6, a, 0.55], [-3.2, b, 0.55], 0.04, IRON, 5)
    k.rod([-3.0, a, 0.55], [-2.6, b, 0.55], 0.04, IRON, 5)
    for (let r = 0.35; r < 3.2; r += 0.4) {
      const x = -3.6 + (r / 3.2) * 0.4
      k.rod([x, a + r, 0.55], [x + 0.6, a + r, 0.55], 0.025, IRON, 4)
    }
  }
}

export function Scaffolding() {
  return (
    <>
      <Baked build={scaffold} />
      {/* the green safety net over the outside, which catches anything that drops */}
      <mesh position={[-0.1, 6.9, 1.22]}><planeGeometry args={[9.4, 13.8]} /><meshStandardMaterial color="#3F9A4E" transparent opacity={0.25} side={2} depthWrite={false} /></mesh>
    </>
  )
}

// 工地圍籬 -----------------------------------------------------------------------------------------

/** A band of slanted yellow-and-black stripes, w wide and h tall, on the plane z. */
function stripes(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  k.box([w, h, 0.04], [x, y, z], DARK)
  const n = Math.round(w / (h * 1.1))
  const d = w / n
  for (let i = 0; i < n; i++) {
    const x0 = x - w / 2 + i * d
    k.slab([[x0, y], [x0 + d * 0.5, y], [Math.min(x0 + d * 0.5 + h * 0.5, x + w / 2), y + h], [Math.min(x0 + h * 0.5, x + w / 2), y + h]], 0.02, [0, 0, z + 0.03], SAFETY)
  }
}

function gate(k: Kit) {
  // two posts and two gate leaves, each with a frame, a brace, stripes and a small wheel
  for (const x of [-4.05, 4.05]) {
    k.box([0.3, 3.0, 0.3], [x, 0, 0], IRON)
    k.box([0.7, 0.25, 0.7], [x, 0, 0], CONCRETE)
  }
  for (const s of [-1, 1]) {
    const cx = s * 1.95
    k.box([3.75, 2.2, 0.08], [cx, 0.3, 0], SAFETY)
    for (const y of [0.3, 2.45]) k.box([3.85, 0.1, 0.14], [cx, y - 0.05, 0], DARK)
    for (const x of [cx - 1.88, cx + 1.88]) k.box([0.1, 2.3, 0.14], [x, 0.25, 0], DARK)
    k.beam([cx - 1.8, 0.45], [cx + 1.8, 2.3], 0.1, 0.12, DARK, 0.06)
    stripes(k, cx, 0.55, 0.05, 3.6, 0.35)
    k.wheel(0.14, 0.08, [cx - s * 1.6, 0.15, 0.1], RUBBER, 12)
  }
  // a chain and a padlock where the two leaves meet
  for (let i = 0; i < 4; i++) k.ring(0.07, 0.02, [-0.18 + i * 0.12, 1.3 - Math.sin((i / 3) * Math.PI) * 0.1, 0.1], IRON, [0, i % 2 ? Math.PI / 2 : 0, 0])
  k.box([0.16, 0.2, 0.08], [0.05, 1.0, 0.12], RED)
  // the sign on two posts: a red stop hand, and a blue sign that says to wear a hard hat
  for (const x of [-1.5, 1.5]) k.box([0.1, 2.9, 0.1], [x, 2.5, -0.1], IRON)
  k.box([3.8, 2.1, 0.08], [0, 3.0, 0], WHITE)
  k.box([3.9, 0.08, 0.1], [0, 5.07, 0], DARK)
  k.cyl(0.82, 0.05, [-0.95, 4.05, 0.06], RED, [Math.PI / 2, Math.PI / 8, 0], 8)
  k.box([0.5, 0.55, 0.04], [-0.95, 3.6, 0.1], WHITE)
  for (let i = 0; i < 4; i++) k.box([0.1, 0.35, 0.04], [-1.13 + i * 0.12, 4.15, 0.1], WHITE)
  k.box([0.1, 0.3, 0.04], [-0.62, 3.8, 0.1], WHITE, [0, 0, -0.7])
  k.cyl(0.82, 0.05, [0.95, 4.05, 0.06], '#2366C4', [Math.PI / 2, 0, 0], 28)
  k.dome(0.38, [0.95, 3.85, 0.1], WHITE, [1, 1, 0.15])
  k.box([1.0, 0.08, 0.04], [0.95, 3.8, 0.1], WHITE)
}

export function Gate() {
  return <Baked build={gate} />
}

/** One panel of the fence at x, w wide: posts on feet, a white board, a striped band and a top rail. */
function panel(k: Kit, x: number, w: number) {
  for (const s of [-1, 1]) {
    k.box([0.12, 2.65, 0.12], [x + s * (w / 2 - 0.06), 0, 0], IRON)
    k.box([0.5, 0.22, 0.65], [x + s * (w / 2 - 0.06), 0, 0], CONCRETE)
  }
  k.box([w - 0.14, 2.15, 0.06], [x, 0.22, 0], '#F4F1E8')
  k.box([w, 0.1, 0.12], [x, 2.4, 0], IRON)
  stripes(k, x, 0.25, 0.05, w - 0.16, 0.45)
}

function fence(k: Kit) {
  k.at([0, 0, 12], [0, 0, 0], () => {
    for (let i = 0; i < 22; i++) {
      const x = -42 + i * 4
      if (x === -14 || x === -10) continue
      panel(k, x, 3.9)
    }
    // a short panel closes the gap between the gate and the fence
    panel(k, -9.02, 2.1)
  })
}

export function Fence() {
  return <Baked build={fence} />
}

// 安全帽 -------------------------------------------------------------------------------------------

function office(k: Kit) {
  const BLUE = '#3F7FD9', RIB = '#3570C2'
  // a container on four blocks, its corner fittings, and ribs pressed into its sides
  for (const x of [-2.2, 2.2]) for (const z of [-1, 1]) k.box([0.5, 0.25, 0.5], [x, 0, z], CONCRETE)
  k.box([5, 2.6, 2.6], [0, 0.25, 0], BLUE)
  for (const x of [-2.4, 2.4]) for (const y of [0.25, 2.65]) for (const z of [-1.2, 1.2]) k.box([0.22, 0.2, 0.22], [x, y, z], DARK)
  for (let x = -2.25; x <= 2.25; x += 0.3) {
    if (x > 0.8 && x < 2.1) continue
    if (x > -1.9 && x < -0.5) continue
    k.box([0.12, 2.3, 0.05], [x, 0.4, 1.31], RIB)
  }
  // a window with its frame and cross bar, and a door with a handle and a small window
  k.box([1.4, 1.2, 0.06], [-1.2, 1.25, 1.31], WHITE)
  k.box([1.2, 1.0, 0.08], [-1.2, 1.35, 1.32], GLASS)
  k.box([0.06, 1.0, 0.1], [-1.2, 1.35, 1.33], WHITE)
  k.box([1.0, 2.05, 0.06], [1.45, 0.35, 1.31], '#E8EEF2')
  k.box([0.5, 0.45, 0.08], [1.45, 1.75, 1.33], GLASS)
  k.box([0.18, 0.06, 0.08], [1.1, 1.3, 1.36], DARK)
  // the steps up to the door, an air conditioner on the end wall, a lamp over the door
  k.box([1.1, 0.12, 0.5], [1.45, 0.12, 1.6], IRON)
  k.box([1.1, 0.12, 0.35], [1.45, 0, 1.95], IRON)
  k.box([0.35, 0.6, 0.8], [2.68, 1.2, 0], '#E8EEF2')
  for (let i = 0; i < 4; i++) k.box([0.02, 0.5, 0.06], [2.86, 1.25, -0.3 + i * 0.2], DARK)
  k.cube([0.3, 0.12, 0.2], [1.45, 2.55, 1.4], LAMP)
  // the giant hard hat on the roof: its dome, a ridge over the top and the brim
  k.dome(1.2, [0.6, 2.85, 0], SAFETY, [1, 0.8, 1])
  k.box([1.9, 0.16, 0.28], [0.6, 3.68, 0], SAFETY, [0, 0, 0])
  k.cyl(1.6, 0.1, [0.6, 2.9, 0], SAFETY, [0, 0, 0], 28)
  k.cube([0.9, 0.08, 1.1], [1.9, 2.93, 0], SAFETY)
  // a worker on the way in
  worker(k, [-0.2, 0, 2.3], -Math.PI / 2, WHITE)
}

export function Office() {
  return <Baked build={office} />
}

// Things lying about the site ------------------------------------------------------------------------

function cone(k: Kit, x: number, z: number) {
  k.box([0.55, 0.06, 0.55], [x, 0, z], RUBBER)
  k.lathe([[0.24, 0], [0.05, 0.8], [0, 0.8]], [x, 0.06, z], ORANGE, [0, 0, 0], 14)
  for (const y of [0.3, 0.55]) k.cyl(0.24 - y * 0.24 + 0.012, 0.1, [x, 0.06 + y, z], WHITE, [0, 0, 0], 14, 0.24 - (y + 0.1) * 0.24 + 0.012)
}

function pallet(k: Kit, x: number, z: number, fn: () => void) {
  k.at([x, 0, z], [0, 0, 0], () => {
    for (const bx of [-0.5, 0, 0.5]) k.box([0.15, 0.12, 1.2], [bx, 0, 0], WOOD)
    for (let i = 0; i < 5; i++) k.box([1.2, 0.04, 0.18], [0, 0.12, -0.5 + i * 0.25], WOOD)
    k.at([0, 0.16, 0], [0, 0, 0], fn)
  })
}

function props(k: Kit) {
  // cones along the new road and inside the gate
  for (const x of [-37, -33, -29, -25, -21]) cone(k, x, 6.6)
  for (const x of [-17.6, -10.4]) cone(k, x, 9.6)
  // a stack of rebar on wooden sleepers, and a bundle tied with wire
  k.at([15.5, 0, -4.5], [0, 0.25, 0], () => {
    for (const x of [-1.8, 0, 1.8]) k.box([0.25, 0.2, 1.6], [x, 0, 0], WOOD)
    for (let row = 0; row < 3; row++) for (let i = 0; i < 9 - row; i++) {
      const z = -0.6 + (i + row * 0.5) * 0.15, y = 0.25 + row * 0.11
      k.rod([-2.6, y, z], [2.6, y, z], 0.05, RUST, 5)
    }
    for (const x of [-1, 1]) k.ring(0.32, 0.02, [x, 0.4, 0], IRON, [0, Math.PI / 2, 0], Math.PI, [1, 0.6, 1])
  })
  // bricks and cement bags on pallets beside the sand
  for (const [px, pz] of [[-1.5, -7.2], [0.2, -7.6]] as const) {
    pallet(k, px, pz, () => {
      for (let y = 0; y < 3; y++) for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
        k.box([0.24, 0.12, 0.5], [-0.42 + i * 0.28, y * 0.14, -0.27 + j * 0.54], '#B5553C')
      }
    })
  }
  pallet(k, 1.9, -7.0, () => {
    for (let y = 0; y < 3; y++) for (let i = 0; i < 2; i++) k.ball(0.32, [-0.27 + i * 0.54, 0.12 + y * 0.2, 0], '#E8E2D0', [0.85, 0.32, 1.6], 10)
  })
  // a portable toilet beside the office
  k.at([36, 0, -2.5], [0, -0.3, 0], () => {
    k.box([1.3, 0.1, 1.3], [0, 0, 0], DARK)
    k.box([1.2, 2.2, 1.2], [0, 0.1, 0], '#2E9C6A')
    k.box([1.35, 0.12, 1.35], [0, 2.3, 0], '#E8EEF2')
    k.dome(0.55, [0, 2.42, 0], '#E8EEF2', [1, 0.35, 1])
    k.box([0.9, 1.9, 0.05], [0, 0.2, 0.61], '#258458')
    for (let i = 0; i < 3; i++) k.box([0.5, 0.04, 0.06], [0, 1.65 + i * 0.09, 0.64], DARK)
    k.box([0.12, 0.18, 0.08], [0.3, 1.1, 0.65], RED)
    k.cyl(0.06, 0.5, [-0.4, 2.6, -0.4], DARK)
  })
  // workers in hard hats and bright vests: one with a flag by the road, one by the mixer
  worker(k, [-23, 0, 7.8], -Math.PI / 2, SAFETY, true)
  k.at([-22.6, 0, 8.15], [0, 0, 0], () => {
    k.rod([0, 2.0, 0], [0, 3.0, 0], 0.03, DARK)
    k.box([0.05, 0.4, 0.55], [0, 2.55, 0.29], RED)
  })
  worker(k, [16, 0, 4.6], 0)
  worker(k, [-11.5, 0, 3.2], -Math.PI * 0.6, WHITE)
}

export function Props() {
  return <Baked build={props} />
}

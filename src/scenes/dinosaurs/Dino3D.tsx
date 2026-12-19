import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useRef } from 'react'
import { AdditiveBlending, type Group, type Mesh, type MeshBasicMaterial, Shape, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { B, BubbleLinks, Bubbles, type Pins, Spot, useHold, type V3 } from '../world3d.tsx'

// 恐龍 shelf page: a valley long ago, with the ground cut open in front like a cake to show a fossil.
// Each thing is a topic: a T-rex, a Triceratops, pterosaurs flying over, a small feathered dinosaur
// beside a bird (birds are dinosaurs), the fossil in the rock, and a far-off space rock in the sky
// (why the dinosaurs died out). The pterosaurs and the rock move slowly; a finger or the mouse on
// the picture stops them, so a small child can tap a bubble.

const names = NAMES.dinosaurs
const FOLLOW = new Set(['pterosaurs', 'dinosaur-extinction'])
// The space rock's path across the far sky, behind the hills.
const ROCK_FROM = new Vector3(-10, 13, -40), ROCK_TO = new Vector3(34, 1, -40)
const BACK = ROCK_FROM.clone().sub(ROCK_TO).normalize()
const UP = new Vector3(0, 1, 0)
const SPARKS = [0, 1, 2, 3, 4, 5, 6, 7]
const LIFT: Record<string, number> = { 't-rex': 0.6, triceratops: 0.6, fossils: 0.4, 'birds-are-dinosaurs': 0.6, 'dinosaur-extinction': 0.6, pterosaurs: 0.4 }

/** A ball stretched into an egg shape, for bodies and heads. */
function Egg({ s, p = [0, 0, 0], c, r = [0, 0, 0] }: { s: V3; p?: V3; c: string; r?: V3 }) {
  return (
    <mesh position={p} scale={s} rotation={r} castShadow>
      <sphereGeometry args={[1, 40, 28]} />
      <meshStandardMaterial color={c} roughness={0.85} />
    </mesh>
  )
}

/** A rod: a cylinder from its middle, tipped by rz (and ry). */
function Rod({ p, h, r, c, rz = 0, ry = 0, r2 = r }: { p: V3; h: number; r: number; c: string; rz?: number; ry?: number; r2?: number }) {
  return (
    <mesh position={p} rotation={[0, ry, rz]} castShadow>
      <cylinderGeometry args={[r, r2, h, 20]} />
      <meshStandardMaterial color={c} roughness={0.85} />
    </mesh>
  )
}

/** A pointed thing (horn, tooth, claw, toe): a cone whose tip points along rz from straight up. */
function Point({ p, h, r, c, rz = 0, rx = 0, ry = 0 }: { p: V3; h: number; r: number; c: string; rz?: number; rx?: number; ry?: number }) {
  return (
    <mesh position={p} rotation={[rx, ry, rz]} castShadow>
      <coneGeometry args={[r, h, 16]} />
      <meshStandardMaterial color={c} roughness={0.7} />
    </mesh>
  )
}

/** An eye: a white ball with a dark pupil looking out to the side. */
function Eye({ p, r, side }: { p: V3; r: number; side: number }) {
  return (
    <group position={p}>
      <mesh><sphereGeometry args={[r, 20, 16]} /><meshStandardMaterial color="#FFF8E7" roughness={0.3} /></mesh>
      <mesh position={[r * 0.25, r * 0.05, side * r * 0.7]}><sphereGeometry args={[r * 0.55, 16, 12]} /><meshStandardMaterial color="#1B2238" roughness={0.2} /></mesh>
    </group>
  )
}

/** A three-toed foot with claws, pointing forward (+x). */
function Foot({ p, k, c }: { p: V3; k: number; c: string }) {
  return (
    <group position={p} scale={k}>
      <Egg s={[0.45, 0.2, 0.35]} p={[0.1, 0.18, 0]} c={c} />
      {[-0.28, 0, 0.28].map((z) => (
        <group key={z} position={[0.35, 0.12, z]} rotation-y={-z * 0.8}>
          <Point p={[0.25, 0, 0]} h={0.6} r={0.11} c={c} rz={-Math.PI / 2} />
          <Point p={[0.6, -0.02, 0]} h={0.22} r={0.06} c="#EFE6D2" rz={-Math.PI / 2 - 0.4} />
        </group>
      ))}
    </group>
  )
}

/** Small darker stripes along a back, so the skin is not one flat colour. */
function Stripes({ at, c }: { at: [number, number, number, number][]; c: string }) {
  return <>{at.map(([x, y, w, rz]) => <Egg key={x} s={[0.18, 0.12, w]} p={[x, y, 0]} r={[0, 0, rz]} c={c} />)}</>
}

// The T-rex's tail pieces: where each sits, and how thick it is.
const TAIL = [0, 1, 2, 3, 4, 5].map((i) => [-2 - i * 0.95, 3.75 - i * 0.08 + Math.sin(i * 0.7) * 0.12, 1 - i / 6.5] as const)

function TRex({ head, jaw }: { head: RefObject<Group | null>; jaw: RefObject<Group | null> }) {
  const c = '#5E8B4E', dark = '#476E3B', belly = '#C3CF92'
  return (
    <group>
      {/* body: hips, chest and a pale belly, with a tail that thins to a point */}
      <Egg s={[1.6, 1.35, 1.15]} p={[-0.6, 3.7, 0]} c={c} />
      <Egg s={[1.5, 1.25, 1.05]} p={[0.8, 4.1, 0]} r={[0, 0, 0.35]} c={c} />
      <Egg s={[1.7, 0.85, 0.9]} p={[0.3, 3.25, 0]} r={[0, 0, 0.2]} c={belly} />
      {/* the tail: overlapping pieces that thin to a point, each with a dark stripe on top */}
      {TAIL.map(([x, y, k], i) => <Egg key={i} s={[1.15, 0.95 * k, 0.85 * k]} p={[x, y, 0]} r={[0, 0, 0.08]} c={c} />)}
      <Point p={[-8.1, 3.4, 0]} h={1.4} r={0.2} c={c} rz={Math.PI / 2 + 0.1} />
      <Stripes c={dark} at={[...TAIL.map(([x, y, k]): [number, number, number, number] => [x, y + 0.9 * k, 0.6 * k, 0.08]), [-0.8, 5, 0.75, 0.1], [0.5, 5.25, 0.7, 0.35]]} />
      <Egg s={[0.75, 0.85, 0.7]} p={[1.9, 4.9, 0]} r={[0, 0, -0.5]} c={c} />
      {/* head, with a jaw that opens a little, teeth, eyes under a brow and nostrils */}
      <group ref={head} position={[2.4, 5.5, 0]}>
        <Egg s={[1, 0.75, 0.72]} p={[0.3, 0.15, 0]} c={c} />
        <Egg s={[1.25, 0.5, 0.56]} p={[1.35, -0.02, 0]} c={c} />
        <Egg s={[1.1, 0.2, 0.5]} p={[1.2, 0.42, 0]} c={dark} />
        {[1, -1].flatMap((side) => [
          <Eye key={`e${side}`} p={[0.6, 0.35, side * 0.52]} r={0.16} side={side} />,
          <Egg key={`b${side}`} s={[0.3, 0.1, 0.12]} p={[0.62, 0.55, side * 0.5]} c={dark} />,
          <mesh key={`n${side}`} position={[2.45, 0.12, side * 0.18]}><sphereGeometry args={[0.06, 12, 8]} /><meshStandardMaterial color="#22301C" /></mesh>,
          ...[0.7, 1.05, 1.4, 1.75, 2.1].map((x) => <Point key={`t${side}${x}`} p={[x, -0.48, side * 0.4]} h={0.24} r={0.06} c="#FFFDF5" rz={Math.PI} />),
        ])}
        <Egg s={[1.15, 0.16, 0.42]} p={[1.25, -0.48, 0]} c="#8C3A3A" />
        <group ref={jaw} position={[0.2, -0.4, 0]}>
          <Egg s={[1.3, 0.26, 0.5]} p={[1.05, -0.12, 0]} c={dark} />
          {[1, -1].flatMap((side) => [0.7, 1.1, 1.5, 1.9].map((x) => <Point key={`${side}${x}`} p={[x, 0.1, side * 0.36]} h={0.2} r={0.05} c="#FFFDF5" />))}
        </group>
      </group>
      {/* tiny arms with two claws each */}
      {[1, -1].map((side) => (
        <group key={side} position={[1.7, 3.9, side * 0.75]}>
          <Rod p={[0.15, -0.15, 0]} h={0.6} r={0.11} c={c} rz={-0.7} />
          <Rod p={[0.45, -0.45, 0]} h={0.5} r={0.09} c={c} rz={0.3} />
          {[-0.05, 0.05].map((z) => <Point key={z} p={[0.45, -0.75, side * z]} h={0.18} r={0.04} c="#EFE6D2" rz={Math.PI} />)}
        </group>
      ))}
      {/* strong legs: a big thigh, a shin, and a three-toed foot */}
      {[1, -1].map((side) => (
        <group key={side} position={[0, 0, side * 0.8]}>
          <Egg s={[0.95, 1.35, 0.6]} p={[-0.3, 3.05, 0]} r={[0, 0, 0.3]} c={c} />
          <Rod p={[0.05, 1.65, 0]} h={1.6} r={0.36} r2={0.26} c={c} rz={-0.35} />
          <Rod p={[0.15, 0.6, 0]} h={0.9} r={0.24} r2={0.2} c={c} rz={0.2} />
          <Foot p={[0.1, 0, 0]} k={1} c={dark} />
        </group>
      ))}
    </group>
  )
}

function Triceratops({ head }: { head: RefObject<Group | null> }) {
  const c = '#B8834F', dark = '#946238', belly = '#DDBB8C', horn = '#F2EAD8'
  const band = (x: number) => Math.sqrt(1 - (x / 2.6) ** 2)
  return (
    <group>
      <Egg s={[2.6, 1.45, 1.5]} p={[0, 2.4, 0]} c={c} />
      <Egg s={[2.3, 0.9, 1.25]} p={[0, 1.85, 0]} c={belly} />
      {/* darker bands across the back */}
      {[-1.6, -0.8, 0, 0.8, 1.6].map((x) => <Egg key={x} s={[0.22, 1.45 * band(x) + 0.03, 1.5 * band(x) + 0.03]} p={[x, 2.42, 0]} c={dark} />)}
      {[0, 1, 2, 3].map((i) => {
        const k = 1 - i / 4.5
        return <Egg key={i} s={[0.8, 0.7 * k, 0.7 * k]} p={[-2.5 - i * 0.75, 2.3 - i * 0.18, 0]} r={[0, 0, 0.15]} c={c} />
      })}
      <Point p={[-5.6, 1.6, 0]} h={0.9} r={0.18} c={c} rz={Math.PI / 2 + 0.25} />
      {/* four thick legs, each with a knee and a round foot with toenails */}
      {[[-1.3, 1], [-1.3, -1], [1.4, 1], [1.4, -1]].map(([x, side]) => (
        <group key={`${x}${side}`} position={[x, 0, side * 0.9]}>
          <Egg s={[0.6, 0.85, 0.5]} p={[0, 1.75, 0]} c={c} />
          <Rod p={[0.05, 0.75, 0]} h={1.2} r={0.36} r2={0.4} c={c} />
          <mesh position={[0.08, 0.1, 0]} castShadow><cylinderGeometry args={[0.45, 0.5, 0.2, 24]} /><meshStandardMaterial color={dark} /></mesh>
          {[-0.22, 0, 0.22].map((z) => <Egg key={z} s={[0.12, 0.1, 0.1]} p={[0.5, 0.1, z]} c={horn} />)}
        </group>
      ))}
      <group ref={head} position={[2.5, 2.4, 0]}>
        {/* the frill: a shield with a pale band and little spikes round its edge */}
        <group position={[0.1, 0.6, 0]} rotation={[0, Math.PI / 2 - 0.5, -0.35]}>
          <mesh><circleGeometry args={[1.7, 64]} /><meshStandardMaterial color="#C9754A" side={2} /></mesh>
          <mesh position={[0, 0, 0.01]}><ringGeometry args={[1.15, 1.45, 64]} /><meshStandardMaterial color="#E7A865" side={2} /></mesh>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => {
            const a = -0.5 + (i / 12) * (Math.PI + 1)
            return <Point key={i} p={[Math.cos(a) * 1.78, Math.sin(a) * 1.78, 0]} h={0.36} r={0.13} c={horn} rz={a - Math.PI / 2} />
          })}
        </group>
        <Egg s={[1.05, 0.72, 0.7]} p={[0.9, -0.1, 0]} c={c} />
        <Egg s={[0.55, 0.42, 0.45]} p={[1.75, -0.25, 0]} c={c} />
        <Point p={[2.3, -0.35, 0]} h={0.55} r={0.26} c="#5A4A3A" rz={-Math.PI / 2 - 0.35} />
        {[1, -1].flatMap((side) => [
          <group key={`h${side}`} position={[1.1, 0.7, side * 0.33]}>
            <Point p={[0, 0, 0]} h={1.6} r={0.14} c={horn} rz={-1} />
            <Point p={[0.6, 0.38, 0]} h={0.4} r={0.06} c="#BFB39B" rz={-1} />
          </group>,
          <Eye key={`e${side}`} p={[1.15, 0.22, side * 0.58]} r={0.13} side={side} />,
          <Point key={`c${side}`} p={[0.75, -0.35, side * 0.7]} h={0.35} r={0.1} c={horn} rx={side * 1.4} />,
        ])}
        <Point p={[1.85, 0.3, 0]} h={0.6} r={0.11} c={horn} rz={-0.6} />
      </group>
    </group>
  )
}

// A pterosaur's wing is skin stretched from its body out to one very long finger.
const WING = new Shape()
WING.moveTo(0.55, 0)
WING.lineTo(0.7, 1.7)
WING.quadraticCurveTo(0.4, 3, -0.15, 3.7)
WING.quadraticCurveTo(-0.3, 2, -0.75, 0.5)
WING.lineTo(-0.7, 0)

function Pterosaur({ wings }: { wings: RefObject<(Group | null)[]> }) {
  const c = '#8A6A9A'
  return (
    <group>
      <Egg s={[0.9, 0.35, 0.38]} c={c} />
      <Egg s={[0.5, 0.25, 0.3]} p={[-0.05, -0.2, 0]} c="#C7B3D1" />
      <Egg s={[0.35, 0.22, 0.22]} p={[0.9, 0.2, 0]} c={c} />
      <group position={[1.1, 0.3, 0]}>
        <Egg s={[0.32, 0.22, 0.2]} c={c} />
        <Point p={[0.85, -0.05, 0]} h={1.4} r={0.13} c="#E0B04F" rz={-Math.PI / 2 - 0.05} />
        <Point p={[-0.55, 0.3, 0]} h={1} r={0.12} c="#C2557A" rz={Math.PI / 2 - 0.5} />
        {[1, -1].map((side) => <mesh key={side} position={[0.1, 0.07, side * 0.17]}><sphereGeometry args={[0.05, 12, 8]} /><meshStandardMaterial color="#1B2238" /></mesh>)}
      </group>
      {[1, -1].map((side) => <Rod key={side} p={[-0.85, -0.15, side * 0.15]} h={0.6} r={0.04} c="#5E4A6A" rz={Math.PI / 2 - 0.3} />)}
      {[1, -1].map((side, i) => (
        <group key={side} ref={(g) => { wings.current[i] = g }} position={[0.1, 0.05, 0]} scale={[1, 1, side]}>
          <mesh rotation-x={Math.PI / 2} castShadow>
            <shapeGeometry args={[WING]} />
            <meshStandardMaterial color="#B79BC6" side={2} roughness={0.6} />
          </mesh>
          <mesh position={[0.62, 0, 0.85]} rotation-x={Math.PI / 2 - 0.08}><cylinderGeometry args={[0.07, 0.07, 1.7, 12]} /><meshStandardMaterial color="#7A5C8A" /></mesh>
          <mesh position={[0.3, 0, 2.7]} rotation={[Math.PI / 2, 0, 0.45]}><cylinderGeometry args={[0.06, 0.03, 2.1, 12]} /><meshStandardMaterial color="#7A5C8A" /></mesh>
        </group>
      ))}
    </group>
  )
}

/** A fern frond: a long leaf with toothed edges, like a comb. */
const FROND = (() => {
  const f = new Shape()
  f.moveTo(0, 0)
  const n = 9, L = 2.4
  for (let i = 1; i <= n; i++) {
    const x = (i / n) * L, w = 0.32 * Math.sin((i / n) * Math.PI * 0.9 + 0.2)
    f.lineTo(x - L / n / 2, w * 0.45)
    f.lineTo(x, w)
  }
  for (let i = n; i >= 1; i--) {
    const x = (i / n) * L, w = 0.32 * Math.sin((i / n) * Math.PI * 0.9 + 0.2)
    f.lineTo(x, -w)
    f.lineTo(x - L / n / 2, -w * 0.45)
  }
  return f
})()

function Cycad({ h }: { h: number }) {
  const rings = Math.round(h / 0.5)
  return (
    <group>
      {Array.from({ length: rings }, (_, i) => (
        <mesh key={i} position={[0, 0.25 + i * 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.3 - i * 0.008, 0.36 - i * 0.008, 0.5, 16]} />
          <meshStandardMaterial color={i % 2 ? '#6A4C30' : '#7E5D3D'} roughness={0.95} />
        </mesh>
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = (i / 7) * Math.PI * 2
        return (
          <group key={i} position={[0, h, 0]} rotation={[0, a, 0.3]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]} castShadow>
              <shapeGeometry args={[FROND]} />
              <meshStandardMaterial color={i % 2 ? '#3F8A46' : '#4C9A50'} side={2} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const rexHead = useRef<Group>(null)
  const rexJaw = useRef<Group>(null)
  const triHead = useRef<Group>(null)
  const flock = useRef<Group>(null)
  const wings = useRef<(Group | null)[]>([])
  const wings2 = useRef<(Group | null)[]>([])
  const rock = useRef<Group>(null)
  const tail = useRef<Group>(null)
  const sparks = useRef<(Mesh | null)[]>([])
  const time = useRef(3)

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    if (rexHead.current) rexHead.current.rotation.z = still ? 0 : Math.sin(t * 0.8) * 0.08
    // Now and then the T-rex opens its mouth a little.
    if (rexJaw.current) rexJaw.current.rotation.z = still ? 0 : -Math.max(0, Math.sin(t * 0.5) - 0.6) * 0.6
    // The Triceratops lowers its head to eat the ferns, then looks up.
    if (triHead.current) triHead.current.rotation.z = still ? 0 : -Math.max(0, Math.sin(t * 0.6)) * 0.35
    // Two pterosaurs glide in a wide loop over the valley, flapping now and then.
    if (flock.current) {
      const a = t * 0.18
      flock.current.position.set(Math.sin(a) * 10, 13 + Math.sin(a * 2) * 0.8, -4 + Math.cos(a) * 3)
      flock.current.rotation.y = Math.cos(a) >= 0 ? 0 : Math.PI
    }
    // The space rock crosses the far sky in 16 seconds, growing in and fading out, then starts again.
    // Its tail points back the way it came; small sparks break off behind it and fade away.
    const k = still ? 0.4 : (t / 16) % 1
    if (rock.current && tail.current) {
      rock.current.position.lerpVectors(ROCK_FROM, ROCK_TO, k)
      rock.current.scale.setScalar(k < 0.1 ? k / 0.1 : k > 0.85 ? (1 - k) / 0.15 : 1)
      tail.current.position.copy(rock.current.position)
      tail.current.scale.copy(rock.current.scale)
      tail.current.quaternion.setFromUnitVectors(UP, BACK)
    }
    sparks.current.forEach((m, i) => {
      if (!m || !rock.current) return
      const age = ((t + i * 0.45) % 2.7) / 2.7
      m.position.copy(rock.current.position).addScaledVector(BACK, 4.5 + age * 10).add(new Vector3(Math.sin(i * 2.1) * 2.4, -age * 5, Math.cos(i * 1.7) * 1.6))
      m.scale.setScalar((1 - age) * rock.current.scale.x)
      ;(m.material as MeshBasicMaterial).opacity = still ? 0 : 0.9 * (1 - age)
    })
    const flap = still ? 0 : Math.sin(t * 4) * 0.35
    ;[...wings.current, ...wings2.current].forEach((w, i) => { if (w) w.rotation.x = (i % 2 ? -1 : 1) * flap })
  })

  const s = (id: string, where: V3, children: ReactNode) => (
    <Spot id={id} live={live.has(id)} at={where} spots={spots}>{children}</Spot>
  )

  return (
    <>
      <color attach="background" args={['#F6E2B8']} />
      <hemisphereLight args={['#FFFFFF', '#9BB07F', 1.6]} />
      <directionalLight position={[-14, 26, 18]} intensity={2.2} castShadow shadow-mapSize={[4096, 4096]}
        shadow-camera-left={-34} shadow-camera-right={34} shadow-camera-top={24} shadow-camera-bottom={-24} />

      {/* the valley floor, and the ground cut open in front: layers of rock laid down over time */}
      <B s={[80, 0.4, 28]} p={[0, -0.4, -8]} c="#8CBF6A" />
      {([[-3.4, '#B08A60'], [-6.8, '#A77B52'], [-10.2, '#8C6542']] as const).map(([y, c]) => <B key={c} s={[80, 3.4, 28]} p={[0, y - 0.4, -8]} c={c} />)}
      {/* far hills and a quiet volcano */}
      <mesh position={[-22, 0, -22]} scale={[10, 8, 6]}><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#7BA35E" /></mesh>
      <mesh position={[22, 0, -24]} scale={[12, 6, 6]}><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#7BA35E" /></mesh>
      <mesh position={[0, 6, -26]}><coneGeometry args={[9, 12, 48, 1, true]} /><meshStandardMaterial color="#8A6A55" /></mesh>
      <mesh position={[0, 11.6, -26]}><cylinderGeometry args={[1.2, 1.6, 0.8, 32, 1, true]} /><meshStandardMaterial color="#5A4335" side={2} /></mesh>
      {[0, 1, 2].map((i) => <mesh key={i} position={[0.4 * i, 12.8 + i * 1.1, -26 - i * 0.3]}><sphereGeometry args={[0.9 + i * 0.4, 20, 14]} /><meshStandardMaterial color="#E8E2D8" transparent opacity={0.75 - i * 0.15} /></mesh>)}
      {[-2.5, -1, 1.2, 2.8].map((x, i) => <mesh key={x} position={[x * 1.4, 4 + i % 2, -21.5 - Math.abs(x) * 0.6]} rotation-z={x * 0.12}><boxGeometry args={[0.5, 7, 0.2]} /><meshStandardMaterial color="#7A5C49" /></mesh>)}
      {/* cycad trees, with ringed trunks and toothed fronds, and low ferns on the ground */}
      {[[-18, -6], [-15, 2], [11, -8], [18, 1], [-4, -10], [24, -4], [-26, -2]].map(([x, z], i) => (
        <group key={`${x}${z}`} position={[x, 0, z]} rotation-y={i}><Cycad h={2.5 + (i % 3)} /></group>
      ))}
      {[[-12, 4], [-3, 3], [4, 4.5], [10, 4], [-20, 3], [21, 4.5], [-7, -6], [14, -4]].map(([x, z], i) => (
        <group key={`f${x}${z}`} position={[x, 0, z]} rotation-y={i * 1.3} scale={0.55}>
          {[0, 1, 2, 3, 4].map((j) => (
            <mesh key={j} rotation={[-Math.PI / 2, 0, (j / 5) * Math.PI * 2]} position={[0, 0.15, 0]}>
              <shapeGeometry args={[FROND]} /><meshStandardMaterial color="#5DA855" side={2} />
            </mesh>
          ))}
        </group>
      ))}
      {/* pebbles, and reeds round the pond */}
      {[[-6, 3.5], [1, 4.8], [9, 3.2], [-14, -3], [16, 5], [-2, -4]].map(([x, z], i) => (
        <mesh key={`p${x}`} position={[x, 0.1, z]} scale={[0.5 + (i % 3) * 0.2, 0.3, 0.4]} rotation-y={i}><dodecahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#9C9184" flatShading /></mesh>
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const a = (i / 9) * Math.PI * 2
        return <Rod key={`r${i}`} p={[3 + Math.cos(a) * 4.1, 0.5 + (i % 3) * 0.15, -2 + Math.sin(a) * 2.3]} h={1 + (i % 3) * 0.3} r={0.04} r2={0.06} c="#6B8F3A" rz={Math.cos(a) * 0.15} />
      })}
      <mesh position={[3, 0.05, -2]} rotation-x={-Math.PI / 2} scale={[1.8, 1, 1]}><circleGeometry args={[2.2, 64]} /><meshStandardMaterial color="#5FB4FF" /></mesh>

      {s('t-rex', [-9, 0, -1], <TRex head={rexHead} jaw={rexJaw} />)}
      {s('triceratops', [7, 0, -2], <Triceratops head={triHead} />)}

      {/* a small feathered dinosaur next to a bird on a log: birds are dinosaurs */}
      {s('birds-are-dinosaurs', [15, 0, 2], <>
        {/* the log, with bark rings at its ends and a stub of a branch */}
        <mesh position={[0, 0.5, 0]} rotation-z={Math.PI / 2} castShadow><cylinderGeometry args={[0.5, 0.5, 4, 48]} /><meshStandardMaterial color="#8A6A4A" roughness={0.95} /></mesh>
        {[2, -2].map((x) => <mesh key={x} position={[x * 1.001, 0.5, 0]} rotation-y={Math.PI / 2}><ringGeometry args={[0.15, 0.42, 32]} /><meshStandardMaterial color="#C9A57A" side={2} /></mesh>)}
        <Rod p={[0.6, 1.1, -0.2]} h={0.8} r={0.08} r2={0.14} c="#7A5C3E" rz={-0.5} />
        {/* the feathered dinosaur: feathers on its arms and a fan of tail feathers */}
        <group position={[-0.8, 1, 0]}>
          <Egg s={[0.7, 0.45, 0.4]} p={[0, 0.9, 0]} c="#3E7CB1" />
          <Egg s={[0.5, 0.25, 0.3]} p={[0.05, 0.7, 0]} c="#A9CBE8" />
          <Egg s={[0.22, 0.3, 0.2]} p={[0.55, 1.2, 0]} r={[0, 0, -0.5]} c="#3E7CB1" />
          <group position={[0.8, 1.45, 0]}>
            <Egg s={[0.32, 0.24, 0.24]} c="#3E7CB1" />
            <Egg s={[0.28, 0.1, 0.15]} p={[0.3, -0.08, 0]} c="#2E5F8A" />
            {[1, -1].map((side) => <Eye key={side} p={[0.08, 0.08, side * 0.19]} r={0.07} side={side} />)}
            {[0, 1, 2].map((i) => <Point key={i} p={[-0.15 - i * 0.05, 0.22 - i * 0.02, 0]} h={0.25} r={0.05} c="#E6261F" rz={0.6 + i * 0.3} />)}
          </group>
          {[1, -1].map((side) => (
            <group key={side} position={[0.25, 0.95, side * 0.38]} rotation={[side * -0.3, 0, -0.6]}>
              {[0, 1, 2, 3].map((i) => <Point key={i} p={[-0.1 - i * 0.12, -0.2, 0]} h={0.55 - i * 0.05} r={0.09} c={i % 2 ? '#2E5F8A' : '#3E7CB1'} rz={Math.PI - 0.2 - i * 0.12} />)}
            </group>
          ))}
          {[0, 1, 2, 3, 4].map((i) => <Point key={i} p={[-0.95, 1.05, (i - 2) * 0.1]} h={1.1} r={0.12} c={i % 2 ? '#C81F1A' : '#E6261F'} rz={Math.PI / 2 + 0.2} rx={(i - 2) * 0.25} />)}
          {[-0.15, 0.15].map((z) => <Rod key={z} p={[0.1, 0.3, z]} h={0.55} r={0.06} c="#4A3A2A" />)}
          {[-0.15, 0.15].map((z) => <Foot key={z} p={[0.1, 0.02, z]} k={0.2} c="#4A3A2A" />)}
        </group>
        {/* the bird: a wing, tail feathers, a beak and bright eyes */}
        <group position={[1.1, 1, 0]}>
          <Egg s={[0.4, 0.3, 0.28]} p={[0, 0.45, 0]} c="#C98A2E" />
          <Egg s={[0.28, 0.2, 0.22]} p={[0.08, 0.36, 0]} c="#F1D9A8" />
          {[1, -1].map((side) => <Egg key={side} s={[0.32, 0.16, 0.06]} p={[-0.05, 0.5, side * 0.26]} r={[0, 0, 0.25]} c="#8E5E1E" />)}
          <group position={[0.38, 0.68, 0]}>
            <Egg s={[0.2, 0.18, 0.18]} c="#C98A2E" />
            {[1, -1].map((side) => <Eye key={side} p={[0.07, 0.05, side * 0.13]} r={0.05} side={side} />)}
            <Point p={[0.24, -0.02, 0]} h={0.18} r={0.05} c="#FFB400" rz={-Math.PI / 2} />
          </group>
          {[-1, 0, 1].map((i) => <mesh key={i} position={[-0.5, 0.55, i * 0.06]} rotation={[i * 0.25, 0, 0.35]}><boxGeometry args={[0.45, 0.03, 0.1]} /><meshStandardMaterial color="#8E5E1E" /></mesh>)}
          {[-0.08, 0.08].map((z) => <Rod key={z} p={[0, 0.1, z]} h={0.2} r={0.025} c="#4A3A2A" />)}
        </group>
      </>)}

      {/* a dinosaur skeleton turned to stone, in the cut-open rock */}
      {s('fossils', [-1, -6, 6.1], <>
        {/* the skull, with an eye hole and teeth */}
        <group position={[3.2, 0.3, 0]}>
          <mesh scale={[1.3, 0.6, 0.15]}><sphereGeometry args={[1, 32, 16]} /><meshStandardMaterial color="#F2EAD8" roughness={0.9} /></mesh>
          <mesh position={[-0.3, 0.12, 0.13]}><circleGeometry args={[0.2, 24]} /><meshStandardMaterial color="#6B4A30" /></mesh>
          <mesh position={[0.5, 0.05, 0.13]} scale={[1.6, 0.8, 1]}><circleGeometry args={[0.15, 24]} /><meshStandardMaterial color="#6B4A30" /></mesh>
          {[0.1, 0.4, 0.7, 1].map((x) => <Point key={x} p={[x, -0.55, 0.05]} h={0.22} r={0.05} c="#FFFDF5" rz={Math.PI} />)}
          <mesh position={[0.4, -0.75, 0]} scale={[1, 0.2, 0.12]} rotation-z={-0.1}><sphereGeometry args={[1, 24, 12]} /><meshStandardMaterial color="#E6DCC6" /></mesh>
        </group>
        {/* the backbone, getting smaller down the tail */}
        {Array.from({ length: 16 }, (_, i) => {
          const k = i < 7 ? 1 : 1 - (i - 6) / 12
          return <mesh key={i} position={[2 - i * 0.5, Math.sin(i * 0.35) * 0.35 + (i > 8 ? -(i - 8) * 0.12 : 0), 0]} scale={[0.22 * k, 0.2 * k, 0.12]}><sphereGeometry args={[1, 16, 10]} /><meshStandardMaterial color="#F2EAD8" roughness={0.9} /></mesh>
        })}
        {/* curved ribs */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh key={i} position={[1.4 - i * 0.42, -0.1 + Math.sin(i * 0.35) * 0.3, 0]} rotation-z={Math.PI + 0.3}>
            <torusGeometry args={[0.75 - Math.abs(i - 2.5) * 0.08, 0.05, 8, 24, Math.PI * 0.75]} /><meshStandardMaterial color="#EDE3CC" />
          </mesh>
        ))}
        {/* legs: thigh, shin and toe bones, with round joints */}
        {[[-1.4, 0], [1, 0.3]].map(([x, d]) => (
          <group key={x} position={[x, -0.6, 0]}>
            <Rod p={[0.1, -0.5, 0]} h={1.1} r={0.1} c="#F2EAD8" rz={0.25 + d} />
            <mesh position={[0.25, -1.05, 0]}><sphereGeometry args={[0.13, 16, 10]} /><meshStandardMaterial color="#F2EAD8" /></mesh>
            <Rod p={[0.1, -1.6, 0]} h={1.1} r={0.08} c="#F2EAD8" rz={-0.3} />
            {[-0.2, 0, 0.2].map((a) => <Rod key={a} p={[0.15 + a, -2.2, 0]} h={0.4} r={0.04} c="#F2EAD8" rz={-1.2 + a} />)}
          </group>
        ))}
      </>)}

      {s('pterosaurs', [0, 0, 0], (
        <group ref={flock}>
          <Pterosaur wings={wings} />
          <group position={[-2.6, -0.8, 2]} scale={0.75}><Pterosaur wings={wings2} /></group>
        </group>
      ))}

      {/* far away in the sky, a big space rock: the dinosaurs died out after one hit the Earth. Here it
          only glides slowly towards the far horizon, behind the hills, and never reaches the valley. */}
      {/* the rock alone is the topic, so its bubble sits on the rock, not above the long tail */}
      {s('dinosaur-extinction', [0, 0, 0], (
        <group ref={rock}>
          <mesh><dodecahedronGeometry args={[4.4, 0]} /><meshStandardMaterial color="#6B5B4E" emissive="#FF7A1A" emissiveIntensity={0.35} /></mesh>
        </group>
      ))}
      <group ref={tail}>
        <mesh position={[0, 10, 0]}><coneGeometry args={[4, 20, 40, 1, true]} /><meshBasicMaterial color="#FF9F1C" transparent opacity={0.4} side={2} blending={AdditiveBlending} depthWrite={false} /></mesh>
        <mesh position={[0, 6, 0]}><coneGeometry args={[2.4, 12, 32, 1, true]} /><meshBasicMaterial color="#FFE27A" transparent opacity={0.55} side={2} blending={AdditiveBlending} depthWrite={false} /></mesh>
      </group>
      {SPARKS.map((i) => (
        <mesh key={i} ref={(m) => { sparks.current[i] = m }}>
          <sphereGeometry args={[0.9, 24, 20]} />
          <meshBasicMaterial color="#FF7A1A" transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}

      <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} follow={FOLLOW} />
    </>
  )
}

/** Keeps the whole valley in view; a tall phone shows the middle, and two fingers slide. */
function Fit() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360) * (size.width / size.height)
    const d = (size.width < size.height ? 14 : 30) / tan
    camera.position.copy(new Vector3(1, 2.5, -2).add(new Vector3(0, 0.42, 0.9).normalize().multiplyScalar(d)))
  }, [camera, size.width, size.height])
  return null
}

/** ids: the shelf's topics that exist. */
export default function Dino3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const { held, props } = useHold()
  const live = new Set(ids.filter((id) => id in names))
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className="street3d world-dinosaurs" role="group" aria-label="3D 恐龍山谷：點恐龍打開主題 A 3D dinosaur valley: tap a thing to open its topic" {...props}>
      <Canvas shadows="soft" camera={{ position: [0, 20, 40], fov: 42 }} dpr={[1, 2]}>
        <Fit />
        <World live={live} pins={pins} still={still} held={held} />
        <OrbitControls target={[1, 2.5, -2]} enableDamping minDistance={12} maxDistance={80} screenSpacePanning={false}
          onChange={(e) => {
            // Sliding stays in the valley: only left and right.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-16, Math.min(18, t.x)), 2.5, -2)
          }}
          minPolarAngle={0.6} maxPolarAngle={1.5} minAzimuthAngle={-0.9} maxAzimuthAngle={0.9} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <p className="scene-hint">一指轉，兩指滑或縮放，點恐龍或泡泡；手放上去，會動的東西會停 One finger turns, two slide or zoom. Touch it and moving things stop</p>
    </div>
  )
}

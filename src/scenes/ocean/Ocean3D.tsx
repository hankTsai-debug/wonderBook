import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useMemo, useRef } from 'react'
import { AdditiveBlending, BufferAttribute, Color, ExtrudeGeometry, type Group, type Mesh, PlaneGeometry, Shape, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { BubbleLinks, Bubbles, Egg, Eye, FROND, type Pins, Point, Rod, Spot, useHold, type V3, Glints } from '../world3d.tsx'
import WorldHint from '../WorldHint.tsx'

// 海洋 shelf page: the sea cut open like a fish tank, from a sunny reef by an island down to the dark
// deep. Each animal is a topic: the coral reef, a sea turtle, a shark, an octopus on the seabed and a
// blue whale in the deep. The animals swim slowly; while a finger or the mouse is on the picture they
// stop, so a small child can tap a bubble. The water gets darker the deeper it goes.

const names = NAMES.ocean
const FOLLOW = new Set(['sea-turtle', 'shark', 'blue-whale'])
const LIFT: Record<string, number> = { 'coral-reef': 0.6, 'sea-turtle': 0.5, shark: 0.5, octopus: 0.4, 'blue-whale': 0.6 }
const DEEP = -26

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
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]}><planeGeometry args={[68, 14]} /><meshStandardMaterial color="#8FD0FF" transparent opacity={0.45} side={2} /></mesh>
      <Seabed />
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

      <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} follow={FOLLOW} />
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

import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useMemo, useRef } from 'react'
import { AdditiveBlending, BoxGeometry, BufferAttribute, Color, type Group, type Mesh, type MeshBasicMaterial, type MeshStandardMaterial, PlaneGeometry, Vector3 } from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { NAMES } from '../worldNames.ts'
import { B, BubbleLinks, Bubbles, Egg, type Pins, Point, Rod, Spot, useHold, type V3 } from '../world3d.tsx'

// 天氣 shelf page: a small town by the sea under a big sky. Day is on the left and night on the right.
// Each thing in the sky is a topic: the sea, a rain cloud and the river show where rain comes from;
// fluffy clouds drift; a thunder cloud flashes now and then; a rainbow stands over the town; a typhoon
// turns out at sea; a tornado reaches down from the thunder cloud to the far plain; a tree on the hill changes with the four seasons; an aurora waves in the night sky.
// Down on the ground, a wind turbine and a windsock stand in the wind; fog rolls over the harbour and the lighthouse; hail bounces
// off a car under a small storm cloud; big six-armed snowflakes fall slowly round a snowy peak on the night side.
// While a finger or the mouse is on the picture, everything stops, so a small child can tap a bubble.

const names = NAMES.weather
const LIFT: Record<string, number> = { 'water-cycle': 0.6, lightning: 0.6, rainbow: 0.4, clouds: 0.6, typhoon: 0.8, seasons: 0.5, aurora: 0.4, tornado: 0.4 }
const ANCHOR: Record<string, V3> = {
  'water-cycle': [0, 3.6, 0], lightning: [0, 3.4, 0], aurora: [0, 9, 0], typhoon: [0, 2.6, 0], tornado: [0, 3.2, 0],
  wind: [0, 8.6, 0], fog: [0, 3.2, 0], hail: [0, 8, 0], snowflake: [0, 8.6, 1.5],
}

const DAY = '#8ED2F6', DUSK = '#F7C6A3', NIGHT = '#141D4A'

/** The sky behind everything: day blue on the left, a sunset in the middle, night on the right. */
function Sky() {
  const geo = useMemo(() => {
    const g = new PlaneGeometry(150, 70, 30, 1)
    const day = new Color(DAY), dusk = new Color(DUSK), night = new Color(NIGHT), c = new Color()
    const pos = g.getAttribute('position')
    const col: number[] = []
    for (let i = 0; i < pos.count; i++) {
      const k = (pos.getX(i) + 75) / 150
      if (k < 0.47) c.copy(day)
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

/** A puffy cloud made of balls. */
function Cloud({ c = '#FFFFFF', k = 1 }: { c?: string; k?: number }) {
  return (
    <group scale={k}>
      {([[0, 0, 0, 1.6], [1.6, -0.3, 0.2, 1.2], [-1.6, -0.35, 0, 1.15], [0.7, 0.8, -0.2, 1.1], [-0.8, 0.6, 0.3, 1], [2.8, -0.6, 0, 0.8], [-2.8, -0.6, 0.1, 0.75]] as const).map(([x, y, z, r]) => (
        <mesh key={`${x}${y}`} position={[x, y, z]} castShadow><sphereGeometry args={[r, 32, 24]} /><meshStandardMaterial color={c} roughness={1} /></mesh>
      ))}
      <mesh position={[0, -0.8, 0]} scale={[3.6, 0.5, 1.4]}><sphereGeometry args={[1, 32, 16]} /><meshStandardMaterial color={c} roughness={1} /></mesh>
    </group>
  )
}

/** A house with a pitched roof, a door, windows and a chimney. Lit windows glow at night. */
function House({ wall, roof, night = false, k = 1 }: { wall: string; roof: string; night?: boolean; k?: number }) {
  const win = night ? '#FFD966' : '#BFE6FF'
  return (
    <group scale={k}>
      <B s={[2.4, 1.8, 2]} c={wall} />
      <mesh position={[0, 2.35, 0]} rotation-y={Math.PI / 4} castShadow><coneGeometry args={[1.95, 1.1, 4]} /><meshStandardMaterial color={roof} roughness={0.8} /></mesh>
      <B s={[0.32, 0.8, 0.32]} p={[0.7, 2.1, -0.3]} c="#8C5A44" />
      <B s={[0.55, 1, 0.06]} p={[-0.5, 0, 1.01]} c="#7A4B2A" />
      {[0.45, -0.05].map((x) => <B key={x} s={[0.5, 0.5, 0.06]} p={[x + 0.3, 0.8, 1.01]} c={win} glow={night ? '#FFB830' : undefined} />)}
      <B s={[0.06, 0.5, 0.5]} p={[1.21, 0.8, 0]} c={win} glow={night ? '#FFB830' : undefined} />
    </group>
  )
}

/** A round tree: a trunk and a few leafy balls. */
function Tree({ c = '#4FA34A', k = 1 }: { c?: string; k?: number }) {
  return (
    <group scale={k}>
      <Rod p={[0, 0.7, 0]} h={1.4} r={0.14} r2={0.2} c="#7A5636" />
      {([[0, 1.9, 0, 0.8], [0.45, 1.6, 0.2, 0.55], [-0.4, 1.55, -0.1, 0.55]] as const).map(([x, y, z, r]) => (
        <mesh key={x} position={[x, y, z]} castShadow><sphereGeometry args={[r, 24, 18]} /><meshStandardMaterial color={c} roughness={0.9} /></mesh>
      ))}
    </group>
  )
}

/** A zig-zag lightning bolt from the bottom of the thunder cloud to the hill. */
const BOLT: [number, number][] = [[0, 0], [-0.8, -1.6], [0.3, -1.9], [-0.6, -3.8], [0.5, -4.1], [-0.3, -6.4]]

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

/** Hailstones falling from the small storm cloud: x and z, start delay. The car is between x -1.1 and 1.1. */
const HAIL: [number, number, number][] = [[-2, 0.3, 0], [-1.4, -0.2, 0.31], [-0.7, 0.2, 0.62], [-0.1, -0.1, 0.17], [0.5, 0.25, 0.48], [0.9, -0.3, 0.79], [1.6, 0.1, 0.27], [2.1, -0.2, 0.58], [-0.3, 0.4, 0.9], [0.2, -0.4, 0.4]]

/** The four seasons for the tree on the hill: blossom, summer leaves, autumn leaves, snow. */
const SEASONS = ['#F7A8C8', '#3F9A3E', '#E8892B', '#F4F8FF']

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const drops = useRef<(Mesh | null)[]>([])
  const steam = useRef<(Mesh | null)[]>([])
  const drift = useRef<Group>(null)
  const bolt = useRef<Group>(null)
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
  const banks = useRef<(Mesh | null)[]>([])
  const hail = useRef<(Mesh | null)[]>([])
  const flakes = useRef<(Mesh | null)[]>([])
  const time = useRef(2)
  const tint = useMemo(() => new Color(), [])
  const curtain = useCurtain()
  const flake = useFlake()

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    // Rain falls from the rain cloud onto the mountain; water rises from the sea as invisible vapour.
    drops.current.forEach((m, i) => {
      if (!m) return
      const k = (t * 0.9 + i * 0.137) % 1
      m.position.set(-1.6 + (i % 6) * 0.65, -0.8 - k * 6.5, -0.4 + (i % 3) * 0.4)
      m.visible = !still || i % 2 === 0
    })
    steam.current.forEach((m, i) => {
      if (!m) return
      const k = (t * 0.22 + i / steam.current.length) % 1
      m.position.set(-27 + (i % 3) * 2.2 + k * 4, 0.6 + k * 9, 1 - (i % 2) * 2)
      m.scale.setScalar(0.25 + k * 0.35)
      ;(m.material as MeshBasicMaterial).opacity = still ? 0.3 : 0.5 * Math.sin(k * Math.PI)
    })
    // Fluffy clouds drift a little to and fro.
    if (drift.current) drift.current.position.x = still ? 0 : Math.sin(t * 0.15) * 1.5
    // The thunder cloud flashes about every five seconds, for a short moment.
    if (bolt.current) bolt.current.visible = !still && (t % 5) > 4.55 && (t % 5) < 4.8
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
    // The tree on the hill goes through the four seasons, about four seconds each.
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
    banks.current.forEach((m, i) => {
      if (!m) return
      m.position.x = -6 + ((t * 0.35 + i * 2.6) % 13)
      ;(m.material as MeshBasicMaterial).opacity = still ? 0.6 : 0.65 * Math.sin((((t * 0.35 + i * 2.6) % 13) / 13) * Math.PI)
    })
    // Hail falls from the small storm cloud and bounces off the car roof or the ground.
    hail.current.forEach((m, i) => {
      if (!m) return
      const [x, z, d] = HAIL[i]
      const floor = Math.abs(x) < 1.1 && Math.abs(z) < 0.6 ? 1.32 : 0.12
      const k = (t * 0.8 + d) % 1
      const y = k < 0.7 ? 4.3 - (k / 0.7) ** 2 * (4.3 - floor) : floor + Math.sin(((k - 0.7) / 0.3) * Math.PI) * 0.45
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
      <group position={[30, 22, -30]}>
        <mesh><sphereGeometry args={[1.6, 40, 28]} /><meshBasicMaterial color="#FFF4C2" /></mesh>
        <mesh position={[0.7, 0.4, 0.6]}><sphereGeometry args={[1.45, 40, 28]} /><meshBasicMaterial color={NIGHT} /></mesh>
      </group>
      {Array.from({ length: 40 }, (_, i) => (
        <mesh key={i} position={[21 + ((i * 37) % 26), 8 + ((i * 53) % 26), -38]}><sphereGeometry args={[0.1 + (i % 3) * 0.05, 8, 6]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
      ))}

      {/* the land: the sea on the left, green hills with the town, a snowy mountain on the night side */}
      <mesh rotation-x={-Math.PI / 2} position={[-22, 0.02, -6]}><planeGeometry args={[24, 30]} /><meshStandardMaterial color="#3F8FD0" roughness={0.3} /></mesh>
      <B s={[46, 0.6, 30]} p={[13, -0.6, -6]} c="#7CC35A" />
      <B s={[18, 0.6, 30]} p={[27, -0.55, -6]} c="#2F5A4A" />
      <B s={[24, 3, 30]} p={[-22, -3, -6]} c="#2B6FA8" />
      <B s={[46, 3, 30]} p={[13, -3.6, -6]} c="#9C7A52" />
      {/* a sandy beach and a lighthouse */}
      <mesh rotation-x={-Math.PI / 2} position={[-10, 0.04, -6]} scale={[1, 1, 1]}><planeGeometry args={[3, 30]} /><meshStandardMaterial color="#EAD8A2" /></mesh>
      <group position={[-11, 0, 6]}>
        {[0, 1, 2, 3].map((i) => <Rod key={i} p={[0, 0.5 + i, 0]} h={1} r={0.5 - i * 0.06} r2={0.56 - i * 0.06} c={i % 2 ? '#E6261F' : '#FFFFFF'} />)}
        <Rod p={[0, 4.3, 0]} h={0.6} r={0.4} c="#FFE98A" />
        <Point p={[0, 4.9, 0]} h={0.6} r={0.5} c="#B8322A" />
      </group>
      {/* two small boats on the sea */}
      {[[-17, 5], [-24, 2]].map(([x, z], i) => (
        <group key={x} ref={(g) => { boats.current[i] = g }} position={[x, 0.2, z]}>
          <Egg s={[1.2, 0.35, 0.45]} c={i ? '#F4F4F4' : '#E6261F'} />
          <Rod p={[0, 1.1, 0]} h={1.8} r={0.04} c="#6B4A2A" />
          <mesh position={[0.4, 1.1, 0]}><coneGeometry args={[0.6, 1.5, 3]} /><meshStandardMaterial color="#FFF8E7" side={2} /></mesh>
        </group>
      ))}

      {/* hills behind the town */}
      {([[-3, -16, 9, 5, '#6FB04E'], [9, -18, 11, 7, '#62A346'], [-8, -20, 8, 4, '#73B556']] as const).map(([x, z, w, h, c]) => (
        <mesh key={x} position={[x, 0, z]} scale={[w, h, 5]}><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={c} /></mesh>
      ))}

      {/* the river runs from the mountain, past the town, into the sea; small ripples float down it */}
      <mesh rotation-x={-Math.PI / 2} position={[2, 0.03, 4.5]}><planeGeometry args={[26, 1.6]} /><meshStandardMaterial color="#58A8E8" /></mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} ref={(m) => { river.current[i] = m }} position={[0, 0.06, 4.5]} rotation-x={-Math.PI / 2}><planeGeometry args={[0.9, 0.12]} /><meshBasicMaterial color="#DDF1FF" /></mesh>
      ))}
      {/* a little bridge over the river */}
      <group position={[-2, 0, 4.5]}>
        <B s={[1.6, 0.2, 2.6]} p={[0, 0.35, 0]} c="#A0704A" />
        {[-1.2, 1.2].map((z) => <B key={z} s={[1.6, 0.5, 0.1]} p={[0, 0.55, z]} c="#7A4B2A" />)}
      </group>

      {/* the town on the day side */}
      {([[-6, -2, '#FFF1D6', '#D9503F', 1], [-2.5, -4, '#FFE0B2', '#3F6FD9', 1.1], [1.5, -1.5, '#E8F4FF', '#E07A2B', 0.95], [-4, 1.5, '#F8D7E3', '#8E5BB5', 0.85], [5, -4.5, '#FFF8E7', '#2E8B6E', 1]] as const).map(([x, z, w, r, k]) => (
        <group key={x} position={[x, 0, z]} rotation-y={x * 0.05}><House wall={w} roof={r} k={k} /></group>
      ))}
      {/* the town on the night side, with its windows lit */}
      {([[16, -3, '#C9C3D8', '#5A4F8A', 1], [19.5, -0.5, '#D8D0C0', '#7A3F3F', 0.9], [12.5, 0.5, '#BFC9D8', '#3F5873', 0.9]] as const).map(([x, z, w, r, k]) => (
        <group key={x} position={[x, 0, z]}><House wall={w} roof={r} k={k} night /></group>
      ))}
      {[[-8, -6], [3, -6.5], [-0.5, 1.8], [7.5, -1], [3.5, 2]].map(([x, z], i) => (
        <group key={`t${x}`} position={[x, 0, z]}><Tree k={0.8 + (i % 3) * 0.15} /></group>
      ))}
      {[[14.5, -5], [22, -4], [10.5, -2.5]].map(([x, z]) => (
        <group key={`n${x}`} position={[x, 0, z]}><Tree c="#2E5E3A" k={0.9} /></group>
      ))}
      {/* street lamps on the night side */}
      {[11, 18].map((x) => (
        <group key={x} position={[x, 0, 2.5]}>
          <Rod p={[0, 1.2, 0]} h={2.4} r={0.06} c="#3A3F4A" />
          <mesh position={[0, 2.5, 0]}><sphereGeometry args={[0.22, 16, 12]} /><meshStandardMaterial color="#FFE7A0" emissive="#FFC24A" emissiveIntensity={1.2} /></mesh>
        </group>
      ))}

      {/* the snowy mountain where the rain falls and the river starts */}
      <group position={[2, 0, -12]}>
        <mesh position={[0, 6, 0]} castShadow><coneGeometry args={[7, 12, 48]} /><meshStandardMaterial color="#5E8A55" roughness={0.95} /></mesh>
        <mesh position={[0, 10, 0]}><coneGeometry args={[2.35, 4.05, 48]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
      </group>

      {/* where rain comes from: the sea's water rises, makes a rain cloud, rain falls on the mountain and flows back down the river */}
      {s('water-cycle', [2, 15, -10], <>
        <Cloud c="#C9D3DE" k={1.15} />
        {Array.from({ length: 18 }, (_, i) => (
          <mesh key={i} ref={(m) => { drops.current[i] = m }} scale={[0.5, 1, 0.5]}><sphereGeometry args={[0.13, 12, 10]} /><meshStandardMaterial color="#5AA9E6" /></mesh>
        ))}
      </>)}
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={`v${i}`} ref={(m) => { steam.current[i] = m }}><sphereGeometry args={[1, 20, 14]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.4} depthWrite={false} /></mesh>
      ))}

      {/* fluffy white clouds of different kinds: a heap of cumulus, and thin wisps of cirrus high up */}
      {s('clouds', [-14, 17, -14], (
        <group ref={drift}>
          <Cloud k={1.2} />
          <group position={[6, 3.5, -3]}><Cloud k={0.7} /></group>
          {[0, 1, 2, 3].map((i) => <mesh key={i} position={[-5 + i * 2.2 + (i % 2) * 0.8, 6 + (i % 2) * 0.7, -4]} rotation-z={0.12} scale={[1.8, 0.22, 0.9]}><sphereGeometry args={[1, 24, 12]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.7} /></mesh>)}
        </group>
      ))}

      {/* a thunder cloud over the far hill; now and then a lightning bolt flashes */}
      {s('lightning', [10, 15.5, -16], <>
        <Cloud c="#5E6878" k={1.25} />
        <group ref={bolt} visible={false} position={[0, -1.2, 0.8]}>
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

      {/* a tornado: a spinning column of air from the thunder cloud down to the far plain */}
      {s('tornado', [14.2, 0, -11], (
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

      {/* a rainbow over the town, after the rain: red outside, violet inside */}
      {s('rainbow', [-4, 0, -9], <>
        {['#E6261F', '#FF8A1F', '#FFD23F', '#4CB84C', '#2F8FDB', '#3B4FB8', '#8E4FC0'].map((c, i) => (
          <mesh key={c} rotation-z={0}><torusGeometry args={[8.5 - i * 0.42, 0.22, 10, 96, Math.PI]} /><meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.35} transparent opacity={0.85} /></mesh>
        ))}
      </>)}

      {/* a typhoon out at sea: a big spinning wheel of cloud with a calm eye in the middle */}
      {s('typhoon', [-24, 4.5, -8], (
        <group rotation-x={0.35}>
          <group ref={storm}>
            {[0, 1, 2, 3].map((arm) => Array.from({ length: 9 }, (_, j) => {
              const a = arm * (Math.PI / 2) + j * 0.32, r = 1 + j * 0.55
              return <mesh key={`${arm}-${j}`} position={[Math.cos(a) * r, 0, Math.sin(a) * r]} scale={[1, 0.45, 1]}><sphereGeometry args={[0.55 + j * 0.08, 20, 14]} /><meshStandardMaterial color={j < 3 ? '#E8EEF5' : '#FFFFFF'} roughness={1} /></mesh>
            }))}
            <mesh><torusGeometry args={[1, 0.35, 12, 40]} /><meshStandardMaterial color="#D6DEE8" /></mesh>
          </group>
          <mesh rotation-x={-Math.PI / 2} position={[0, -0.25, 0]}><circleGeometry args={[0.75, 32]} /><meshStandardMaterial color="#2B6FA8" /></mesh>
        </group>
      ))}

      {/* a tree on the hill that goes through spring, summer, autumn and winter */}
      {s('seasons', [8, 0, 1], <>
        <mesh position={[0, -0.6, 0]} scale={[3.2, 1.1, 2.6]}><sphereGeometry args={[1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#6FB04E" /></mesh>
        <Rod p={[0, 1.6, 0]} h={2.6} r={0.22} r2={0.34} c="#6B4A2A" />
        {[-0.6, 0.6].map((x) => <Rod key={x} p={[x * 0.8, 2.9, 0]} h={1.3} r={0.08} r2={0.14} c="#6B4A2A" rz={-x} />)}
        {([[0, 3.8, 0, 1.3], [1, 3.3, 0.3, 0.95], [-1, 3.3, -0.2, 0.95], [0.4, 4.4, -0.4, 0.8], [-0.5, 4.2, 0.5, 0.8]] as const).map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} castShadow><sphereGeometry args={[r, 28, 20]} /><meshStandardMaterial ref={(m) => { leaves.current[i] = m }} color={SEASONS[0]} roughness={0.9} /></mesh>
        ))}
        <group ref={snow} visible={false}>
          {Array.from({ length: 14 }, (_, i) => <mesh key={i} position={[Math.sin(i * 2.3) * 2.6, 0.3 + (i % 3) * 0.05, Math.cos(i * 1.7) * 1.8]} scale={[0.6, 0.15, 0.5]}><sphereGeometry args={[1, 16, 8]} /><meshStandardMaterial color="#FFFFFF" /></mesh>)}
        </group>
      </>)}

      {/* the aurora in the night sky: green and pink curtains of light over the snowy north */}
      {s('aurora', [26, 8, -18], <>
        {[0, 1].map((i) => (
          <group key={i} ref={(g) => { curtains.current[i] = g }}>
            <mesh geometry={curtain} position={[i * 1.5, 4 + i * 0.8, -i * 2]} scale={[1 - i * 0.2, 1, 1]}>
              <meshBasicMaterial vertexColors transparent opacity={0.95 - i * 0.25} side={2} blending={AdditiveBlending} depthWrite={false} />
            </mesh>
          </group>
        ))}
      </>)}
      {/* big six-armed snowflakes falling slowly round a snowy peak */}
      {s('snowflake', [22, 0, -20], <>
        <mesh position={[0, 3.5, 0]}><coneGeometry args={[5, 7, 40]} /><meshStandardMaterial color="#3E4E6E" /></mesh>
        <mesh position={[0, 5.6, 0]}><coneGeometry args={[2.05, 2.87, 40]} /><meshStandardMaterial color="#E8EEFF" /></mesh>
        {Array.from({ length: 9 }, (_, i) => (
          <mesh key={i} ref={(m) => { flakes.current[i] = m }} geometry={flake} scale={1.25 + (i % 3) * 0.3}>
            <meshStandardMaterial color="#F4FAFF" emissive="#BFE6FA" emissiveIntensity={0.5} />
          </mesh>
        ))}
      </>)}
      {/* the taller snowy peak under the aurora */}
      {[[29, -22, 6, 9]].map(([x, z, r, h]) => (
        <group key={x} position={[x, 0, z]}>
          <mesh position={[0, h / 2, 0]}><coneGeometry args={[r, h, 40]} /><meshStandardMaterial color="#3E4E6E" /></mesh>
          <mesh position={[0, h * 0.8, 0]}><coneGeometry args={[r * 0.41, h * 0.41, 40]} /><meshStandardMaterial color="#E8EEFF" /></mesh>
        </group>
      ))}

      {/* wind by the shore: a wind turbine and a windsock, with leaves blowing in from the sea */}
      {s('wind', [-6.5, 0, 7], <group scale={1.35}>
        <Rod p={[0, 2.6, 0]} h={5.2} r={0.12} r2={0.2} c="#F4F6F8" />
        <B s={[0.5, 0.4, 0.9]} p={[0, 5.1, -0.1]} c="#E6EAEE" />
        <group ref={blades} position={[0, 5.3, 0.4]}>
          <mesh><sphereGeometry args={[0.22, 16, 12]} /><meshStandardMaterial color="#E6EAEE" /></mesh>
          {[0, 1, 2].map((k) => (
            <group key={k} rotation-z={(k * 2 * Math.PI) / 3}>
              <mesh position={[0, 1.2, 0]} castShadow><boxGeometry args={[0.34, 2.3, 0.08]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
            </group>
          ))}
        </group>
        <group position={[2, 0, 0.6]}>
          <Rod p={[0, 1.2, 0]} h={2.4} r={0.05} c="#6B4A2A" />
          {/* the sock points away from the wind, inland */}
          <group ref={sock} position={[0.05, 2.3, 0]}>
            {[0, 1, 2, 3].map((k) => (
              <mesh key={k} position={[0.2 + k * 0.32, 0, 0]} rotation-z={-Math.PI / 2}>
                <cylinderGeometry args={[0.26 - k * 0.035, 0.26 - (k + 1) * 0.035, 0.32, 20, 1, true]} />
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

      {/* fog rolling over the harbour, round the lighthouse and the boats */}
      {s('fog', [-15, 0, 4], <>
        {Array.from({ length: 6 }, (_, i) => (
          <mesh key={i} ref={(m) => { banks.current[i] = m }} position={[0, 0.7 + (i % 3) * 0.55, -1.6 + (i % 4) * 1.1]} scale={[3.2, 0.8, 1.6]}>
            <sphereGeometry args={[1, 24, 14]} /><meshBasicMaterial color="#F2F6F8" transparent opacity={0.6} depthWrite={false} />
          </mesh>
        ))}
      </>)}

      {/* hail bouncing off a car under a small, dark storm cloud */}
      {s('hail', [3.2, 0, 7.2], <group scale={1.3}>
        <group position={[0, 5, 0]}><Cloud c="#6E7888" k={0.55} /></group>
        <mesh rotation-x={-Math.PI / 2} position={[0, 0.05, 0]}><planeGeometry args={[5.4, 1.6]} /><meshStandardMaterial color="#5A6470" /></mesh>
        <B s={[2.2, 0.55, 1.1]} p={[0, 0.3, 0]} c="#E8503A" />
        <B s={[1.2, 0.45, 1]} p={[-0.1, 0.85, 0]} c="#E8503A" />
        <B s={[1.05, 0.34, 1.02]} p={[-0.1, 0.9, 0]} c="#BFE6FA" />
        {[[-0.7, 0.55], [0.7, 0.55], [-0.7, -0.55], [0.7, -0.55]].map(([x, z]) => (
          <mesh key={`${x}${z}`} position={[x, 0.3, z]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.24, 0.24, 0.14, 20]} /><meshStandardMaterial color="#222222" /></mesh>
        ))}
        {HAIL.map(([x, z], i) => (
          <mesh key={i} ref={(m) => { hail.current[i] = m }} position={[x, 2, z]}><sphereGeometry args={[0.11 + (i % 3) * 0.03, 12, 10]} /><meshStandardMaterial color="#F4FAFF" roughness={0.4} /></mesh>
        ))}
        {/* hailstones already lying on the ground */}
        {Array.from({ length: 10 }, (_, i) => (
          <mesh key={`g${i}`} position={[Math.sin(i * 2.7) * 2.4, 0.1, Math.cos(i * 1.9) * 0.9]}><sphereGeometry args={[0.09, 10, 8]} /><meshStandardMaterial color="#F4FAFF" /></mesh>
        ))}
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
      <Canvas shadows="soft" camera={{ position: [0, 18, 60], fov: 42 }} dpr={[1, 2]}>
        <Fit />
        <World live={live} pins={pins} still={still} held={held} />
        <OrbitControls target={[0, 8, -4]} enableDamping minDistance={14} maxDistance={100} screenSpacePanning={false}
          onChange={(e) => {
            // Sliding stays over the town: only left and right.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-22, Math.min(24, t.x)), 8, -4)
          }}
          minPolarAngle={0.9} maxPolarAngle={1.62} minAzimuthAngle={-0.7} maxAzimuthAngle={0.7} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <p className="scene-hint">一指轉，兩指滑或縮放，點天上的東西或泡泡；手放上去，會動的東西會停 One finger turns, two slide or zoom. Touch it and moving things stop</p>
    </div>
  )
}

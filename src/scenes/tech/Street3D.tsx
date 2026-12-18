import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useRef } from 'react'
import { Box3, type Group, type Mesh, type MeshStandardMaterial, Vector3 } from 'three'

// 生活科技 shelf page: a toy street in 3D. Each thing on the street is a topic. A child taps the
// thing or its bubble to open the topic. The tile list stays under the street, for keyboards,
// screen readers and devices with no 3D. Loaded only on this shelf page, so other pages stay small.

type Pins = RefObject<Record<string, HTMLAnchorElement | null>>
type V3 = [number, number, number]

// How far above the top of its thing each bubble starts. The layout pass below moves bubbles
// up when two would overlap.
// Short names for the bubbles. The tile list below the street shows the full titles.
const NAMES: Record<string, [string, string]> = {
  fridge: ['冰箱', 'Fridge'], microwave: ['微波爐', 'Microwave'], 'tap-water': ['自來水', 'Tap water'], toilet: ['馬桶', 'Toilet'],
  'traffic-light': ['紅綠燈', 'Traffic light'], 'garbage-truck': ['垃圾車', 'Garbage truck'], elevator: ['電梯', 'Elevator'],
  'phone-call': ['手機', 'Phone call'], escalator: ['手扶梯', 'Escalator'], easycard: ['悠遊卡', 'EasyCard'], airplane: ['飛機', 'Airplane'],
  'parking-tower': ['停車塔', 'Parking tower'], 'utility-pipes': ['地下管線', 'Pipes'], 'subway-tunnel': ['捷運隧道', 'Subway'],
  reservoir: ['水庫', 'Reservoir'], pump: ['抽水馬達', 'Pump'], 'p-trap': ['S形水管', 'S-bend'],
  'garbage-compactor': ['垃圾車車斗', 'Truck back'], railway: ['火車', 'Railway'], 'high-speed-rail': ['高鐵', 'High-speed rail'],
}

const LIFT: Record<string, number> = { fridge: 0.5, microwave: 2.2, 'tap-water': 1.2, toilet: 0.5, 'traffic-light': 0.8, 'garbage-truck': 1.4, elevator: -7, 'phone-call': -1.4, escalator: 0.8, easycard: 1.2, airplane: 1, 'parking-tower': 0.6, 'utility-pipes': -3, 'subway-tunnel': 0.4, reservoir: 1.6, pump: -12, 'p-trap': 0.3, 'garbage-compactor': 0.4 }
// Things that run the whole street (tracks) carry their bubble at a fixed point above the spot's position,
// not above the middle of the whole thing.
const ANCHOR: Record<string, V3> = { railway: [0, 3.5, 0], 'high-speed-rail': [0, 6.5, 0] }

/** A box whose position is its bottom centre, so things stand on the ground. */
function B({ s, p = [0, 0, 0], c, glow }: { s: V3; p?: V3; c: string; glow?: string }) {
  return (
    <mesh position={[p[0], p[1] + s[1] / 2, p[2]]} castShadow receiveShadow>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} roughness={0.75} emissive={glow ?? '#000000'} emissiveIntensity={glow ? 0.6 : 0} />
    </mesh>
  )
}

function Cyl({ r, h, p, c }: { r: number; h: number; p: V3; c: string }) {
  return (
    <mesh position={[p[0], p[1] + h / 2, p[2]]} castShadow>
      <cylinderGeometry args={[r, r, h, 20]} />
      <meshStandardMaterial color={c} roughness={0.75} />
    </mesh>
  )
}

/** One topic's thing. Tapping it opens the topic, when the topic exists. */
/** pin: false for a second, decorative part of a topic (the long pipes); it opens the topic but carries no bubble. */
function Spot({ id, live, at, spots, pin = true, children }: { id: string; live: boolean; at: V3; spots: RefObject<Record<string, Group | null>>; pin?: boolean; children: ReactNode }) {
  const g = useRef<Group>(null)
  const hot = useRef(false)
  useEffect(() => {
    if (!pin) return
    const all = spots.current
    all[id] = g.current
    return () => { all[id] = null }
  }, [id, spots, pin])
  useFrame((_, dt) => {
    if (!g.current) return
    const s = g.current.scale.x + ((hot.current ? 1.08 : 1) - g.current.scale.x) * Math.min(1, dt * 10)
    g.current.scale.setScalar(s)
  })
  const open = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    // A drag that turns the view is not a tap.
    if (live && e.delta < 8) window.location.hash = id
  }
  const over = (on: boolean) => (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    hot.current = on && live
    document.body.style.cursor = hot.current ? 'pointer' : ''
  }
  return (
    <group ref={g} position={at} onClick={open} onPointerOver={over(true)} onPointerOut={over(false)}>
      {children}
    </group>
  )
}

function World({ live, pins, still }: { live: Set<string>; pins: Pins; still: boolean }) {
  const spots = useRef<Record<string, Group | null>>({})
  const lamps = useRef<(Mesh | null)[]>([])
  const car = useRef<Group>(null)
  const plane = useRef<Group>(null)
  const card = useRef<Group>(null)
  const steps = useRef<(Mesh | null)[]>([])
  const notes = useRef<(Mesh | null)[]>([])
  const train = useRef<Group>(null)
  const pallet = useRef<Group>(null)
  const rail = useRef<Group>(null)
  const hsr = useRef<Group>(null)
  const { camera, size } = useThree()
  const box = useRef(new Box3())
  // Where each bubble sits, measured once: moving parts (music notes, the card, a hovered thing
  // growing) would otherwise shake the bubble and make it hard to tap. Only the plane's bubble
  // follows its thing.
  const anchors = useRef<Record<string, Vector3>>({})
  const v = useRef(new Vector3())

  useFrame((state) => {
    const t = still ? 0 : state.clock.elapsedTime
    const phase = Math.floor(t / 2.5) % 3
    lamps.current.forEach((l, i) => {
      if (l) (l.material as MeshStandardMaterial).emissiveIntensity = (still ? i === 0 : i === [2, 1, 0][phase]) ? 1.4 : 0
    })
    if (car.current) car.current.position.y = still ? 5 : 0.3 + (Math.sin(t * 0.35) * 0.5 + 0.5) * 12.4
    if (plane.current) {
      // The plane sways slowly over the station, where the sky has room for its bubble.
      const a = t * 0.15
      plane.current.position.set(22 + Math.sin(a) * 7, 15, -12)
      plane.current.rotation.set(0, Math.cos(a) >= 0 ? 0 : Math.PI, still ? 0 : Math.sin(a) * 0.12)
    }
    if (train.current) train.current.position.x = still ? 0 : ((t * 4) % 100) - 50
    if (rail.current) rail.current.position.x = still ? 0 : ((t * 2.5 + 40) % 110) - 55
    if (hsr.current) hsr.current.position.x = still ? 0 : ((t * 9) % 110) - 16
    if (pallet.current) pallet.current.position.y = still ? 6 : 0.3 + (Math.sin(t * 0.3) * 0.5 + 0.5) * 9.6
    if (card.current) card.current.position.y = 2 + (still ? 0 : Math.abs(Math.sin(t * 1.6)) * 0.5)
    steps.current.forEach((s, i) => {
      const k = ((still ? 0 : t * 0.12) + i / 5) % 1
      s?.position.set(-2.1 + k * 4.3, 0.4 + k * 4.5, 0)
    })
    notes.current.forEach((n, i) => {
      const k = (t * 0.6 + i / 3) % 1
      n?.position.set(-1 + i * 0.7, 2.6 + k * 2.2, 0)
      n?.scale.setScalar(still ? 1 : Math.sin(k * Math.PI))
    })

    // Bubbles: put each above its thing, then move a bubble up while it overlaps one below it.
    const placed: { x: number; y: number; w: number; h: number }[] = []
    const order = Object.entries(spots.current)
      .filter(([id, g]) => g && live.has(id) && pins.current[id])
      .map(([id, g]) => {
        let at = anchors.current[id]
        if (!at && ANCHOR[id]) {
          at = g!.getWorldPosition(new Vector3()).add(new Vector3(...ANCHOR[id]))
          anchors.current[id] = at
        }
        if (!at || id === 'airplane') {
          box.current.setFromObject(g!)
          at = box.current.getCenter(new Vector3())
          at.y = box.current.max.y + (LIFT[id] ?? 1)
          anchors.current[id] = at
        }
        v.current.copy(at)
        const p = v.current.clone().project(camera)
        // A bubble whose point is off the frame hides, so no half-cut bubbles sit at the edges.
        return { id, x: ((p.x + 1) / 2) * size.width, y: ((1 - p.y) / 2) * size.height, off: p.z > 1 || Math.abs(p.x) > 1 || Math.abs(p.y) > 1 }
      })
      // Lowest first; the moving plane's bubble goes last, so it never pushes a still bubble.
      .sort((a, b) => Number(a.id === 'airplane') - Number(b.id === 'airplane') || b.y - a.y)
    for (const o of order) {
      const el = pins.current[o.id]!
      const w = el.offsetWidth, h = el.offsetHeight
      // Keep the whole bubble inside the frame.
      const x = Math.min(Math.max(o.x, w / 2 + 4), size.width - w / 2 - 4)
      const hits = (y: number) => placed.find((q) => Math.abs(x - q.x) < (w + q.w) / 2 + 4 && y > q.y - q.h - 4 && y - h < q.y + 4)
      // Move up past any bubble it would cover; with no room at the top, move down instead.
      let y = Math.max(o.y, h + 4)
      for (let q = hits(y), n = 0; q && n < 12; q = hits(y), n++) y = q.y - q.h - 6
      if (y - h < 4) {
        y = Math.max(o.y, h + 4)
        for (let q = hits(y), n = 0; q && n < 12; q = hits(y), n++) y = q.y + h + 6
      }
      // A bubble pushed down into the hint bar at the bottom is hidden: the cards below the street
      // still list every topic, and sliding the street brings the bubble back.
      const off = o.off || y > size.height - 44
      if (!off) placed.push({ x, y, w, h })
      el.style.visibility = off ? 'hidden' : ''
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`
    }
  })

  const s = (id: string, at: V3, children: ReactNode, pin = true) => (
    <Spot id={id} live={live.has(id)} at={at} spots={spots} pin={pin}>{children}</Spot>
  )

  return (
    <>
      <color attach="background" args={['#CFE6F7']} />
      <fog attach="fog" args={['#CFE6F7', 70, 130]} />
      <hemisphereLight args={['#FFFFFF', '#9BB07F', 1.6]} />
      <directionalLight position={[-16, 28, 20]} intensity={2.2} castShadow shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-40} shadow-camera-right={40} shadow-camera-top={28} shadow-camera-bottom={-28} />

      {/* ground, road, pavement, trees */}
      <B s={[120, 0.4, 36]} p={[0, -0.4, -10]} c="#B9DBA0" />
      {/* under the road, cut open like a cake: soil behind, the pipes and tunnels in front */}
      <B s={[120, 10, 33]} p={[0, -10.4, -11.5]} c="#A77B52" />
      <B s={[120, 0.4, 3]} p={[0, -10.8, 6.5]} c="#8C6542" />
      <B s={[120, 0.06, 7]} p={[0, 0, 4.5]} c="#5B6470" />
      {Array.from({ length: 21 }, (_, i) => <B key={i} s={[2.4, 0.08, 0.3]} p={[-50 + i * 5, 0, 4.5]} c="#FFFFFF" />)}
      <B s={[120, 0.2, 2.4]} p={[0, 0, -0.2]} c="#DDD6C6" />
      {[[-34, -4], [-10, -11], [15, -13], [36, -3], [-38, -12]].map(([x, z]) => (
        <group key={x} position={[x, 0, z]}>
          <Cyl r={0.25} h={1.4} p={[0, 0, 0]} c="#8A6A4A" />
          <mesh position={[0, 2.6, 0]} castShadow><sphereGeometry args={[1.4, 16, 16]} /><meshStandardMaterial color="#5AA86A" /></mesh>
        </group>
      ))}

      {/* pipes and cables along the whole road */}
      {s('utility-pipes', [0, 0, 0], <>
        {([[0.35, -1.3, 7.2, '#3F8EFC'], [0.25, -1.1, 6.2, '#FFC531'], [0.3, -2, 6.7, '#E6261F'], [0.2, -1.8, 7.5, '#00A05A'], [0.7, -3.3, 6.6, '#8A6A4A']] as const).map(([r, y, z, c]) => (
          <mesh key={c} position={[0, y, z]} rotation-z={Math.PI / 2}><cylinderGeometry args={[r, r, 120, 16]} /><meshStandardMaterial color={c} roughness={0.6} /></mesh>
        ))}
      </>, false)}
      {/* a common utility tunnel with a worker, and a manhole above it */}
      {s('utility-pipes', [-20, 0, 6.5], <>
        <B s={[12, 0.3, 2.8]} p={[0, -6.7, 0]} c="#C9CED6" />
        <B s={[12, 0.3, 2.8]} p={[0, -4.7, 0]} c="#C9CED6" />
        <B s={[0.3, 2, 2.8]} p={[-6, -6.4, 0]} c="#C9CED6" />
        <B s={[0.3, 2, 2.8]} p={[6, -6.4, 0]} c="#C9CED6" />
        {([[-5.9, '#3F8EFC'], [-5.4, '#E6261F'], [-5, '#00A05A']] as const).map(([y, c]) => (
          <mesh key={c} position={[0, y, -0.9]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.15, 0.15, 11.4, 10]} /><meshStandardMaterial color={c} /></mesh>
        ))}
        <mesh position={[2.5, -5.9, 0.4]}><capsuleGeometry args={[0.25, 0.5, 4, 10]} /><meshStandardMaterial color="#F06A1D" /></mesh>
        <mesh position={[2.5, -5.35, 0.4]}><sphereGeometry args={[0.24, 12, 12]} /><meshStandardMaterial color="#FFD400" /></mesh>
        <mesh position={[-3, -2.4, 0]}><cylinderGeometry args={[0.55, 0.55, 4, 16, 1, true]} /><meshStandardMaterial color="#9AA5B1" transparent opacity={0.5} side={2} /></mesh>
        <mesh position={[-3, 0.03, 0]}><cylinderGeometry args={[0.65, 0.65, 0.06, 24]} /><meshStandardMaterial color="#3B4450" /></mesh>
      </>)}
      {/* an MRT train in its tunnel, deep under the road */}
      {s('subway-tunnel', [0, 0, 6.6], <>
        <mesh position={[0, -8.2, 0]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[1.6, 1.6, 120, 24, 1, true, Math.PI / 2, Math.PI]} />
          <meshStandardMaterial color="#D6DDE6" side={2} />
        </mesh>
        <group ref={train}>
          <B s={[9, 1.5, 1.3]} p={[0, -9.5, 0]} c="#FFFFFF" />
          <B s={[9, 0.3, 1.32]} p={[0, -8.9, 0]} c="#0A5CFF" />
        </group>
      </>)}

      {/* a railway behind the houses: stones, sleepers, two rails and a slow train */}
      {s('railway', [-7, 0, -15], <>
        <B s={[120, 0.25, 3]} p={[7, 0, 0]} c="#9C978F" />
        {Array.from({ length: 60 }, (_, i) => <B key={i} s={[0.35, 0.12, 2.4]} p={[-52 + i * 2, 0.25, 0]} c="#7A5A3C" />)}
        {[-0.7, 0.7].map((z) => <B key={z} s={[120, 0.14, 0.14]} p={[7, 0.37, z]} c="#5B6470" />)}
        <group ref={rail}>
          {[-5, 0, 5].map((x) => (
            <group key={x} position={[x, 0.5, 0]}>
              <B s={[4.6, 2, 2.2]} p={[0, 0.3, 0]} c="#F2F5F8" />
              <B s={[4.6, 0.35, 2.24]} p={[0, 1, 0]} c="#1E5BB8" />
              <B s={[4.6, 0.2, 2.24]} p={[0, 1.6, 0]} c="#FFC531" />
            </group>
          ))}
        </group>
      </>)}
      {/* a high-speed line on a long viaduct at the back; its fast white train comes out of the mountain */}
      {s('high-speed-rail', [-12, 8, -22], <>
        <B s={[103, 0.8, 3]} p={[37.5, -0.8, 0]} c="#C9CED6" />
        <mesh position={[-15, -8, 0]} scale={[7, 11.5, 6]} castShadow><sphereGeometry args={[1, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#6A9E57" roughness={0.9} /></mesh>
        <B s={[0.4, 2.8, 3]} p={[-12.2, -0.8, 0]} c="#3B4450" />
        {Array.from({ length: 11 }, (_, i) => <B key={i} s={[1.2, 7.2, 1.6]} p={[-12 + i * 10, -8, 0]} c="#B3BAC4" />)}
        {Array.from({ length: 11 }, (_, i) => <B key={i} s={[0.15, 3.4, 0.15]} p={[-10 + i * 10, 0, -1.4]} c="#7A8796" />)}
        <B s={[103, 0.05, 0.05]} p={[37.5, 3.2, 0]} c="#3B4450" />
        <group ref={hsr}>
          <B s={[15, 1.9, 2.2]} p={[-1.5, 0, 0]} c="#FFFFFF" />
          <B s={[15, 0.25, 2.24]} p={[-1.5, 0.75, 0]} c="#F28C28" />
          <mesh position={[7.5, 0.75, 0]} rotation-z={-Math.PI / 2} scale={[1, 1, 1.1]}>
            <coneGeometry args={[1, 3.5, 4, 1]} /><meshStandardMaterial color="#FFFFFF" />
          </mesh>
          <B s={[0.1, 1.3, 0.1]} p={[0, 1.9, 0]} c="#3B4450" />
        </group>
      </>)}
      {/* a parking tower: cars on shelves, a lift in the middle */}
      {s('parking-tower', [1, 0, -8.5], <>
        <B s={[6.4, 12, 0.3]} p={[0, 0, -2]} c="#E9EDF3" />
        {[-3.1, 3.1].map((x) => <B key={x} s={[0.3, 12, 4]} p={[x, 0, 0]} c="#B8C4D0" />)}
        {[0, 2.4, 4.8, 7.2, 9.6, 12].map((y) => [-2.1, 2.1].map((x) => <B key={`${x}${y}`} s={[1.9, 0.15, 3.6]} p={[x, y, 0]} c="#9AA5B1" />))}
        {([[-2.1, 0.15, '#E6261F'], [2.1, 2.55, '#0A5CFF'], [-2.1, 4.95, '#00A05A'], [2.1, 7.35, '#FFB400'], [-2.1, 9.75, '#7A8796']] as const).map(([x, y, c]) => (
          <B key={c} s={[1.5, 0.9, 2.8]} p={[x, y, 0]} c={c} />
        ))}
        <group ref={pallet}><B s={[1.9, 0.15, 3.4]} c="#3F5873" /><B s={[1.5, 0.9, 2.8]} p={[0, 0.15, 0]} c="#F2F5F8" /></group>
      </>)}

      {/* a reservoir at the left end of the street, where the town's water comes from: the dam faces
          the street and holds a lake between two hills; a stream runs out below the gate */}
      {s('reservoir', [-40, 0, -13], <>
        {/* round green mountains, a big ridge behind */}
        {([[-9, -4, 6.5, 8.5, 9], [9, -4, 6.5, 8.5, 9], [0, -14, 20, 11, 7], [-15, -10, 7, 7, 8], [15, -10, 7, 7, 8]] as const).map(([x, z, sx, sy, sz]) => (
          <mesh key={`${x}${z}`} position={[x, 0, z]} scale={[sx, sy, sz]} castShadow receiveShadow>
            <sphereGeometry args={[1, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={z < -12 ? '#5E9150' : '#6A9E57'} roughness={0.9} />
          </mesh>
        ))}
        {/* the lake: an oval of water filling the valley up to just under the top of the dam */}
        <mesh position={[0, 3.3, -4.5]} scale={[6.2, 1, 6.2]}><cylinderGeometry args={[1, 1, 6.6, 32]} /><meshStandardMaterial color="#5E9150" /></mesh>
        <mesh position={[0, 6.62, -4.5]} scale={[6.2, 1, 6.2]}><cylinderGeometry args={[1, 1, 0.04, 32]} /><meshStandardMaterial color="#3F8EDB" roughness={0.25} metalness={0.1} /></mesh>
        {/* a curved concrete dam between the mountains, its walkway on top */}
        <mesh position={[0, 3.6, -7]}><cylinderGeometry args={[9, 9.6, 7.2, 32, 1, true, -0.62, 1.24]} /><meshStandardMaterial color="#D5DAE0" side={2} /></mesh>
        <mesh position={[0, 7.25, -7]}><cylinderGeometry args={[9.1, 9.1, 0.3, 32, 1, false, -0.62, 1.24]} /><meshStandardMaterial color="#9AA5B1" /></mesh>
        {/* water let out at the foot of the dam runs to the town as a stream */}
        <B s={[1.4, 1, 0.4]} p={[0, 0.2, 2.6]} c="#3F5873" />
        <mesh position={[0, 0.06, 6]}><boxGeometry args={[1.4, 0.12, 6.4]} /><meshStandardMaterial color="#5FB4FF" transparent opacity={0.85} /></mesh>
        {([[-11, 4.6, 1], [-8, 6.6, -2], [10, 5.6, 0], [12, 3.6, 3], [-5, 9.2, -13], [6, 9.6, -12]] as const).map(([x, y, z]) => (
          <mesh key={`${x}${z}`} position={[x, y + 0.7, z]} castShadow><coneGeometry args={[0.7, 1.8, 10]} /><meshStandardMaterial color="#3F7D46" /></mesh>
        ))}
      </>)}
      {/* a house cut open: fridge, microwave, tap, toilet */}
      <group position={[-20, 0, -6]}>
        <B s={[18, 0.3, 8.5]} c="#E8D6B8" />
        <B s={[18, 5.4, 0.4]} p={[0, 0, -4.2]} c="#FFFFFF" />
        <B s={[0.4, 5.4, 8.5]} p={[-9, 0, 0]} c="#FFFFFF" />
        <B s={[0.4, 5.4, 8.5]} p={[9, 0, 0]} c="#FFFFFF" />
        <B s={[18.8, 0.6, 0.8]} p={[0, 5.4, -4.2]} c="#E6261F" />
        <B s={[0.8, 0.6, 9.1]} p={[-9, 5.4, 0]} c="#E6261F" />
        <B s={[0.8, 0.6, 9.1]} p={[9, 5.4, 0]} c="#E6261F" />
        <B s={[0.3, 3.6, 3.4]} p={[4.6, 0.3, 1.2]} c="#E0E7EF" />
        <B s={[7.6, 1.7, 1.4]} p={[-1, 0.3, -3.2]} c="#C79D6D" />
      </group>
      {s('fridge', [-26.6, 0.3, -8.8], <>
        <B s={[1.9, 3.8, 1.5]} c="#F2F5F8" />
        <B s={[1.92, 0.06, 1.52]} p={[0, 2.5, 0]} c="#9AA5B1" />
        <B s={[0.12, 0.9, 0.12]} p={[0.7, 2.8, 0.8]} c="#9AA5B1" />
        <B s={[0.12, 0.7, 0.12]} p={[0.7, 1.4, 0.8]} c="#9AA5B1" />
      </>)}
      {s('microwave', [-22.8, 2, -9.2], <>
        <B s={[1.6, 0.9, 1]} c="#2F3742" />
        <B s={[0.9, 0.6, 0.05]} p={[-0.2, 0.15, 0.51]} c="#FFCF4D" glow="#FFB400" />
      </>)}
      {s('tap-water', [-18.4, 2, -9.2], <>
        <B s={[1.4, 0.08, 1]} c="#B8C4D0" />
        <Cyl r={0.07} h={0.9} p={[0, 0, -0.35]} c="#9AA5B1" />
        <B s={[0.14, 0.12, 0.5]} p={[0, 0.8, -0.15]} c="#9AA5B1" />
        <mesh position={[0, 0.45, 0.05]}><cylinderGeometry args={[0.05, 0.05, 0.7, 10]} /><meshStandardMaterial color="#5FB4FF" transparent opacity={0.75} /></mesh>
      </>)}
      {/* the S-shaped pipe under the sink: it always keeps a little water, which blocks smells */}
      {s('p-trap', [-18.6, 0.3, -8.3], <>
        <B s={[0.16, 0.8, 0.16]} p={[0, 0.9, 0]} c="#C9CED4" />
        <B s={[0.6, 0.16, 0.16]} p={[0.22, 0.8, 0]} c="#C9CED4" />
        <B s={[0.16, 0.5, 0.16]} p={[0.44, 0.8, 0]} c="#C9CED4" />
        <B s={[0.6, 0.16, 0.16]} p={[0.66, 1.22, 0]} c="#C9CED4" />
        <B s={[0.16, 1.2, 0.16]} p={[0.9, 0, 0]} c="#C9CED4" />
        <B s={[0.5, 0.1, 0.18]} p={[0.22, 0.83, 0]} c="#5FB4FF" />
      </>)}
      {s('toilet', [-13, 0.3, -5.6], <>
        <B s={[1, 1, 1.4]} p={[0, 0, 0.2]} c="#FFFFFF" />
        <B s={[1.1, 1.3, 0.45]} p={[0, 0.9, -0.6]} c="#FFFFFF" />
        <B s={[1.05, 0.08, 1.2]} p={[0, 1, 0.25]} c="#DFE6EE" />
      </>)}

      {s('traffic-light', [-6, 0, 0.4], <>
        <Cyl r={0.15} h={5} p={[0, 0, 0]} c="#3B4450" />
        <B s={[0.9, 2.5, 0.8]} p={[0, 4.6, 0]} c="#2F3742" />
        {['#E6261F', '#FFB400', '#00A05A'].map((c, i) => (
          <mesh key={c} ref={(m) => { lamps.current[i] = m }} position={[0, 6.6 - i * 0.75, 0.42]}>
            <sphereGeometry args={[0.28, 18, 18]} />
            <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0} />
          </mesh>
        ))}
      </>)}

      {s('garbage-truck', [1, 0, 2.8], <>
        <B s={[3.6, 2.2, 2.1]} p={[-0.6, 0.5, 0]} c="#FFB400" />
        <B s={[1.5, 1.8, 2.1]} p={[2, 0.5, 0]} c="#FFB400" />
        <B s={[0.1, 0.7, 1.7]} p={[2.76, 1.4, 0]} c="#BFE1FF" />
        <B s={[3.4, 0.15, 2.15]} p={[-0.6, 1.8, 0]} c="#2F9A5B" />
        {[[-1.6, -1.05], [-1.6, 1.05], [1.9, -1.05], [1.9, 1.05]].map(([x, z]) => (
          <mesh key={`${x}${z}`} position={[x, 0.5, z]} rotation-x={Math.PI / 2} castShadow>
            <cylinderGeometry args={[0.5, 0.5, 0.35, 20]} /><meshStandardMaterial color="#2B2F36" />
          </mesh>
        ))}
        {[0, 1, 2].map((i) => (
          <mesh key={i} ref={(m) => { notes.current[i] = m }}><sphereGeometry args={[0.18, 12, 12]} /><meshStandardMaterial color="#3F5873" /></mesh>
        ))}
      </>)}
      {/* the back of the truck, where the packer squeezes the trash: its own topic */}
      {s('garbage-compactor', [-2.75, 0.5, 2.8], <>
        <B s={[0.7, 2.1, 2.15]} c="#E09A00" />
        <B s={[0.08, 0.7, 1.6]} p={[-0.36, 0.5, 0]} c="#3B4450" />
      </>)}

      {/* a tall building: the elevator in front, a phone antenna on the roof */}
      <group position={[9, 0, -7]}>
        <B s={[5, 15, 5]} c="#F4F6F8" />
        {[1.5, 3.7, 5.9, 8.1, 10.3, 12.5].flatMap((y) => [-1.6, 1.6].map((x) => <B key={`${x}${y}`} s={[1.1, 1.1, 0.1]} p={[x, y, 2.52]} c="#BCD7EE" />))}
      </group>
      {/* a pump beside the tall building lifts water up a pipe to the tank on its roof */}
      {s('pump', [5.4, 0, -5.4], <>
        <B s={[1.2, 0.9, 0.9]} c="#2F6FD6" />
        <Cyl r={0.35} h={0.3} p={[0, 0.9, 0]} c="#9AA5B1" />
        <B s={[0.18, 15.2, 0.18]} p={[0.75, 0, -0.3]} c="#9AA5B1" />
        <Cyl r={0.9} h={1.6} p={[1.9, 15, -1.6]} c="#E9EDF3" />
        <B s={[1.4, 0.18, 0.18]} p={[1.3, 15.6, -0.6]} c="#9AA5B1" />
      </>)}
      {s('elevator', [9, 0, -4.25], <>
        <mesh position={[0, 7.5, -0.05]}><boxGeometry args={[1.6, 14.6, 0.3]} /><meshStandardMaterial color="#9EC9EE" transparent opacity={0.45} /></mesh>
        <group ref={car}><B s={[1.3, 1.6, 0.4]} c="#3F5873" /></group>
      </>)}
      {s('phone-call', [10.4, 15, -5.6], <>
        <Cyl r={0.12} h={3.2} p={[0, 0, 0]} c="#3B4450" />
        <B s={[0.5, 0.9, 0.15]} p={[0.25, 2, 0.2]} c="#E9EDF3" />
        <B s={[0.5, 0.9, 0.15]} p={[-0.25, 2, -0.2]} c="#E9EDF3" />
        {[0, 1].map((i) => (
          <mesh key={i} position={[0, 3.4, 0]} rotation-z={Math.PI / 2 - 0.3}>
            <torusGeometry args={[0.6 + i * 0.5, 0.05, 8, 32, Math.PI / 1.4]} />
            <meshStandardMaterial color="#E6261F" emissive="#E6261F" emissiveIntensity={0.4} />
          </mesh>
        ))}
      </>)}

      {/* an MRT station: escalator and ticket gates */}
      <group position={[25, 0, -6]}>
        <B s={[18, 0.3, 8.5]} c="#E6E9EE" />
        <B s={[18, 6.5, 0.4]} p={[0, 0, -4.2]} c="#FFFFFF" />
        <B s={[18.6, 1, 0.9]} p={[0, 6.5, -4.2]} c="#0A5CFF" />
        <B s={[0.4, 6.5, 8.5]} p={[9, 0, 0]} c="#FFFFFF" />
      </group>
      {s('escalator', [19.5, 0.3, -6.5], <>
        <mesh position={[0, 2.3, 0]} rotation-z={0.78} castShadow><boxGeometry args={[6, 0.5, 1.6]} /><meshStandardMaterial color="#9AA5B1" /></mesh>
        {[-0.85, 0.85].map((z) => (
          <mesh key={z} position={[0, 2.9, z]} rotation-z={0.78}><boxGeometry args={[6, 0.5, 0.15]} /><meshStandardMaterial color="#3B4450" /></mesh>
        ))}
        <B s={[3, 4.2, 2.4]} p={[3.6, 0, -0.3]} c="#D6DDE6" />
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} ref={(m) => { steps.current[i] = m }}><boxGeometry args={[0.5, 0.12, 1.5]} /><meshStandardMaterial color="#C5CED8" /></mesh>
        ))}
      </>)}
      {s('easycard', [29, 0.3, -5.4], <>
        <B s={[0.6, 1.4, 1.8]} p={[-1.2, 0, 0]} c="#2F3742" />
        <B s={[0.6, 1.4, 1.8]} p={[1.2, 0, 0]} c="#2F3742" />
        <B s={[0.45, 0.08, 0.45]} p={[-1.2, 1.4, 0.4]} c="#00A05A" glow="#00A05A" />
        <group ref={card} position={[-1.2, 2, 0.4]}><B s={[0.8, 0.06, 0.5]} c="#FFB400" /></group>
      </>)}

      {s('airplane', [0, 0, 0], <group ref={plane}>
        <mesh rotation-z={Math.PI / 2} castShadow><capsuleGeometry args={[0.55, 4.2, 6, 16]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        <B s={[1.4, 0.12, 7]} p={[0.2, -0.1, 0]} c="#3F5873" />
        <B s={[0.8, 1.3, 0.12]} p={[-2.3, 0.2, 0]} c="#3F5873" />
        <B s={[0.7, 0.1, 2.4]} p={[-2.3, 0.1, 0]} c="#3F5873" />
      </group>)}
    </>
  )
}

// The street's middle, a little left of 0, so the reservoir at the left end and the station at
// the right end both fit on a wide screen.
const MID = -5

/** Keeps the whole street in view: a narrow screen moves the camera back. */
function Fit() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number; aspect: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360) * (size.width / size.height)
    // Show the whole street on a wide screen; on a tall phone show the middle, and two fingers slide.
    const d = (size.width < size.height ? 17 : size.width > size.height * 1.6 ? 41 : 32) / tan
    camera.position.copy(new Vector3(MID, 1, -1).add(new Vector3(0, 0.5, 0.86).normalize().multiplyScalar(d)))
  }, [camera, size.width, size.height])
  return null
}

/** ids: the shelf's topics that exist. Things on the street with no topic yet stay plain. */
export default function Street3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const live = new Set(ids.filter((id) => id in NAMES))
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className="street3d" role="group" aria-label="3D 街道：點東西打開主題 A 3D street: tap a thing to open its topic">
      <Canvas shadows="percentage" camera={{ position: [0, 30, 40], fov: 42 }} dpr={[1, 2]}>
        <Fit />
        <World live={live} pins={pins} still={still} />
        <OrbitControls target={[MID, 1, -1]} enableDamping minDistance={18} maxDistance={110} screenSpacePanning={false}
          onChange={(e) => {
            // Sliding stays on the street: only left and right, and only as far as its ends.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-30, Math.min(24, t.x)), 1, -1)
          }}
          minPolarAngle={0.55} maxPolarAngle={1.25} minAzimuthAngle={-0.8} maxAzimuthAngle={0.8} />
      </Canvas>
      <div className="street-pins">
        {[...live].map((id) => (
          <a key={id} ref={(a) => { pins.current[id] = a }} className="street-pin" href={`#${id}`} style={{ visibility: 'hidden' }}>
            {NAMES[id][0]}<small>{NAMES[id][1]}</small>
          </a>
        ))}
      </div>
      <p className="scene-hint">一指轉一轉，兩指滑動或縮放，點東西或泡泡 One finger turns, two fingers slide or zoom, tap a thing or a bubble</p>
    </div>
  )
}

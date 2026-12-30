import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { Box3, type Group, type Mesh, type MeshStandardMaterial, Vector3 } from 'three'
import { NAMES, TECH_ZONES } from '../worldNames.ts'
import { B, BubbleLinks, Bubbles, Cyl, Egg, type Focus, type Pins, Rod, Spot, type Spots, TourCamera, TourCard, TourCtx, TourSteps, usePhone, useSwipe, useTour, type V3, Glints } from '../world3d.tsx'
import WorldHint from '../WorldHint.tsx'

// 生活科技 shelf page: a toy street in 3D. Each thing on the street is a topic. A child taps the
// thing or its bubble to open the topic. The tile list stays under the street, for keyboards,
// screen readers and devices with no 3D. Loaded only on this shelf page, so other pages stay small.

// How far above the top of its thing each bubble starts.
const LIFT: Record<string, number> = { fridge: 0.5, microwave: 2.2, 'tap-water': 1.2, toilet: 0.5, 'traffic-light': 0.8, 'garbage-truck': 1.4, elevator: -7, 'phone-call': -1.4, escalator: 0.8, easycard: 1.2, airplane: 1, 'parking-tower': 0.6, 'utility-pipes': -3, 'subway-tunnel': 0.4, reservoir: 1.6, pump: -12, 'p-trap': 0.3, 'garbage-compactor': 0.4, 'tall-building': 0.6, bridge: 0.6 }
// Things that run the whole street (tracks) carry their bubble at a fixed point above the spot's position,
// not above the middle of the whole thing.
// The crane's jib turns, so its bubble sits at a fixed point above the top of its mast.
const ANCHOR: Record<string, V3> = { railway: [0, 3.5, 0], 'high-speed-rail': [27, 6.5, 0], crane: [0, 23.5, 0] }
// On a phone's tour, the camera looks at these points and not at the whole thing: the tracks and
// the subway tunnel run the whole street, and the reservoir's hills are wide. The camera rides along with the two trains.
const FOCUS: Focus = { reservoir: [[0, 3.5, -3], 9], railway: [[0, 1.5, 0], 6, 'train'], 'high-speed-rail': [[27, 0.5, 0], 8], 'subway-tunnel': [[0, -6.5, 0], 6, 'train'] }
// The plane flies about; its bubble follows it.
const FOLLOW = new Set(['airplane'])

/** A small car, long along z: a body, a cabin with windows, lights and four wheels. */
function Car({ c, p = [0, 0, 0] }: { c: string; p?: V3 }) {
  return (
    <group position={p}>
      <B s={[1.5, 0.5, 2.8]} p={[0, 0.2, 0]} c={c} />
      <B s={[1.3, 0.45, 1.5]} p={[0, 0.7, -0.15]} c={c} />
      <B s={[1.32, 0.32, 1.3]} p={[0, 0.75, -0.15]} c="#BFE1FF" />
      <B s={[1.1, 0.33, 0.05]} p={[0, 0.74, 0.62]} c="#9CCBF0" />
      {[-0.5, 0.5].map((x) => <B key={x} s={[0.3, 0.14, 0.04]} p={[x, 0.42, 1.4]} c="#FFF6C8" glow="#FFE27A" />)}
      {[-0.5, 0.5].map((x) => <B key={`r${x}`} s={[0.3, 0.12, 0.04]} p={[x, 0.42, -1.4]} c="#E6261F" />)}
      {[[-0.72, 0.9], [0.72, 0.9], [-0.72, -0.9], [0.72, -0.9]].map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, 0.22, z]} rotation-z={Math.PI / 2}>
          <mesh><cylinderGeometry args={[0.24, 0.24, 0.18, 24]} /><meshStandardMaterial color="#2B2F36" /></mesh>
          <mesh><cylinderGeometry args={[0.12, 0.12, 0.2, 16]} /><meshStandardMaterial color="#C9CED6" /></mesh>
        </group>
      ))}
    </group>
  )
}

/** A row of windows along both sides of a train car or building, long along x. */
function Windows({ n, w, h, gap, y, z, c = '#2F4A6A', x0 = 0 }: { n: number; w: number; h: number; gap: number; y: number; z: number; c?: string; x0?: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => [z, -z].map((zz) => (
        <B key={`${i}${zz}`} s={[w, h, 0.04]} p={[x0 + (i - (n - 1) / 2) * gap, y, zz]} c={c} />
      )))}
    </>
  )
}

/** Train wheels: pairs of dark wheels under a car, long along x. */
function Wheels({ xs, y, z, r }: { xs: number[]; y: number; z: number; r: number }) {
  return (
    <>
      {xs.flatMap((x) => [z, -z].map((zz) => (
        <mesh key={`${x}${zz}`} position={[x, y, zz]} rotation-x={Math.PI / 2}><cylinderGeometry args={[r, r, 0.15, 24]} /><meshStandardMaterial color="#2B2F36" /></mesh>
      )))}
    </>
  )
}

/** A thin straight bar from a to b in the x-y plane (a cable, a tie or a brace). */
function Bar({ a, b, r = 0.05, c }: { a: [number, number]; b: [number, number]; r?: number; c: string }) {
  const dx = b[0] - a[0], dy = b[1] - a[1]
  return <Rod p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0]} h={Math.hypot(dx, dy)} r={r} c={c} rz={Math.atan2(-dx, dy)} />
}

/** A leafy tree: a trunk and three round clumps of leaves. */
function Tree({ k = 1 }: { k?: number }) {
  return (
    <group scale={k}>
      <Rod p={[0, 1, 0]} h={2} r={0.2} r2={0.3} c="#8A6A4A" />
      <Rod p={[0.4, 1.9, 0]} h={0.9} r={0.08} r2={0.12} c="#8A6A4A" rz={-0.7} />
      <mesh position={[0, 2.8, 0]} castShadow><sphereGeometry args={[1.2, 32, 24]} /><meshStandardMaterial color="#5AA86A" /></mesh>
      <mesh position={[0.8, 2.4, 0.3]} castShadow><sphereGeometry args={[0.85, 28, 20]} /><meshStandardMaterial color="#4E9A5E" /></mesh>
      <mesh position={[-0.7, 2.5, -0.2]} castShadow><sphereGeometry args={[0.9, 28, 20]} /><meshStandardMaterial color="#66B476" /></mesh>
    </group>
  )
}

/** A street lamp on the pavement. */
function Lamp() {
  return (
    <group>
      <Rod p={[0, 2, 0]} h={4} r={0.07} r2={0.1} c="#3B4450" />
      <Rod p={[0.4, 4, 0]} h={0.9} r={0.05} c="#3B4450" rz={-1.3} />
      <mesh position={[0.85, 3.95, 0]}><sphereGeometry args={[0.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#3B4450" side={2} /></mesh>
      <mesh position={[0.85, 3.9, 0]}><sphereGeometry args={[0.12, 16, 12]} /><meshStandardMaterial color="#FFF6C8" emissive="#FFE27A" emissiveIntensity={0.6} /></mesh>
    </group>
  )
}

function World({ live, pins, still, spots, tour, named }: { live: Set<string>; pins: Pins; still: boolean; spots: Spots; tour: boolean; named: Set<string> }) {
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
  const slew = useRef<Group>(null)
  const trolley = useRef<Group>(null)
  const rope = useRef<Mesh>(null)
  const load = useRef<Group>(null)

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
    // The crane: the jib swings between the yard and the new building, the trolley runs along it,
    // and the hook goes up and down.
    if (slew.current) slew.current.rotation.y = Math.PI + (still ? 0.3 : Math.sin(t * 0.18) * 0.8)
    if (trolley.current) trolley.current.position.x = still ? 6 : 3.5 + (Math.sin(t * 0.4) * 0.5 + 0.5) * 6
    const hang = still ? 3 : 2.4 + (Math.sin(t * 0.55 + 1) * 0.5 + 0.5) * 2.4
    rope.current?.scale.set(1, hang, 1)
    rope.current?.position.set(0, -0.3 - hang / 2, 0)
    load.current?.position.set(0, -0.3 - hang, 0)

  })

  const s = (id: string, at: V3, children: ReactNode, pin = true) => (
    <Spot id={id} live={live.has(id)} at={at} spots={spots} pin={pin}>{children}</Spot>
  )

  return (
    <>
      <color attach="background" args={['#CFE6F7']} />
      <fog attach="fog" args={['#CFE6F7', 120, 220]} />
      <hemisphereLight args={['#FFFFFF', '#9BB07F', 1.6]} />
      <directionalLight position={[-16, 28, 20]} intensity={2.2} castShadow shadow-mapSize={[4096, 4096]}
        shadow-camera-left={-40} shadow-camera-right={40} shadow-camera-top={28} shadow-camera-bottom={-28} />

      {/* ground, road, pavement, trees */}
      <B s={[18.4, 0.4, 36]} p={[-50.8, -0.4, -10]} c="#B9DBA0" />
      <B s={[98.4, 0.4, 36]} p={[10.8, -0.4, -10]} c="#B9DBA0" />
      <B s={[3.2, 0.4, 24.2]} p={[-40, -0.4, -16.1]} c="#B9DBA0" />
      {/* under the road, cut open like a cake: soil behind, the pipes and tunnels in front */}
      <B s={[120, 10, 33]} p={[0, -10.4, -11.5]} c="#A77B52" />
      <B s={[120, 0.4, 3]} p={[0, -10.8, 6.5]} c="#8C6542" />
      <B s={[96, 0.06, 7]} p={[-12, 0, 4.5]} c="#5B6470" />
      {Array.from({ length: 17 }, (_, i) => <B key={i} s={[2.4, 0.08, 0.3]} p={[-50 + i * 5, 0, 4.5]} c="#FFFFFF" />)}
      <B s={[96, 0.2, 2.4]} p={[-12, 0, -0.2]} c="#DDD6C6" />
      {/* the road ends at a red and white barrier before the building site */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <B key={i} s={[0.3, 0.9, 1]} p={[36.2, 0.06, 1.5 + i]} c={i % 2 ? '#FFFFFF' : '#E6261F'} />)}
      {[[-34, -4], [-10, -11], [15, -13], [36, -3], [-38, -12]].map(([x, z], i) => (
        <group key={x} position={[x, 0, z]} rotation-y={i * 1.7}><Tree /></group>
      ))}
      {/* street lamps, a zebra crossing by the lights, and two post boxes (green and red) */}
      {[-30, -16, 4, 14, 32].map((x) => <group key={x} position={[x, 0.2, 0.7]} rotation-y={-Math.PI / 2}><Lamp /></group>)}
      {Array.from({ length: 6 }, (_, i) => <B key={i} s={[0.6, 0.08, 6]} p={[-8.6 + i * 1.1, 0.01, 4.5]} c="#FFFFFF" />)}
      {(['#00A05A', '#E6261F'] as const).map((c, i) => (
        <group key={c} position={[-2.6 + i * 0.9, 0.2, 0.3]}>
          <B s={[0.7, 1.1, 0.6]} c={c} />
          <mesh position={[0, 1.1, 0]} rotation-x={Math.PI / 2} scale={[1, 0.86, 1]}><cylinderGeometry args={[0.35, 0.35, 0.6, 24, 1, false, 0, Math.PI]} /><meshStandardMaterial color={c} /></mesh>
          <B s={[0.4, 0.06, 0.04]} p={[0, 0.8, 0.31]} c="#2B2F36" />
        </group>
      ))}

      {/* pipes and cables along the whole road, which ends at the building site */}
      {s('utility-pipes', [0, 0, 0], <>
        {([[0.35, -1.3, 7.2, '#3F8EFC'], [0.25, -1.1, 6.2, '#FFC531'], [0.3, -2, 6.7, '#E6261F'], [0.2, -1.8, 7.5, '#00A05A'], [0.7, -3.3, 6.6, '#8A6A4A']] as const).map(([r, y, z, c]) => (
          <mesh key={c} position={[-12, y, z]} rotation-z={Math.PI / 2}><cylinderGeometry args={[r, r, 96, 32]} /><meshStandardMaterial color={c} roughness={0.6} /></mesh>
        ))}
      </>, false)}
      {/* a common utility tunnel with a worker, and a manhole above it */}
      {s('utility-pipes', [-20, 0, 6.5], <>
        <B s={[12, 0.3, 2.8]} p={[0, -6.7, 0]} c="#C9CED6" />
        <B s={[12, 0.3, 2.8]} p={[0, -4.7, 0]} c="#C9CED6" />
        <B s={[0.3, 2, 2.8]} p={[-6, -6.4, 0]} c="#C9CED6" />
        <B s={[0.3, 2, 2.8]} p={[6, -6.4, 0]} c="#C9CED6" />
        {([[-5.9, '#3F8EFC'], [-5.4, '#E6261F'], [-5, '#00A05A']] as const).map(([y, c]) => (
          <mesh key={c} position={[0, y, -0.9]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.15, 0.15, 11.4, 20]} /><meshStandardMaterial color={c} /></mesh>
        ))}
        <mesh position={[2.5, -5.9, 0.4]}><capsuleGeometry args={[0.25, 0.5, 4, 20]} /><meshStandardMaterial color="#F06A1D" /></mesh>
        <mesh position={[2.5, -5.35, 0.4]}><sphereGeometry args={[0.24, 24, 24]} /><meshStandardMaterial color="#FFD400" /></mesh>
        <mesh position={[-3, -2.4, 0]}><cylinderGeometry args={[0.55, 0.55, 4, 32, 1, true]} /><meshStandardMaterial color="#9AA5B1" transparent opacity={0.5} side={2} /></mesh>
        <mesh position={[-3, 0.03, 0]}><cylinderGeometry args={[0.65, 0.65, 0.06, 48]} /><meshStandardMaterial color="#3B4450" /></mesh>
      </>)}
      {/* an MRT train in its tunnel, deep under the road */}
      {s('subway-tunnel', [0, 0, 6.6], <>
        <mesh position={[0, -8.2, 0]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[1.6, 1.6, 120, 48, 1, true, Math.PI / 2, Math.PI]} />
          <meshStandardMaterial color="#D6DDE6" side={2} />
        </mesh>
        <group ref={train} name="train">
          {[-4.6, 0, 4.6].map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <B s={[4.4, 1.5, 1.3]} p={[0, -9.5, 0]} c="#FFFFFF" />
              <B s={[4.4, 0.3, 1.32]} p={[0, -8.9, 0]} c="#0A5CFF" />
              <Windows n={3} w={0.8} h={0.45} gap={1.3} y={-9.1} z={0.66} />
              <B s={[0.6, 1.1, 1.34]} p={[0, -9.45, 0]} c="#C9CED6" />
            </group>
          ))}
        </group>
      </>)}

      {/* a railway behind the houses: stones, sleepers, two rails and a slow train */}
      {s('railway', [-7, 0, -15], <>
        <B s={[120, 0.25, 3]} p={[7, 0, 0]} c="#9C978F" />
        {Array.from({ length: 60 }, (_, i) => <B key={i} s={[0.35, 0.12, 2.4]} p={[-52 + i * 2, 0.25, 0]} c="#7A5A3C" />)}
        {[-0.7, 0.7].map((z) => <B key={z} s={[120, 0.14, 0.14]} p={[7, 0.37, z]} c="#5B6470" />)}
        <group ref={rail} name="train">
          {[-5, 0, 5].map((x) => (
            <group key={x} position={[x, 0.5, 0]}>
              <B s={[4.6, 2, 2.2]} p={[0, 0.3, 0]} c="#F2F5F8" />
              <B s={[4.6, 0.35, 2.24]} p={[0, 1, 0]} c="#1E5BB8" />
              <B s={[4.6, 0.2, 2.24]} p={[0, 1.6, 0]} c="#FFC531" />
              <Windows n={3} w={0.9} h={0.5} gap={1.35} y={1.5} z={1.12} />
              <B s={[4.4, 0.12, 2]} p={[0, 2.3, 0]} c="#C9CED6" />
              <Wheels xs={[-1.5, -0.9, 0.9, 1.5]} y={0.25} z={0.75} r={0.3} />
            </group>
          ))}
        </group>
      </>)}
      {/* a high-speed line on a long viaduct at the back; its fast white train comes out of the mountain */}
      {s('high-speed-rail', [-12, 8, -22], <>
        <B s={[103, 0.8, 3]} p={[37.5, -0.8, 0]} c="#C9CED6" />
        <mesh position={[-15, -8, 0]} scale={[7, 11.5, 6]} castShadow><sphereGeometry args={[1, 56, 32, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#6A9E57" roughness={0.9} /></mesh>
        <B s={[0.4, 2.8, 3]} p={[-12.2, -0.8, 0]} c="#3B4450" />
        {Array.from({ length: 11 }, (_, i) => <B key={i} s={[1.2, 7.2, 1.6]} p={[-12 + i * 10, -8, 0]} c="#B3BAC4" />)}
        {Array.from({ length: 11 }, (_, i) => <B key={i} s={[0.15, 3.4, 0.15]} p={[-10 + i * 10, 0, -1.4]} c="#7A8796" />)}
        <B s={[103, 0.05, 0.05]} p={[37.5, 3.2, 0]} c="#3B4450" />
        <group ref={hsr}>
          <B s={[15, 1.9, 2.2]} p={[-1.5, 0, 0]} c="#FFFFFF" />
          <B s={[15, 0.25, 2.24]} p={[-1.5, 0.75, 0]} c="#F28C28" />
          {/* a long smooth nose with a dark windscreen */}
          <Egg s={[3.6, 0.95, 1.1]} p={[6, 0.95, 0]} c="#FFFFFF" />
          <Egg s={[1.2, 0.35, 0.8]} p={[7, 1.45, 0]} r={[0, 0, -0.25]} c="#2F4A6A" />
          <Windows n={9} w={0.7} h={0.45} gap={1.5} y={1.2} z={1.11} x0={-1.5} />
          {[-6, 1].map((x) => <B key={x} s={[0.08, 1.2, 2.26]} p={[x, 0.2, 0]} c="#C9CED6" />)}
          <B s={[0.1, 1.3, 0.1]} p={[0, 1.9, 0]} c="#3B4450" />
        </group>
      </>)}
      {/* a parking tower: cars on shelves, a lift in the middle */}
      {s('parking-tower', [1, 0, -8.5], <>
        <B s={[6.4, 12, 0.3]} p={[0, 0, -2]} c="#E9EDF3" />
        {[-3.1, 3.1].map((x) => <B key={x} s={[0.3, 12, 4]} p={[x, 0, 0]} c="#B8C4D0" />)}
        {[0, 2.4, 4.8, 7.2, 9.6, 12].map((y) => [-2.1, 2.1].map((x) => <B key={`${x}${y}`} s={[1.9, 0.15, 3.6]} p={[x, y, 0]} c="#9AA5B1" />))}
        {([[-2.1, 0.15, '#E6261F'], [2.1, 2.55, '#0A5CFF'], [-2.1, 4.95, '#00A05A'], [2.1, 7.35, '#FFB400'], [-2.1, 9.75, '#7A8796']] as const).map(([x, y, c]) => (
          <Car key={c} c={c} p={[x, y, 0]} />
        ))}
        <group ref={pallet}><B s={[1.9, 0.15, 3.4]} c="#3F5873" /><Car c="#F2F5F8" p={[0, 0.15, 0]} /></group>
      </>)}

      {/* a reservoir at the left end of the street, where the town's water comes from: the dam faces
          the street and holds a lake between two hills; a stream runs out below the gate */}
      {s('reservoir', [-40, 0, -13], <>
        {/* round green mountains, a big ridge behind */}
        {([[-9, -4, 6.5, 8.5, 9], [9, -4, 6.5, 8.5, 9], [0, -14, 20, 11, 7], [-15, -10, 7, 7, 8], [15, -10, 7, 7, 8]] as const).map(([x, z, sx, sy, sz]) => (
          <mesh key={`${x}${z}`} position={[x, 0, z]} scale={[sx, sy, sz]} castShadow receiveShadow>
            <sphereGeometry args={[1, 56, 32, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={z < -12 ? '#5E9150' : '#6A9E57'} roughness={0.9} />
          </mesh>
        ))}
        {/* the lake: an oval of water filling the valley up to just under the top of the dam */}
        <mesh position={[0, 3.3, -4.5]} scale={[6.2, 1, 6.2]}><cylinderGeometry args={[1, 1, 6.6, 64]} /><meshStandardMaterial color="#5E9150" /></mesh>
        <mesh position={[0, 6.62, -4.5]} scale={[6.2, 1, 6.2]}><cylinderGeometry args={[1, 1, 0.04, 64]} /><meshStandardMaterial color="#3F8EDB" roughness={0.25} metalness={0.1} /></mesh>
        {/* a curved concrete dam between the mountains, its walkway on top */}
        <mesh position={[0, 3.6, -7]}><cylinderGeometry args={[9, 9.6, 7.2, 64, 1, true, -0.62, 1.24]} /><meshStandardMaterial color="#D5DAE0" side={2} /></mesh>
        <mesh position={[0, 7.25, -7]}><cylinderGeometry args={[9.1, 9.1, 0.3, 64, 1, false, -0.62, 1.24]} /><meshStandardMaterial color="#9AA5B1" /></mesh>
        {/* water let out at the foot of the dam runs to the town as a stream */}
        <B s={[1.4, 1, 0.4]} p={[0, 0.2, 2.6]} c="#3F5873" />
        <mesh position={[0, 0.06, 6]}><boxGeometry args={[1.4, 0.12, 6.4]} /><meshStandardMaterial color="#5FB4FF" transparent opacity={0.85} /></mesh>
        {([[-11, 4.6, 1], [-8, 6.6, -2], [10, 5.6, 0], [12, 3.6, 3], [-5, 9.2, -13], [6, 9.6, -12]] as const).map(([x, y, z]) => (
          <mesh key={`${x}${z}`} position={[x, y + 0.7, z]} castShadow><coneGeometry args={[0.7, 1.8, 20]} /><meshStandardMaterial color="#3F7D46" /></mesh>
        ))}
      </>)}
      {/* a house cut open: fridge, microwave, tap, toilet (the fridge and microwave are props: they live on the 廚房 shelf now) */}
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
        {/* cupboard doors and a worktop on the kitchen counter */}
        <B s={[7.7, 0.1, 1.5]} p={[-1, 2, -3.2]} c="#8E6A48" />
        {[-4, -2.5, -1, 0.5, 2].map((x) => <B key={x} s={[1.3, 1.3, 0.04]} p={[x, 0.5, -2.48]} c="#D9B07F" />)}
        {/* windows and a door in the walls, a picture and a lamp */}
        {[-5, 1].map((x) => (
          <group key={x} position={[x, 2.4, -3.98]}>
            <B s={[2.2, 1.6, 0.06]} c="#BFE1FF" />
            <B s={[2.4, 0.12, 0.1]} p={[0, -0.06, 0]} c="#C9CED6" />
            <B s={[0.1, 1.6, 0.08]} c="#C9CED6" />
          </group>
        ))}
        <B s={[0.06, 3.4, 1.6]} p={[8.78, 0.15, -1]} c="#B07A4A" />
        <B s={[1.2, 0.9, 0.06]} p={[6.5, 3, -3.98]} c="#FFB400" />
        <B s={[1, 0.7, 0.07]} p={[6.5, 3.1, -3.97]} c="#7ACB8C" />
        {/* a dining table with two chairs, a rug and a plant */}
        <B s={[4, 0.04, 2.6]} p={[-4.5, 0.15, 1.2]} c="#E88B7A" />
        <B s={[2.2, 0.12, 1.3]} p={[-4.5, 1.4, 1.2]} c="#B07A4A" />
        {[[-5.4, 0.7], [-3.6, 0.7], [-5.4, 1.7], [-3.6, 1.7]].map(([x, z]) => <B key={`${x}${z}`} s={[0.1, 1.25, 0.1]} p={[x, 0.15, z]} c="#8E6A48" />)}
        {[-6.1, -2.9].map((x) => (
          <group key={x} position={[x, 0.15, 1.2]}>
            <B s={[0.7, 0.1, 0.7]} p={[0, 0.8, 0]} c="#6A9BD1" />
            <B s={[0.1, 1, 0.7]} p={[x < -4 ? -0.3 : 0.3, 0.9, 0]} c="#6A9BD1" />
            {[[-0.28, -0.28], [0.28, -0.28], [-0.28, 0.28], [0.28, 0.28]].map(([a, b]) => <B key={`${a}${b}`} s={[0.07, 0.8, 0.07]} p={[a, 0, b]} c="#3F5873" />)}
          </group>
        ))}
        <group position={[-8, 0.15, 3]}>
          <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.35, 0.25, 0.6, 20]} /><meshStandardMaterial color="#C0603A" /></mesh>
          {[0, 1, 2, 3].map((i) => <Egg key={i} s={[0.2, 0.55, 0.12]} p={[Math.cos(i * 1.6) * 0.2, 1, Math.sin(i * 1.6) * 0.2]} r={[Math.sin(i * 1.6) * 0.4, 0, -Math.cos(i * 1.6) * 0.4]} c="#3F9A4E" />)}
        </group>
        <Rod p={[-4.5, 4.8, 1.2]} h={1.2} r={0.02} c="#3B4450" />
        <mesh position={[-4.5, 4.1, 1.2]}><coneGeometry args={[0.45, 0.4, 24, 1, true]} /><meshStandardMaterial color="#FFB400" side={2} /></mesh>
      </group>
      {s('fridge', [-26.6, 0.3, -8.8], <>
        <B s={[1.9, 3.8, 1.5]} c="#F2F5F8" />
        <B s={[1.92, 0.06, 1.52]} p={[0, 2.5, 0]} c="#9AA5B1" />
        <B s={[0.12, 0.9, 0.12]} p={[0.7, 2.8, 0.8]} c="#9AA5B1" />
        <B s={[0.12, 0.7, 0.12]} p={[0.7, 1.4, 0.8]} c="#9AA5B1" />
        {[['#E6261F', -0.4, 3], ['#FFB400', -0.1, 3.3], ['#0A5CFF', -0.5, 1.8]].map(([c, x, y]) => <mesh key={c} position={[x as number, y as number, 0.76]}><cylinderGeometry args={[0.08, 0.08, 0.04, 16]} /><meshStandardMaterial color={c as string} /></mesh>)}
      </>, false)}
      {s('microwave', [-22.8, 2, -9.2], <>
        <B s={[1.6, 0.9, 1]} c="#2F3742" />
        <B s={[0.9, 0.6, 0.05]} p={[-0.2, 0.15, 0.51]} c="#FFCF4D" glow="#FFB400" />
        {[0, 1, 2].map((i) => <B key={i} s={[0.25, 0.1, 0.04]} p={[0.55, 0.6 - i * 0.18, 0.51]} c="#9AA5B1" />)}
        <B s={[0.25, 0.1, 0.04]} p={[0.55, 0.12, 0.51]} c="#00A05A" />
      </>, false)}
      {s('tap-water', [-18.4, 2, -9.2], <>
        <B s={[1.4, 0.08, 1]} c="#B8C4D0" />
        <Cyl r={0.07} h={0.9} p={[0, 0, -0.35]} c="#9AA5B1" />
        <B s={[0.14, 0.12, 0.5]} p={[0, 0.8, -0.15]} c="#9AA5B1" />
        <mesh position={[0, 0.45, 0.05]}><cylinderGeometry args={[0.05, 0.05, 0.7, 20]} /><meshStandardMaterial color="#5FB4FF" transparent opacity={0.75} /></mesh>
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
        {/* a round bowl on a foot, a seat ring, and a tank with a flush button */}
        <mesh position={[0, 0.35, 0.2]} castShadow><cylinderGeometry args={[0.3, 0.38, 0.7, 24]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        <Egg s={[0.5, 0.32, 0.65]} p={[0, 0.75, 0.3]} c="#FFFFFF" />
        <mesh position={[0, 1.04, 0.3]} rotation-x={Math.PI / 2} scale={[1, 1.3, 1]}><torusGeometry args={[0.38, 0.08, 12, 32]} /><meshStandardMaterial color="#DFE6EE" /></mesh>
        <B s={[1.1, 1.3, 0.45]} p={[0, 0.9, -0.6]} c="#FFFFFF" />
        <B s={[1.16, 0.1, 0.5]} p={[0, 2.2, -0.6]} c="#DFE6EE" />
        <mesh position={[0, 2.32, -0.6]}><cylinderGeometry args={[0.12, 0.12, 0.06, 20]} /><meshStandardMaterial color="#9AA5B1" /></mesh>
      </>)}

      {s('traffic-light', [-6, 0, 0.4], <>
        <Cyl r={0.15} h={5} p={[0, 0, 0]} c="#3B4450" />
        <B s={[0.9, 2.5, 0.8]} p={[0, 4.6, 0]} c="#2F3742" />
        {['#E6261F', '#FFB400', '#00A05A'].map((c, i) => (
          <mesh key={c} ref={(m) => { lamps.current[i] = m }} position={[0, 6.6 - i * 0.75, 0.42]}>
            <sphereGeometry args={[0.28, 36, 36]} />
            <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0} />
          </mesh>
        ))}
        {[0, 1, 2].map((i) => (
          <mesh key={`v${i}`} position={[0, 6.75 - i * 0.75, 0.55]} rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.34, 0.34, 0.35, 24, 1, true, -Math.PI / 2, Math.PI]} /><meshStandardMaterial color="#2F3742" side={2} />
          </mesh>
        ))}
      </>)}

      {s('garbage-truck', [1, 0, 2.8], <>
        <B s={[3.6, 2.2, 2.1]} p={[-0.6, 0.5, 0]} c="#FFB400" />
        <B s={[1.5, 1.8, 2.1]} p={[2, 0.5, 0]} c="#FFB400" />
        <B s={[0.1, 0.7, 1.7]} p={[2.76, 1.4, 0]} c="#BFE1FF" />
        {[1.06, -1.06].map((z) => <B key={z} s={[0.9, 0.6, 0.04]} p={[2.1, 1.45, z]} c="#BFE1FF" />)}
        {[0.7, -0.7].map((z) => <B key={`l${z}`} s={[0.06, 0.25, 0.4]} p={[2.77, 0.75, z]} c="#FFF6C8" glow="#FFE27A" />)}
        <B s={[0.2, 0.3, 2.2]} p={[2.8, 0.35, 0]} c="#9AA5B1" />
        {[1.2, -1.2].map((z) => <B key={`m${z}`} s={[0.08, 0.35, 0.2]} p={[2.6, 1.7, z]} c="#2B2F36" />)}
        {[-1.5, -0.6, 0.3].map((x) => <B key={`r${x}`} s={[0.08, 1.4, 2.14]} p={[x, 0.85, 0]} c="#E8A800" />)}
        <B s={[3.4, 0.15, 2.15]} p={[-0.6, 1.8, 0]} c="#2F9A5B" />
        {[[-1.6, -1.05], [-1.6, 1.05], [1.9, -1.05], [1.9, 1.05]].map(([x, z]) => (
          <mesh key={`${x}${z}`} position={[x, 0.5, z]} rotation-x={Math.PI / 2} castShadow>
            <cylinderGeometry args={[0.5, 0.5, 0.35, 40]} /><meshStandardMaterial color="#2B2F36" />
          </mesh>
        ))}
        {[[-1.6, -1.24], [-1.6, 1.24], [1.9, -1.24], [1.9, 1.24]].map(([x, z]) => (
          <mesh key={`h${x}${z}`} position={[x, 0.5, z]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.24, 0.24, 0.04, 24]} /><meshStandardMaterial color="#C9CED6" /></mesh>
        ))}
        {[0, 1, 2].map((i) => (
          <mesh key={i} ref={(m) => { notes.current[i] = m }}><sphereGeometry args={[0.18, 24, 24]} /><meshStandardMaterial color="#3F5873" /></mesh>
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
        {[1.5, 3.7, 5.9, 8.1, 10.3, 12.5].flatMap((y) => [-1.6, 1.6].map((x) => <B key={`s${x}${y}`} s={[1.3, 0.1, 0.25]} p={[x, y - 0.1, 2.6]} c="#C9CED6" />))}
        {[3.6, 5.8, 8, 10.2, 12.4].map((y) => <B key={`f${y}`} s={[5.1, 0.12, 5.1]} p={[0, y - 0.6, 0]} c="#DDE3EA" />)}
        <B s={[5.3, 0.5, 5.3]} p={[0, 15, 0]} c="#C9CED6" />
        <B s={[1.4, 0.4, 0.3]} p={[-2.6, 2.2, 1]} c="#E6261F" />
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
            <torusGeometry args={[0.6 + i * 0.5, 0.05, 16, 64, Math.PI / 1.4]} />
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
        {/* a route map and a clock on the wall, and a bench */}
        <B s={[3.6, 1.6, 0.06]} p={[-2, 3.5, -3.98]} c="#FFFFFF" />
        {(['#E6261F', '#0A5CFF', '#00A05A', '#FFB400'] as const).map((c, i) => <B key={c} s={[3.2, 0.08, 0.07]} p={[-2, 3.8 + i * 0.3, -3.97]} c={c} />)}
        <mesh position={[5, 5, -3.95]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.5, 0.5, 0.08, 32]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        <B s={[0.05, 0.4, 0.04]} p={[5, 4.95, -3.9]} c="#2B2F36" />
        <B s={[0.3, 0.05, 0.04]} p={[5.12, 5, -3.9]} c="#2B2F36" />
        <B s={[3, 0.15, 0.8]} p={[6, 0.8, -3.4]} c="#3F5873" />
        {[4.8, 7.2].map((x) => <B key={x} s={[0.12, 0.8, 0.7]} p={[x, 0, -3.4]} c="#3B4450" />)}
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
        {[-0.75, 0.75].map((x) => <B key={x} s={[0.3, 0.7, 0.06]} p={[x, 0.6, 0]} c="#E6261F" />)}
      </>)}

      {s('airplane', [0, 0, 0], <group ref={plane}>
        <mesh rotation-z={Math.PI / 2} castShadow><capsuleGeometry args={[0.55, 4.2, 6, 32]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        <B s={[1.4, 0.12, 7]} p={[0.2, -0.1, 0]} c="#3F5873" />
        <mesh position={[-2.4, 0.75, 0]} rotation={[0, 0, 0.5]}><boxGeometry args={[1, 1.3, 0.12]} /><meshStandardMaterial color="#3F5873" /></mesh>
        <B s={[0.7, 0.1, 2.4]} p={[-2.3, 0.1, 0]} c="#3F5873" />
        {/* cabin windows, the cockpit, and an engine under each wing */}
        {Array.from({ length: 9 }, (_, i) => [0.56, -0.56].map((z) => (
          <mesh key={`${i}${z}`} position={[-1.6 + i * 0.36, 0.15, z]}><sphereGeometry args={[0.08, 12, 8]} /><meshStandardMaterial color="#2F4A6A" /></mesh>
        )))}
        <Egg s={[0.35, 0.18, 0.4]} p={[2.45, 0.25, 0]} c="#2F4A6A" />
        {[1.8, -1.8].map((z) => (
          <group key={z} position={[0.6, -0.45, z]}>
            <mesh rotation-z={Math.PI / 2}><cylinderGeometry args={[0.28, 0.24, 1, 24]} /><meshStandardMaterial color="#C9CED6" /></mesh>
            <mesh position={[0.51, 0, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.2, 0.2, 0.02, 20]} /><meshStandardMaterial color="#2B2F36" /></mesh>
          </group>
        ))}
        <B s={[4.4, 0.12, 1.12]} p={[0, -0.05, 0]} c="#0A5CFF" />
      </group>)}
      {/* a river runs from the reservoir's stream under the road, and a suspension bridge carries the
          road over it: two towers, a big cable on each side tied down at both ends, thin hangers */}
      {s('bridge', [-40, 0, 4.5], <>
        <B s={[3.2, 0.25, 12]} p={[0, -0.4, -2.4]} c="#3F8EDB" />
        <B s={[9, 0.2, 7.4]} p={[0, -0.14, 0]} c="#9AA5B1" />
        {[-3.6, 3.6].map((z) => (
          <group key={z} position={[0, 0, z]}>
            {[-4, 4].map((x) => <B key={x} s={[0.5, 6.3, 0.5]} p={[x, 0, 0]} c="#E0603A" />)}
            {[-4.5, -1.5, 1.5, 4.5].map((x) => <B key={`r${x}`} s={[3, 0.5, 0.08]} p={[x, 0.06, 0]} c="#B8C4D0" />)}
            <B s={[1, 0.5, 0.8]} p={[-8, 0, 0]} c="#7A8796" />
            <B s={[1, 0.5, 0.8]} p={[8, 0, 0]} c="#7A8796" />
            <Bar a={[-8, 0.4]} b={[-4, 6.1]} r={0.08} c="#C9452C" />
            <Bar a={[4, 6.1]} b={[8, 0.4]} r={0.08} c="#C9452C" />
            {/* the sagging cable between the towers, in short straight pieces */}
            {Array.from({ length: 8 }, (_, i) => {
              const y = (x: number) => 2 + 0.2625 * x * x
              const x0 = -4 + i, x1 = -3 + i
              return <Bar key={`c${i}`} a={[x0, y(x0)]} b={[x1, y(x1)]} r={0.08} c="#C9452C" />
            })}
            {[-3, -2, -1, 0, 1, 2, 3].map((x) => <B key={`h${x}`} s={[0.04, 2 + 0.2625 * x * x, 0.04]} p={[x, 0.06, 0]} c="#3B4450" />)}
          </group>
        ))}
        {[-4, 4].map((x) => <B key={`t${x}`} s={[0.4, 0.4, 7.7]} p={[x, 5.6, 0]} c="#C9452C" />)}
      </>)}

      {/* a building site where the road ends: an apartment building going up, cut open at the front
          left to show its steel skeleton, with long piles under it down to the rock in the cut ground */}
      {/* under the building site the cut ground is solid soil, right to the front */}
      <B s={[24, 10, 3.25]} p={[48, -10.4, 6.625]} c="#A77B52" />
      {s('tall-building', [41, 0, 5.5], <>
        {/* piles from under the building down to the rock, shown in the cut-open ground */}
        <B s={[7.4, 0.5, 5.2]} p={[0, -0.4, 0]} c="#B8B2A6" />
        {[-2.6, -1.3, 0, 1.3, 2.6].map((x) => <B key={x} s={[0.45, 5.4, 0.4]} p={[x, -5.8, 2.6]} c="#E3DCCB" />)}
        <B s={[10, 1.2, 0.1]} p={[0, -7, 2.8]} c="#8E8A86" />
        {/* columns and floors: the skeleton */}
        {[-3, -1, 1, 3].flatMap((x) => [-2.4, 0, 2.4].map((z) => <B key={`${x}${z}`} s={[0.3, 15.4, 0.3]} p={[x, 0, z]} c="#7D8FA6" />))}
        {[0, 2.2, 4.4, 6.6, 8.8, 11, 13.2].map((y) => <B key={`f${y}`} s={[6.3, 0.2, 5.1]} p={[0, y, 0]} c="#D6DCE3" />)}
        {[2.2, 4.4, 6.6, 8.8, 11, 13.2, 15.4].map((y) => <B key={`b${y}`} s={[3.2, 0.25, 0.25]} p={[-1.5, y - 0.25, 2.4]} c="#E8A33A" />)}
        <B s={[6.3, 0.25, 0.25]} p={[0, 15.15, 2.4]} c="#E8A33A" />
        {/* walls on the finished floors: back, both sides, and the front right half */}
        <B s={[6.2, 11, 0.2]} p={[0, 0.2, -2.4]} c="#F2EEE6" />
        {[-3, 3].map((x) => <B key={`w${x}`} s={[0.2, 11, 4.9]} p={[x, 0.2, 0]} c="#F2EEE6" />)}
        <B s={[3.1, 11, 0.2]} p={[1.5, 0.2, 2.4]} c="#F2EEE6" />
        {[1.2, 3.4, 5.6, 7.8, 10].flatMap((y) => [0.8, 2.2].map((x) => <B key={`g${x}${y}`} s={[0.9, 1, 0.06]} p={[x, y, 2.52]} c="#BCD7EE" />))}
        {[1.2, 3.4, 5.6, 7.8, 10].flatMap((y) => [-1.2, 1.2].map((z) => <B key={`gs${z}${y}`} s={[0.06, 1, 1.2]} p={[-3.12, y, z]} c="#BCD7EE" />))}
        {/* a few things inside the open floors */}
        <B s={[1.4, 0.6, 0.7]} p={[-1.8, 2.4, -1.4]} c="#6A9BD1" />
        <B s={[0.9, 0.8, 0.9]} p={[-1.2, 6.8, -1.2]} c="#E88B7A" />
        <B s={[1.2, 0.5, 0.6]} p={[-2, 9, -1.5]} c="#7ACB8C" />
      </>)}
      {/* a tower crane beside it: a concrete base, a lattice mast, and on top a jib that turns, with a
          trolley and hook, a short counter-jib with concrete counterweights, and the operator's cab */}
      {s('crane', [48.5, 0, 2.8], <>
        <B s={[3, 0.6, 3]} c="#B9B3A8" />
        {[[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]].map(([x, z]) => <B key={`${x}${z}`} s={[0.14, 19.4, 0.14]} p={[x, 0.6, z]} c="#F2B632" />)}
        {Array.from({ length: 12 }, (_, i) => [-0.6, 0.6].map((z) => (
          <group key={`${i}${z}`} position={[0, 0, z]}><Bar a={[-0.6, 0.6 + i * 1.6]} b={[0.6, 2.2 + i * 1.6]} r={0.04} c="#C98E12" /></group>
        )))}
        <group ref={slew} position={[0, 20, 0]}>
          <Cyl r={0.9} h={0.4} p={[0, 0, 0]} c="#3B4450" />
          {/* the peak and its ties to both arms */}
          <B s={[0.4, 3, 0.4]} p={[0, 0.4, 0]} c="#F2B632" />
          <Bar a={[0, 3.3]} b={[8, 1.3]} r={0.04} c="#6B7785" />
          <Bar a={[0, 3.3]} b={[-4.2, 1]} r={0.04} c="#6B7785" />
          {/* the long jib: a long triangle truss */}
          {[-0.35, 0.35].map((z) => <B key={z} s={[11, 0.12, 0.12]} p={[5.9, 0.4, z]} c="#F2B632" />)}
          <B s={[11, 0.12, 0.12]} p={[5.9, 1.3, 0]} c="#F2B632" />
          {Array.from({ length: 11 }, (_, i) => <Bar key={`j${i}`} a={[0.4 + i, 0.45]} b={[0.9 + i, 1.3]} r={0.035} c="#C98E12" />)}
          {/* the short counter-jib with its counterweights */}
          <B s={[4.6, 0.35, 1]} p={[-2.3, 0.4, 0]} c="#F2B632" />
          {[-2.9, -3.5, -4.1].map((x) => <B key={x} s={[0.55, 1.7, 1]} p={[x, -1.3, 0]} c="#B9B3A8" />)}
          {/* the cab, just under the jib */}
          <B s={[1.2, 1.2, 1.1]} p={[1.2, -0.9, 0.7]} c="#FFFFFF" />
          <B s={[0.06, 0.6, 0.8]} p={[1.83, -0.5, 0.7]} c="#9CC8E8" />
          {/* the trolley, the hook line, the hook and a load of steel beams */}
          <group ref={trolley} position={[6, 0.3, 0]}>
            <B s={[0.8, 0.3, 0.8]} p={[0, -0.2, 0]} c="#3B4450" />
            <mesh ref={rope} position={[0, -1.8, 0]}><boxGeometry args={[0.05, 1, 0.05]} /><meshStandardMaterial color="#2B2F36" /></mesh>
            <group ref={load} position={[0, -3.3, 0]}>
              <mesh position={[0, -0.25, 0]}><torusGeometry args={[0.2, 0.06, 10, 24]} /><meshStandardMaterial color="#E8A33A" /></mesh>
              {[-0.3, 0, 0.3].map((z) => <B key={z} s={[2.4, 0.22, 0.22]} p={[0, -0.9, z]} c="#7D8FA6" />)}
            </group>
          </group>
        </group>
      </>, false)}
      {!tour && <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} anchor={ANCHOR} follow={FOLLOW} named={named} ceiling={60} />}
    </>
  )
}

// The street's middle, so the reservoir and the bridge at the left end and the building site at the
// right end all fit on a wide screen.
const MID = 4

// The way the camera looks at the street, from the front and above.
const VIEW = new Vector3(0, 0.62, 0.86).normalize()

/** Keeps the whole street in view: a narrow screen moves the camera back. */
function Fit() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number; aspect: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360) * (size.width / size.height)
    // Show the whole street on a wide screen; on a tall phone show the middle, and two fingers slide.
    const d = (size.width < size.height ? 17 : 62) / tan
    camera.position.copy(new Vector3(MID, 1, -1).addScaledVector(VIEW, d))
  }, [camera, size.width, size.height])
  return null
}

type Controls = { target: Vector3; update: () => void }

/**
 * Flies the camera to the zone a child picked (家裡, 街上 …) so its things fill the picture, or back
 * to the whole street. With reduced motion it goes there at once. After that, a finger turns the view as before.
 */
function ZoneCamera({ zone, spots, still }: { zone: string | null; spots: Spots; still: boolean }) {
  const { camera, size } = useThree()
  const controls = useThree((st) => st.controls) as unknown as Controls | null
  const goal = useRef<{ target: Vector3; at: Vector3 } | null>(null)
  const first = useRef(true)
  useEffect(() => {
    // The first view is Fit's.
    if (first.current) { first.current = false; return }
    const cam = camera as typeof camera & { fov: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360)
    const aspect = size.width / size.height
    const ids: readonly string[] = TECH_ZONES.find((z) => z.id === zone)?.ids ?? []
    const box = new Box3()
    for (const id of ids) {
      const g = spots.current[id]
      if (!g) continue
      // Long things (the tracks, the tunnel, the hills round the reservoir) count only round the point the tour looks at.
      if (FOCUS[id] || ANCHOR[id]) {
        const p = g.localToWorld(new Vector3(...(FOCUS[id]?.[0] ?? ANCHOR[id])))
        box.expandByPoint(p.clone().addScalar(-3)).expandByPoint(p.clone().addScalar(3))
      } else box.union(new Box3().setFromObject(g))
    }
    // The whole street, as Fit shows it.
    const all = (size.width < size.height ? 17 : 62) / (tan * aspect)
    if (box.isEmpty()) {
      goal.current = { target: new Vector3(MID, 1, -1), at: new Vector3(MID, 1, -1).addScaledVector(VIEW, all) }
    } else {
      const c = box.getCenter(new Vector3()), s = box.getSize(new Vector3())
      // Far enough back for the zone's width and height, with room round it for the names; never so
      // close that a child loses sight of where the zone is on the street, nor further back than the whole street.
      const d = Math.min(all, Math.max(34, Math.max(s.x / (2 * tan * aspect), s.y / (2 * tan)) * 1.35 + s.z / 2))
      goal.current = { target: c, at: c.clone().addScaledVector(VIEW, d) }
    }
  }, [zone, camera, size.width, size.height, spots])
  useFrame((_, dt) => {
    const g = goal.current
    if (!g || !controls) return
    const k = still ? 1 : Math.min(1, dt * 3)
    camera.position.lerp(g.at, k)
    controls.target.lerp(g.target, k)
    controls.update()
    if (camera.position.distanceTo(g.at) < 0.05) goal.current = null
  })
  return null
}

/** ids: the shelf's topics that exist. Things on the street with no topic yet stay plain. */
export default function Street3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const spots = useRef<Record<string, Group | null>>({})
  const live = new Set(ids.filter((id) => id in NAMES.tech))
  // A phone gets the tour; a bigger screen gets the free street with bubbles.
  const phone = usePhone()
  const tour = useTour('tech', [...live])
  const swipe = useSwipe(tour.step)
  // The zone shown (家裡, 街上 …); null shows the whole street, every thing as a dot.
  const [zone, setZone] = useState<string | null>(null)
  const named = useMemo(() => new Set<string>(TECH_ZONES.find((z) => z.id === zone)?.ids ?? []), [zone])
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className={phone ? 'world-tour' : undefined}>
      <div className={phone ? 'street3d tour' : 'street3d'} role="group" {...(phone ? swipe : {})}
        aria-label={phone ? '3D 街道：滑一下看下一個 A 3D street: swipe to see the next thing' : '3D 街道：點東西打開主題 A 3D street: tap a thing to open its topic'}>
        <Canvas shadows="percentage" camera={{ position: [0, 30, 40], fov: 42 }} dpr={[1, 2]}>
          <TourCtx.Provider value={phone ? tour : null}>
            {!phone && <Fit />}
            <Glints world="tech" still={still} among={named.size ? named : null}>
              <World live={live} pins={pins} still={still} spots={spots} tour={phone} named={named} />
            </Glints>
            {phone ? <TourCamera spots={spots} ids={[...live]} at={tour.at} focus={FOCUS} still={still} onOrder={tour.setOrder} /> : (
              <OrbitControls makeDefault target={[MID, 1, -1]} enableDamping minDistance={18} maxDistance={140} screenSpacePanning={false}
                onChange={(e) => {
                  // Sliding stays on the street, and only as far as its ends; a zone may look a little up or down.
                  const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
                  if (t) t.set(Math.max(-36, Math.min(40, t.x)), Math.max(-8, Math.min(8, t.y)), Math.max(-8, Math.min(4, t.z)))
                }}
                minPolarAngle={0.55} maxPolarAngle={1.25} minAzimuthAngle={-0.8} maxAzimuthAngle={0.8} />
            )}
            {!phone && <ZoneCamera zone={zone} spots={spots} still={still} />}
          </TourCtx.Provider>
        </Canvas>
        {phone ? <TourSteps step={tour.step} /> : <>
          <div className="body-zones world-zones" role="group" aria-label="街道的區域 Parts of the street">
            {[{ id: null, name: ['全部', 'All'] }, ...TECH_ZONES].map((z) => (
              <button key={z.id ?? 'all'} type="button" aria-pressed={z.id === zone} onClick={() => setZone(z.id)}><b>{z.name[0]}</b><span>{z.name[1]}</span></button>
            ))}
          </div>
          <BubbleLinks live={live} pins={pins} names={NAMES.tech} />
          <WorldHint text="一指轉一轉，兩指滑動或縮放，點東西或泡泡 One finger turns, two fingers slide or zoom, tap a thing or a bubble" />
        </>}
      </div>
      {phone && <TourCard at={tour.at} order={tour.order} names={NAMES.tech} ready={tour.ready} />}
    </div>
  )
}

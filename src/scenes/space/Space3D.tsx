import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useMemo, useRef } from 'react'
import { AdditiveBlending, BufferAttribute, BufferGeometry, type Group, type Mesh, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { BubbleLinks, Bubbles, type Pins, Spot, type V3 } from '../world3d.tsx'

// 宇宙 shelf page: a solar system in 3D, not to scale. Each thing is a topic: the Sun, Mars,
// Saturn, the Moon, the space station, a rocket, a comet, a far star, the Moon's shadow (eclipse)
// and an astronaut eating by the station. The planets go round slowly; while a finger or the mouse
// is on the picture everything stops, so a small child can tap a bubble.

const names = NAMES.space

// [colour, radius, distance from the Sun, speed, start angle]. Sizes and distances are not to scale.
const PLANETS: [string, number, number, number, number][] = [
  ['#B5A99A', 0.6, 9, 1.6, 0.5], ['#E8C27A', 0.95, 13, 1.2, 2.4], ['#3F8EDB', 1.5, 20, 0.8, 1.2], ['#D9583B', 1, 27, 0.6, 3.6],
  ['#D8B48A', 3, 34, 0.32, 5.2], ['#E2C48B', 2.4, 42, 0.24, 0.3], ['#9FD8E0', 1.5, 49, 0.16, 4.2], ['#4B6FD6', 1.5, 55, 0.12, 2],
]
const EARTH = 2, MARS = 3, SATURN = 5
const SPEED = 0.1
// Bubbles of things that go round follow them; the Sun and the far star stand still.
const FOLLOW = new Set(['mars', 'saturn-rings', 'the-moon', 'space-station', 'space-food', 'rocket', 'comets', 'solar-eclipse'])
const LIFT: Record<string, number> = { 'solar-system': 1.2, 'the-moon': 0.4, 'space-station': 0.3, 'space-food': 0.3, rocket: 0.3, 'solar-eclipse': 0.2, stars: 1 }

const at = (r: number, a: number): V3 => [Math.cos(a) * r, 0, -Math.sin(a) * r]

function Ball({ r, c, glow = 0, children }: { r: number; c: string; glow?: number; children?: ReactNode }) {
  return (
    <mesh>
      <sphereGeometry args={[r, 32, 20]} />
      <meshStandardMaterial color={c} roughness={0.8} emissive={c} emissiveIntensity={glow} />
      {children}
    </mesh>
  )
}

function Orbit({ r }: { r: number }) {
  return (
    <mesh rotation-x={-Math.PI / 2}>
      <ringGeometry args={[r - 0.06, r + 0.06, 128]} />
      <meshBasicMaterial color="#6F84B8" transparent opacity={0.35} />
    </mesh>
  )
}

/** Many far stars as dots: the same on every visit. */
function StarField() {
  const geo = useMemo(() => {
    const p: number[] = []
    let s = 7
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < 900; i++) {
      const u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, r = 170 + rnd() * 40
      p.push(Math.sqrt(1 - u * u) * Math.cos(a) * r, u * r, Math.sqrt(1 - u * u) * Math.sin(a) * r)
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3))
    return g
  }, [])
  return <points geometry={geo}><pointsMaterial color="#FFFFFF" size={0.9} sizeAttenuation /></points>
}

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const planets = useRef<(Group | null)[]>([])
  const earth = useRef<Group>(null)
  const moon = useRef<Group>(null)
  const station = useRef<Group>(null)
  const rocket = useRef<Group>(null)
  const shadow = useRef<Group>(null)
  const comet = useRef<Group>(null)
  const star = useRef<Mesh>(null)
  // Time runs only while nobody is touching the picture; with reduced motion it stands still.
  const time = useRef(14)
  const v = useRef(new Vector3())
  const up = useRef(new Vector3(0, 1, 0))

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    PLANETS.forEach(([, , d, sp, a0], i) => planets.current[i]?.position.set(...at(d, a0 + t * sp * SPEED)))
    const e = planets.current[EARTH]?.position
    if (e && earth.current) earth.current.position.copy(e)
    // The Moon goes round the Earth; its shadow points away from the Sun. When the shadow
    // falls on the Earth, people there see a solar eclipse.
    moon.current?.position.set(...at(4.6, 0.8 + t * 0.9))
    if (moon.current && shadow.current) {
      const dir = moon.current.getWorldPosition(v.current).normalize()
      shadow.current.position.copy(moon.current.position).addScaledVector(dir, 2.6)
      shadow.current.quaternion.setFromUnitVectors(up.current, dir)
    }
    station.current?.position.set(...at(2.7, t * 2.2))
    // A rocket lifts off from the top of the Earth, flies up and away, then starts again.
    if (rocket.current) {
      const k = still ? 0.45 : (t * 0.18) % 1
      rocket.current.position.set(k * 1.5, 1.6 + k * 7, 0)
      rocket.current.scale.setScalar(k > 0.92 ? (1 - k) / 0.08 : 1)
    }
    // A comet on a long, tilted loop round the Sun; its tail always points away from the Sun.
    if (comet.current) {
      const a = 2.6 + t * 0.05
      comet.current.position.set(-14 + Math.cos(a) * 30, Math.sin(a) * 6, Math.sin(a) * 18)
      const away = v.current.copy(comet.current.position).normalize()
      comet.current.quaternion.setFromUnitVectors(up.current, away)
    }
    if (star.current) star.current.scale.setScalar(1 + (still ? 0 : Math.sin(t * 3) * 0.12))
  })

  const s = (id: string, where: V3, children: ReactNode) => (
    <Spot id={id} live={live.has(id)} at={where} spots={spots}>{children}</Spot>
  )

  return (
    <>
      <color attach="background" args={['#0B1430']} />
      <ambientLight intensity={0.8} />
      <pointLight position={[0, 0, 0]} intensity={45} decay={1} distance={0} color="#FFF4D6" />
      <StarField />

      {s('solar-system', [0, 0, 0], <>
        <mesh><sphereGeometry args={[5, 48, 32]} /><meshBasicMaterial color="#FFD43B" toneMapped={false} /></mesh>
        {([[5.7, 0.55], [6.8, 0.25]] as const).map(([r, o]) => (
          <mesh key={r}><sphereGeometry args={[r, 48, 32]} /><meshBasicMaterial color="#FFB400" transparent opacity={o} blending={AdditiveBlending} toneMapped={false} depthWrite={false} /></mesh>
        ))}
      </>)}
      {PLANETS.map(([, , d]) => <Orbit key={d} r={d} />)}

      {/* the planets: Mars and Saturn are their own topics */}
      {PLANETS.map(([c, r], i) => {
        const ball = (
          <group ref={(g) => { planets.current[i] = g }}>
            <Ball r={r} c={c} glow={0.3} />
            {i === SATURN && (
              <mesh rotation-x={-Math.PI / 2 + 0.45}>
                <ringGeometry args={[r * 1.35, r * 2.2, 64]} />
                <meshStandardMaterial color="#E9D7A8" side={2} transparent opacity={0.85} />
              </mesh>
            )}
          </group>
        )
        if (i === MARS) return <group key={c}>{s('mars', [0, 0, 0], ball)}</group>
        if (i === SATURN) return <group key={c}>{s('saturn-rings', [0, 0, 0], ball)}</group>
        return <group key={c}>{ball}</group>
      })}

      {/* the Earth's neighbourhood, which moves with the Earth */}
      <group ref={earth}>
        <mesh rotation-x={-Math.PI / 2}><ringGeometry args={[4.55, 4.65, 64]} /><meshBasicMaterial color="#8FA3CF" transparent opacity={0.3} /></mesh>
        {s('the-moon', [0, 0, 0], <group ref={moon}><Ball r={0.55} c="#D8D8D8" /></group>)}
        {s('solar-eclipse', [0, 0, 0], (
          <group ref={shadow}>
            <mesh position={[0, 0, 0]}><coneGeometry args={[0.55, 5.2, 24, 1, true]} /><meshBasicMaterial color="#1B2238" transparent opacity={0.55} side={2} /></mesh>
          </group>
        ))}
        {s('space-station', [0, 0, 0], (
          <group ref={station}>
            <mesh><boxGeometry args={[0.7, 0.22, 0.22]} /><meshStandardMaterial color="#E9EDF3" /></mesh>
            {[-0.55, 0.55].map((x) => <mesh key={x} position={[x, 0, 0]}><boxGeometry args={[0.25, 0.04, 0.9]} /><meshStandardMaterial color="#2457C5" emissive="#2457C5" emissiveIntensity={0.3} /></mesh>)}
          </group>
        ))}
        {s('space-food', [0, 0, 0], (
          <group>
            <SpaceFood station={station} />
          </group>
        ))}
        {s('rocket', [0, 0, 0], (
          <group ref={rocket}>
            <mesh><cylinderGeometry args={[0.22, 0.22, 1, 16]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
            <mesh position={[0, 0.7, 0]}><coneGeometry args={[0.22, 0.4, 16]} /><meshStandardMaterial color="#E6261F" /></mesh>
            <mesh position={[0, -0.75, 0]} rotation-x={Math.PI}><coneGeometry args={[0.16, 0.6, 12]} /><meshBasicMaterial color="#FFB400" /></mesh>
          </group>
        ))}
      </group>

      {s('comets', [0, 0, 0], (
        <group ref={comet}>
          <mesh><sphereGeometry args={[0.8, 20, 14]} /><meshStandardMaterial color="#E8F4FF" emissive="#BFE3FF" emissiveIntensity={0.8} /></mesh>
          <mesh position={[0, 4.2, 0]}><coneGeometry args={[0.9, 7.5, 20, 1, true]} /><meshBasicMaterial color="#BFE3FF" transparent opacity={0.35} side={2} /></mesh>
        </group>
      ))}

      {/* one bright far star, twinkling */}
      {s('stars', [40, 5, -42], (
        <mesh ref={star}>
          {/* a four-pointed twinkle: two long diamonds across each other */}
          {[0, Math.PI / 2].map((z) => (
            <mesh key={z} rotation-z={z} scale={[0.35, 1.7, 0.35]}><octahedronGeometry args={[1.6, 0]} /><meshBasicMaterial color="#FFF6A0" toneMapped={false} /></mesh>
          ))}
          <mesh><sphereGeometry args={[0.7, 16, 12]} /><meshBasicMaterial color="#FFFFFF" toneMapped={false} /></mesh>
        </mesh>
      ))}

      <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} follow={FOLLOW} />
    </>
  )
}

/** The astronaut floats a little behind the station and goes round the Earth with it. */
function SpaceFood({ station }: { station: RefObject<Group | null> }) {
  const g = useRef<Group>(null)
  useFrame(() => {
    if (g.current && station.current) g.current.position.copy(station.current.position).add(new Vector3(0.9, -0.6, 0.6))
  })
  return (
    <group ref={g}>
      <mesh><capsuleGeometry args={[0.2, 0.3, 4, 10]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
      <mesh position={[0, 0.38, 0]}><sphereGeometry args={[0.2, 14, 10]} /><meshStandardMaterial color="#FFB400" /></mesh>
      <mesh position={[0.28, 0.05, 0]}><boxGeometry args={[0.18, 0.24, 0.06]} /><meshStandardMaterial color="#E6261F" /></mesh>
    </group>
  )
}

/** Keeps the whole solar system in view; a tall phone shows the middle, and two fingers slide or zoom. */
function Fit() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360) * (size.width / size.height)
    const d = (size.width < size.height ? 30 : 60) / tan
    camera.position.copy(new Vector3(0, 0.62, 0.78).normalize().multiplyScalar(d))
    camera.lookAt(0, 0, 0)
  }, [camera, size.width, size.height])
  return null
}

/** ids: the shelf's topics that exist. */
export default function Space3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const held = useRef(false)
  const letGo = useRef(0)
  const live = new Set(ids.filter((id) => id in names))
  useEffect(() => () => { document.body.style.cursor = ''; clearTimeout(letGo.current) }, [])
  // A mouse over the picture, or a finger on it (and for a few seconds after), stops the planets.
  const hold = (on: boolean, wait = 0) => {
    clearTimeout(letGo.current)
    if (on) held.current = true
    else letGo.current = window.setTimeout(() => { held.current = false }, wait)
  }
  return (
    <div className="street3d world-space" role="group" aria-label="3D 太陽系：點星球打開主題 A 3D solar system: tap a thing to open its topic"
      onPointerEnter={(e) => e.pointerType === 'mouse' && hold(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && hold(false)}
      onPointerDown={() => hold(true)}
      onPointerUp={(e) => e.pointerType !== 'mouse' && hold(false, 6000)}>
      <Canvas camera={{ position: [0, 50, 60], fov: 42, far: 600 }} dpr={[1, 2]}>
        <Fit />
        <World live={live} pins={pins} still={still} held={held} />
        <OrbitControls target={[0, 0, 0]} enableDamping minDistance={14} maxDistance={170} screenSpacePanning={false}
          onChange={(e) => {
            // Sliding stays near the Sun.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-40, Math.min(40, t.x)), 0, Math.max(-40, Math.min(40, t.z)))
          }}
          minPolarAngle={0.2} maxPolarAngle={1.45} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <p className="scene-hint">一指轉，兩指滑或縮放，點星球或泡泡；手放上去星球會停。不照比例 One finger turns, two slide or zoom. Touch it and the planets stop. Not to scale</p>
    </div>
  )
}

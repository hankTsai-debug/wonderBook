import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useMemo, useRef } from 'react'
import { AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, type Group, type Mesh, SRGBColorSpace, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { BubbleLinks, Bubbles, type Pins, Point, Rod, Spot, useHold, type V3, Glints } from '../world3d.tsx'
import WorldHint from '../WorldHint.tsx'

// 宇宙 shelf page: a solar system in 3D, not to scale. Each thing is a topic: the Sun, Mars, Saturn, the Moon,
// the space station, a rocket, a comet, a far star, the Moon's shadow (eclipse), the Webb space telescope,
// the round Earth itself (地球是圓的) and Europa, Jupiter's icy moon, for the search for life out there (外星生命).
// The topics inside the station (space food, sleeping, ...) are on the station's page, not here. The planets
// go round slowly; while a finger or the mouse is on the picture everything stops, so a small child can tap a
// bubble.

const names = NAMES.space

// [colour, radius, distance from the Sun, speed, start angle]. Sizes and distances are not to scale.
const PLANETS: [string, number, number, number, number][] = [
  ['#B5A99A', 0.6, 9, 1.6, 0.5], ['#E8C27A', 0.95, 13, 1.2, 2.4], ['#3F8EDB', 1.5, 20, 0.8, 1.2], ['#D9583B', 1, 27, 0.6, 3.6],
  ['#D8B48A', 3, 34, 0.32, 5.2], ['#E2C48B', 2.4, 42, 0.24, 0.3], ['#9FD8E0', 1.5, 49, 0.16, 4.2], ['#4B6FD6', 1.5, 55, 0.12, 2],
]
const EARTH = 2, MARS = 3, JUPITER = 4, SATURN = 5
const SPEED = 0.1
// Bubbles of things that go round follow them; the Sun and the far star stand still.
const FOLLOW = new Set(['alien-life', 'round-earth', 'mars', 'saturn-rings', 'the-moon', 'space-station', 'rocket', 'comets', 'solar-eclipse', 'space-telescopes'])
// Webb's bubble follows it, like Mars's (Hank's F2-A, 2026-12-29): a fixed place would sit on the Sun.
const LIFT: Record<string, number> = { 'solar-system': 1.2, stars: 1 }
// Four small things go round the small Earth. Their bubbles sit in a fixed ring round the Earth (px
// from its middle, to each bubble's arrow), and a thin line joins each bubble to its thing, so the
// bubbles do not jump about as the Moon and the station go round, and do not cover them.
const FAN: Record<string, [number, number]> = {
  rocket: [0, -78], 'the-moon': [-122, -28], 'space-station': [122, -28], 'solar-eclipse': [-112, 92],
  // the Earth itself: its spot sits at its middle too. Straight below the Earth, between the eclipse's name
  // and the Sun's; up and to the right it pushed the names round the Earth about (smoke test).
  'round-earth': [8, 104],
}
// Their spots sit at the Earth's middle, so this is the Earth's middle.
const ANCHOR = Object.fromEntries(Object.keys(FAN).map((id) => [id, [0, 0, 0] as V3]))

const at = (r: number, a: number): V3 => [Math.cos(a) * r, 0, -Math.sin(a) * r]

// What each planet's surface looks like, painted once on a small canvas. Not real maps: just enough
// for a child to tell them apart (Jupiter's stripes and red spot, Mars's dark patches and ice cap...).
type Look = 'rocky' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'moon' | 'sun' | 'europa'
const LOOKS: Look[] = ['rocky', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']

function paint(look: Look, base: string) {
  const W = 512, H = 256
  const cv = document.createElement('canvas')
  cv.width = W
  cv.height = H
  const g = cv.getContext('2d')!
  let seed = look.length * 977
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  g.fillStyle = base
  g.fillRect(0, 0, W, H)
  const blob = (x: number, y: number, rx: number, ry: number, c: string, a = 1) => {
    g.globalAlpha = a
    g.fillStyle = c
    for (const dx of [-W, 0, W]) { g.beginPath(); g.ellipse(x + dx, y, rx, ry, 0, 0, Math.PI * 2); g.fill() }
    g.globalAlpha = 1
  }
  const bands = (cs: string[], wobble: number) => {
    let y = 0
    while (y < H) {
      const h = 6 + rnd() * 22
      g.fillStyle = cs[Math.floor(rnd() * cs.length)]
      g.beginPath()
      g.moveTo(0, y)
      for (let x = 0; x <= W; x += 16) g.lineTo(x, y + Math.sin(x / 40 + y) * wobble)
      for (let x = W; x >= 0; x -= 16) g.lineTo(x, y + h + Math.sin(x / 40 + y + 1) * wobble)
      g.fill()
      y += h
    }
  }
  const craters = (n: number, dark: string, light: string) => {
    for (let i = 0; i < n; i++) {
      const x = rnd() * W, y = 20 + rnd() * (H - 40), r = 3 + rnd() * 12
      blob(x + 1.5, y + 1.5, r, r * 0.9, light, 0.6)
      blob(x, y, r, r * 0.9, dark, 0.7)
    }
  }
  if (look === 'sun') {
    for (let i = 0; i < 400; i++) blob(rnd() * W, rnd() * H, 4 + rnd() * 10, 3 + rnd() * 6, rnd() > 0.5 ? '#FFE680' : '#FF9F1C', 0.35)
    for (let i = 0; i < 4; i++) blob(rnd() * W, H / 2 + (rnd() - 0.5) * 80, 5, 4, '#B8560F', 0.8)
  }
  if (look === 'rocky' || look === 'moon') {
    for (let i = 0; i < 12; i++) blob(rnd() * W, rnd() * H, 30 + rnd() * 50, 20 + rnd() * 30, '#8E867C', 0.35)
    craters(look === 'moon' ? 40 : 60, '#7F786F', '#E3DDD3')
  }
  if (look === 'venus') { bands(['#E8C27A', '#F2D59B', '#D9AE63'], 8) }
  if (look === 'earth') {
    for (let i = 0; i < 14; i++) blob(rnd() * W, 50 + rnd() * (H - 100), 20 + rnd() * 40, 12 + rnd() * 26, i % 4 ? '#5DA855' : '#C9A866')
    g.fillStyle = '#FFFFFF'
    g.fillRect(0, 0, W, 16)
    g.fillRect(0, H - 20, W, 20)
    for (let i = 0; i < 30; i++) blob(rnd() * W, rnd() * H, 18 + rnd() * 30, 4 + rnd() * 6, '#FFFFFF', 0.6)
  }
  if (look === 'mars') {
    for (let i = 0; i < 16; i++) blob(rnd() * W, 40 + rnd() * (H - 80), 20 + rnd() * 50, 8 + rnd() * 20, '#9C3B26', 0.6)
    g.fillStyle = '#FFFFFF'
    g.fillRect(0, 0, W, 14)
    blob(W * 0.6, H * 0.45, 70, 5, '#7A2A1A', 0.8)
  }
  if (look === 'jupiter') {
    bands(['#D8B48A', '#C49A6C', '#EAD7B7', '#B07F56', '#F3E6CF'], 3)
    blob(W * 0.3, H * 0.66, 34, 16, '#C0533A')
    blob(W * 0.3, H * 0.66, 24, 10, '#D9744F')
  }
  if (look === 'europa') {
    // pale ice criss-crossed with long reddish-brown cracks
    g.strokeStyle = '#A9765A'
    g.lineWidth = 3
    for (let i = 0; i < 22; i++) {
      const x = rnd() * W, y = rnd() * H
      g.beginPath()
      g.moveTo(x, y)
      g.quadraticCurveTo(x + (rnd() - 0.5) * 200, y + (rnd() - 0.5) * 80, x + (rnd() - 0.5) * 300, y + (rnd() - 0.5) * 120)
      g.stroke()
    }
  }
  if (look === 'saturn') bands(['#E2C48B', '#D6B577', '#EDD8A8', '#C9A465'], 2)
  if (look === 'uranus') bands(['#9FD8E0', '#A9DFE6', '#93CFD8'], 1)
  if (look === 'neptune') { bands(['#4B6FD6', '#3F62C8', '#5A7EE0'], 3); blob(W * 0.55, H * 0.6, 24, 12, '#26408F') }
  const t = new CanvasTexture(cv)
  t.colorSpace = SRGBColorSpace
  return t
}

function Ball({ r, c, glow = 0, look, children }: { r: number; c: string; glow?: number; look?: Look; children?: ReactNode }) {
  const map = useMemo(() => (look ? paint(look, c) : null), [look, c])
  return (
    <mesh>
      <sphereGeometry args={[r, 64, 40]} />
      <meshStandardMaterial color={map ? '#FFFFFF' : c} map={map} roughness={0.8} emissive={c} emissiveIntensity={glow * (map ? 0.5 : 1)} />
      {children}
    </mesh>
  )
}

function Orbit({ r }: { r: number }) {
  return (
    <mesh rotation-x={-Math.PI / 2}>
      <ringGeometry args={[r - 0.06, r + 0.06, 256]} />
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

/** The Sun: a bright ball with brighter and darker patches on its face. */
function Sun() {
  const map = useMemo(() => paint('sun', '#FFC531'), [])
  return <mesh><sphereGeometry args={[5, 96, 64]} /><meshBasicMaterial map={map} toneMapped={false} /></mesh>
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
  const webb = useRef<Group>(null)
  const europa = useRef<Group>(null)
  const earthBall = useRef<Group>(null)
  const star = useRef<Mesh>(null)
  // Time runs only while nobody is touching the picture; with reduced motion it stands still.
  const time = useRef(14)
  const v = useRef(new Vector3())
  const up = useRef(new Vector3(0, 1, 0))

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    PLANETS.forEach(([, , d, sp, a0], i) => {
      planets.current[i]?.position.set(...at(d, a0 + t * sp * SPEED))
      // each planet also turns slowly on its own axis
      const ball = planets.current[i]?.children[0]
      if (ball) ball.rotation.y = t * 0.3
    })
    // Europa goes round Jupiter; the Earth turns on its own axis.
    europa.current?.position.set(...at(4.6, 1 + t * 0.4))
    if (earthBall.current) earthBall.current.rotation.y = t * 0.3
    const e = planets.current[EARTH]?.position
    if (e && earth.current) earth.current.position.copy(e)
    // The Moon goes round the Earth; its shadow points away from the Sun. When the shadow
    // falls on the Earth, people there see a solar eclipse. The Moon and the space station go
    // round slowly (one turn in about 21 s and 10 s), so a small child can catch them with a finger.
    moon.current?.position.set(...at(4.6, 0.8 + t * 0.3))
    if (moon.current && shadow.current) {
      const dir = moon.current.getWorldPosition(v.current).normalize()
      shadow.current.position.copy(moon.current.position).addScaledVector(dir, 2.6)
      shadow.current.quaternion.setFromUnitVectors(up.current, dir)
    }
    station.current?.position.set(...at(2.7, t * 0.62))
    // Webb stays on the Earth's far side from the Sun, outside the Moon's path.
    if (e && webb.current) {
      webb.current.position.copy(v.current.copy(e).normalize().multiplyScalar(6.4))
      // its sunshield faces the Sun, so the gold mirror looks away from it, tipped up towards the camera
      webb.current.lookAt(0, 0, 0)
    }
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
        <Sun />
        {([[5.7, 0.55], [6.8, 0.25]] as const).map(([r, o]) => (
          <mesh key={r}><sphereGeometry args={[r, 96, 64]} /><meshBasicMaterial color="#FFB400" transparent opacity={o} blending={AdditiveBlending} toneMapped={false} depthWrite={false} /></mesh>
        ))}
      </>)}
      {PLANETS.map(([, , d]) => <Orbit key={d} r={d} />)}

      {/* the planets: Mars and Saturn are their own topics */}
      {PLANETS.map(([c, r], i) => {
        const ball = (
          <group ref={(g) => { planets.current[i] = g }}>
            {/* The Earth's ball is drawn in its neighbourhood below, as its own topic. */}
            {i !== EARTH && <Ball r={r} c={c} glow={0.3} look={LOOKS[i]} />}
            {/* Europa, Jupiter's icy moon, where an ocean may lie under the ice */}
            {i === JUPITER && s('alien-life', [0, 0, 0], <group ref={europa}><Ball r={0.6} c="#EDE6D6" glow={0.2} look="europa" /></group>)}
            {/* Saturn's rings: three bands, with a dark gap between the two bright ones */}
            {i === SATURN && ([[1.3, 1.55, '#C9B48A', 0.5], [1.58, 1.9, '#EBDDB5', 0.9], [1.97, 2.25, '#D9C69C', 0.75]] as const).map(([a, b, rc, o]) => (
              <mesh key={a} rotation-x={-Math.PI / 2 + 0.45}>
                <ringGeometry args={[r * a, r * b, 128]} />
                <meshStandardMaterial color={rc} side={2} transparent opacity={o} />
              </mesh>
            ))}
          </group>
        )
        if (i === MARS) return <group key={c}>{s('mars', [0, 0, 0], ball)}</group>
        if (i === SATURN) return <group key={c}>{s('saturn-rings', [0, 0, 0], ball)}</group>
        return <group key={c}>{ball}</group>
      })}

      {/* the Earth's neighbourhood, which moves with the Earth */}
      <group ref={earth}>
        {s('round-earth', [0, 0, 0], <group ref={earthBall}><Ball r={PLANETS[EARTH][1]} c={PLANETS[EARTH][0]} glow={0.3} look="earth" /></group>)}
        <mesh rotation-x={-Math.PI / 2}><ringGeometry args={[4.55, 4.65, 128]} /><meshBasicMaterial color="#8FA3CF" transparent opacity={0.3} /></mesh>
        {s('the-moon', [0, 0, 0], <group ref={moon}><Ball r={0.55} c="#D8D8D8" look="moon" /></group>)}
        {s('solar-eclipse', [0, 0, 0], (
          <group ref={shadow}>
            <mesh position={[0, 0, 0]}><coneGeometry args={[0.55, 5.2, 48, 1, true]} /><meshBasicMaterial color="#1B2238" transparent opacity={0.55} side={2} /></mesh>
          </group>
        ))}
        {s('space-station', [0, 0, 0], (
          <group ref={station}>
            {/* a long truss, white modules across it, and four pairs of gold-edged solar wings */}
            <mesh><boxGeometry args={[1.6, 0.05, 0.05]} /><meshStandardMaterial color="#C9CED6" /></mesh>
            <mesh rotation-x={Math.PI / 2}><cylinderGeometry args={[0.08, 0.08, 0.7, 20]} /><meshStandardMaterial color="#F2F5F8" /></mesh>
            <mesh position={[0, 0, 0.42]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.07, 0.07, 0.3, 20]} /><meshStandardMaterial color="#E9EDF3" /></mesh>
            <mesh position={[0.15, 0, -0.2]}><cylinderGeometry args={[0.06, 0.06, 0.2, 20]} /><meshStandardMaterial color="#E9EDF3" /></mesh>
            {[-0.8, -0.6, 0.6, 0.8].flatMap((x) => [1, -1].map((side) => (
              <group key={`${x}${side}`} position={[x, 0, side * 0.36]}>
                <mesh><boxGeometry args={[0.16, 0.015, 0.6]} /><meshStandardMaterial color="#2457C5" emissive="#2457C5" emissiveIntensity={0.3} /></mesh>
                <mesh><boxGeometry args={[0.17, 0.016, 0.02]} /><meshStandardMaterial color="#E0B04F" /></mesh>
              </group>
            )))}
            {[-0.3, 0.3].map((x) => <mesh key={x} position={[x, 0.15, 0]}><boxGeometry args={[0.12, 0.25, 0.01]} /><meshStandardMaterial color="#F2F5F8" /></mesh>)}
          </group>
        ))}
        {s('space-telescopes', [0, 0, 0], (
          <group ref={webb}><group scale={2} rotation-x={-Math.PI / 2 + 0.6}>
            {/* Webb: a flat silver-purple sunshield, and a gold mirror of hexagons standing on it */}
            <mesh rotation-x={-Math.PI / 2} scale={[1, 0.62, 1]}><circleGeometry args={[0.75, 6]} /><meshStandardMaterial color="#C7B8E8" side={2} /></mesh>
            <group position={[0, 0.42, -0.1]} rotation-x={-0.35}>
              {[[0, 0], [0.19, 0.11], [-0.19, 0.11], [0.19, -0.11], [-0.19, -0.11], [0, 0.22], [0, -0.22]].map(([x, y]) => (
                <mesh key={`${x}${y}`} position={[x, y, 0]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.11, 0.11, 0.03, 6]} /><meshStandardMaterial color="#F2C14E" emissive="#B8860B" emissiveIntensity={0.3} metalness={0.4} roughness={0.35} /></mesh>
              ))}
            </group>
          </group></group>
        ))}
        {s('rocket', [0, 0, 0], (
          <group ref={rocket}>
            <Rod p={[0, 0, 0]} h={1} r={0.22} c="#FFFFFF" />
            <Rod p={[0, 0.3, 0]} h={0.1} r={0.225} c="#E6261F" />
            <Point p={[0, 0.7, 0]} h={0.4} r={0.22} c="#E6261F" />
            <mesh position={[0, 0.12, 0.2]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.07, 0.07, 0.04, 20]} /><meshStandardMaterial color="#5FB4FF" emissive="#5FB4FF" emissiveIntensity={0.4} /></mesh>
            {[0, 1, 2].map((i) => (
              <group key={i} rotation-y={(i / 3) * Math.PI * 2}>
                <mesh position={[0.28, -0.38, 0]} rotation-z={-0.3}><boxGeometry args={[0.18, 0.32, 0.03]} /><meshStandardMaterial color="#E6261F" /></mesh>
              </group>
            ))}
            <Rod p={[0, -0.58, 0]} h={0.18} r={0.12} r2={0.18} c="#3B4450" />
            <mesh position={[0, -0.95, 0]} rotation-x={Math.PI}><coneGeometry args={[0.17, 0.65, 24]} /><meshBasicMaterial color="#FF7A1A" toneMapped={false} /></mesh>
            <mesh position={[0, -0.85, 0]} rotation-x={Math.PI}><coneGeometry args={[0.09, 0.42, 20]} /><meshBasicMaterial color="#FFF2A8" toneMapped={false} /></mesh>
          </group>
        ))}
      </group>

      {s('comets', [0, 0, 0], (
        <group ref={comet}>
          {/* a dirty-ice nucleus in a glowing cloud, a wide dust tail and a thin blue gas tail */}
          <mesh><dodecahedronGeometry args={[0.6, 1]} /><meshStandardMaterial color="#B8B2A8" flatShading /></mesh>
          <mesh><sphereGeometry args={[1.1, 32, 24]} /><meshBasicMaterial color="#DDF0FF" transparent opacity={0.35} blending={AdditiveBlending} depthWrite={false} /></mesh>
          <mesh position={[0.5, 4.2, 0]} rotation-z={-0.12}><coneGeometry args={[1.3, 7.5, 40, 1, true]} /><meshBasicMaterial color="#FFF2D0" transparent opacity={0.28} side={2} blending={AdditiveBlending} depthWrite={false} /></mesh>
          <mesh position={[0, 5, 0]}><coneGeometry args={[0.35, 9, 24, 1, true]} /><meshBasicMaterial color="#7FC8FF" transparent opacity={0.5} side={2} blending={AdditiveBlending} depthWrite={false} /></mesh>
        </group>
      ))}

      {/* one bright far star, twinkling */}
      {s('stars', [40, 5, -42], (
        <mesh ref={star}>
          {/* a four-pointed twinkle: two long diamonds across each other */}
          {[0, Math.PI / 2].map((z) => (
            <mesh key={z} rotation-z={z} scale={[0.35, 1.7, 0.35]}><octahedronGeometry args={[1.6, 0]} /><meshBasicMaterial color="#FFF6A0" toneMapped={false} /></mesh>
          ))}
          <mesh><sphereGeometry args={[0.7, 32, 24]} /><meshBasicMaterial color="#FFFFFF" toneMapped={false} /></mesh>
        </mesh>
      ))}

      <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} anchor={ANCHOR} follow={FOLLOW} fan={FAN} small={FOLLOW} />
    </>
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
  const { held, props } = useHold()
  const live = new Set(ids.filter((id) => id in names))
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className="street3d world-space" role="group" aria-label="3D 太陽系：點星球打開主題 A 3D solar system: tap a thing to open its topic" {...props}>
      <Canvas camera={{ position: [0, 50, 60], fov: 42, far: 600 }} dpr={[1, 2]}>
        <Fit />
        <Glints world="space" still={still}>
          <World live={live} pins={pins} still={still} held={held} />
        </Glints>
        <OrbitControls target={[0, 0, 0]} enableDamping minDistance={14} maxDistance={170} screenSpacePanning={false}
          onChange={(e) => {
            // Sliding stays near the Sun.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-40, Math.min(40, t.x)), 0, Math.max(-40, Math.min(40, t.z)))
          }}
          minPolarAngle={0.2} maxPolarAngle={1.45} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <WorldHint text="一指轉，兩指滑或縮放，點星球或泡泡；手放上去星球會停。不照比例 One finger turns, two slide or zoom. Touch it and the planets stop. Not to scale" />
      <p className="scene-hint">不照比例 Not to scale</p>
    </div>
  )
}

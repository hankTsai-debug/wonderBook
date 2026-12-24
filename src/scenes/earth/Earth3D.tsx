import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useMemo, useRef } from 'react'
import { CanvasTexture, type Group, type Mesh, Quaternion, RepeatWrapping, SphereGeometry, SRGBColorSpace, Vector3 } from 'three'
import land from 'world-atlas/land-110m.json'
import { NAMES } from '../worldNames.ts'
import { BubbleLinks, Bubbles, type Pins, Spot, useHold, Glints } from '../world3d.tsx'
import WorldHint from '../WorldHint.tsx'

// 地球 shelf page: a globe that turns slowly, with one slice cut out over the Pacific to show the
// layers inside. Each thing is a topic: the two poles, the oceans and continents, high mountains,
// a volcano in northern Taiwan, an earthquake where plates meet near Japan, a river, a glacier,
// the Sahara, the rocks of the crust and the core. A finger or the mouse on the picture stops the
// globe, so a small child can tap a bubble. The land shapes are Natural Earth's (public domain),
// from the world-atlas package.

const names = NAMES.earth
const R = 8
const SPIN = 0.05
// The slice cut out of the globe, between these two longitudes, over the empty middle of the Pacific.
const CUT: [number, number] = [-165, -115]
const phi = (lon: number) => ((lon + 180) / 360) * Math.PI * 2
/** A point on (or above) the globe at a latitude and longitude, in the globe's own space. */
const pos = (lat: number, lon: number, r = R): Vector3 => {
  const la = (lat * Math.PI) / 180, f = phi(lon)
  return new Vector3(-Math.cos(f) * Math.cos(la) * r, Math.sin(la) * r, Math.sin(f) * Math.cos(la) * r)
}

// ---- the map painted on the globe ----

type Topo = { transform: { scale: [number, number]; translate: [number, number] }; arcs: [number, number][][]; objects: { land: { geometries: { arcs: number[][][] }[] } } }

/** Land outlines from the TopoJSON file, as rings of [longitude, latitude]. */
function landRings(t: Topo): [number, number][][] {
  const [sx, sy] = t.transform.scale, [tx, ty] = t.transform.translate
  const arc = (i: number) => {
    let x = 0, y = 0
    const pts = t.arcs[i < 0 ? ~i : i].map(([dx, dy]) => { x += dx; y += dy; return [x * sx + tx, y * sy + ty] as [number, number] })
    return i < 0 ? pts.reverse() : pts
  }
  return t.objects.land.geometries.flatMap((g) => g.arcs.flatMap((poly) => poly.map((ring) => ring.flatMap((i, k) => (k ? arc(i).slice(1) : arc(i))))))
}

function mapTexture() {
  const W = 4096, H = 2048
  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const g = c.getContext('2d')!
  const xy = (lon: number, lat: number): [number, number] => [((lon + 180) / 360) * W, ((90 - lat) / 180) * H]
  // Land: each ring is unwrapped so it never jumps across the map, then drawn three times so the
  // parts that cross the date line show on both edges. Antarctica goes all the way round; it is
  // closed along the bottom of the map.
  g.fillStyle = '#6DB56F'
  for (const ring of landRings(land as unknown as Topo)) {
    const pts: [number, number][] = []
    for (const [lon, lat] of ring) {
      let l = lon
      const prev = pts[pts.length - 1]
      if (prev) while (l - prev[0] > 180) l -= 360
      if (prev) while (prev[0] - l > 180) l += 360
      pts.push([l, lat])
    }
    const span = Math.max(...pts.map((p) => p[0])) - Math.min(...pts.map((p) => p[0]))
    if (span > 300) pts.push([pts[pts.length - 1][0], -90], [pts[0][0], -90])
    for (const shift of [-360, 0, 360]) {
      g.beginPath()
      pts.forEach(([lon, lat], k) => g[k ? 'lineTo' : 'moveTo'](...xy(lon + shift, lat)))
      g.closePath()
      g.fill()
    }
  }
  // Paint on the land only: the desert, the high mountains, ice near the poles, two great rivers.
  g.globalCompositeOperation = 'source-atop'
  g.fillStyle = '#E3C27A'
  g.beginPath(); g.ellipse(...xy(13, 22), (24 / 360) * W, (8 / 180) * H, 0, 0, Math.PI * 2); g.fill()
  g.beginPath(); g.ellipse(...xy(45, 23), (8 / 360) * W, (6 / 180) * H, 0, 0, Math.PI * 2); g.fill()
  const line = (pts: [number, number][], w: number, col: string) => {
    g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'
    g.beginPath(); pts.forEach(([lon, lat], k) => g[k ? 'lineTo' : 'moveTo'](...xy(lon, lat))); g.stroke()
  }
  line([[72, 35], [78, 33], [84, 29.5], [90, 28], [96, 28.5]], 52, '#9C7A5B')
  line([[-74, -50], [-71, -35], [-69, -22], [-72, -12], [-78, -2], [-75, 7]], 32, '#9C7A5B')
  line([[-128, 58], [-118, 50], [-112, 43], [-107, 37], [-106, 32]], 32, '#9C7A5B')
  g.fillStyle = '#FFFFFF'
  g.fillRect(0, 0, W, ((90 - 70) / 180) * H)
  g.fillRect(0, ((90 + 62) / 180) * H, W, H)
  g.beginPath(); g.ellipse(...xy(-41, 74), (16 / 360) * W, (9 / 180) * H, 0, 0, Math.PI * 2); g.fill()
  line([[-50, -0.5], [-55, -2], [-60, -3.2], [-65, -3.5], [-70, -4], [-73, -4.5]], 12, '#2F8FE0')
  line([[31, 31], [31.2, 27], [32.5, 24], [33, 20], [32.5, 15.6], [32.5, 12], [31, 8], [32, 4], [33, 1]], 10, '#2F8FE0')
  // The sea under the land, and sea ice round the North Pole.
  g.globalCompositeOperation = 'destination-over'
  g.fillStyle = '#EAF6FF'
  g.fillRect(0, 0, W, ((90 - 80) / 180) * H)
  g.fillStyle = '#3F8EDB'
  g.fillRect(0, 0, W, H)
  const tex = new CanvasTexture(c)
  tex.colorSpace = SRGBColorSpace
  tex.anisotropy = 8
  tex.wrapS = RepeatWrapping
  return tex
}

/**
 * The globe with the slice cut out. A part-sphere spreads the whole map over the part that is left,
 * so each point's map position is set back to where it is on a whole globe. Past the date line the
 * positions run on beyond 1, and the map repeats there.
 */
function cutGlobe() {
  const start = phi(CUT[1]), length = Math.PI * 2 - (phi(CUT[1]) - phi(CUT[0]))
  const g = new SphereGeometry(R, 192, 128, start, length)
  const uv = g.getAttribute('uv')
  for (let i = 0; i < uv.count; i++) uv.setX(i, (start + uv.getX(i) * length) / (Math.PI * 2))
  return g
}

/** The cut face: rings for the crust, the mantle, the outer core and the inner core, to scale. */
function layerTexture() {
  const S = 1024
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')!
  for (const [f, col] of [[1, '#8A6A4A'], [0.96, '#E0763F'], [0.55, '#F2A541'], [0.19, '#FFE27A']] as const) {
    g.fillStyle = col
    g.beginPath(); g.arc(S / 2, S / 2, (S / 2) * f, 0, Math.PI * 2); g.fill()
  }
  const tex = new CanvasTexture(c)
  tex.colorSpace = SRGBColorSpace
  return tex
}

/** Stands its children on the globe at a place, with "up" pointing away from the centre. */
function On({ lat, lon, children }: { lat: number; lon: number; children: ReactNode }) {
  const p = pos(lat, lon)
  const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), p.clone().normalize())
  return <group position={p} quaternion={q}>{children}</group>
}

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const globe = useRef<Group>(null)
  const shake = useRef<(Mesh | null)[]>([])
  const map = useMemo(mapTexture, [])
  const layers = useMemo(layerTexture, [])
  const shell = useMemo(cutGlobe, [])
  const time = useRef(0)
  const follow = useMemo(() => new Set(Object.keys(names)), [])
  // At the start the cut-out slice sits to the right, so the camera sees into it from the side.
  const start = 1.15 + Math.atan2(pos(0, (CUT[0] + CUT[1]) / 2).x, pos(0, (CUT[0] + CUT[1]) / 2).z) * -1

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    if (globe.current) globe.current.rotation.y = start + t * SPIN
    shake.current.forEach((m, i) => {
      if (!m) return
      const k = (t * 0.7 + i / 2) % 1
      m.scale.setScalar(still ? 0.6 : 0.3 + k)
      ;(m.material as { opacity: number }).opacity = still ? 0.6 : 0.8 * (1 - k)
    })
  })

  const s = (id: string, children: ReactNode) => (
    <Spot id={id} live={live.has(id)} at={[0, 0, 0]} spots={spots}>{children}</Spot>
  )
  const [a, b] = CUT
  const faceTurn = (lon: number) => { const d = pos(0, lon); return Math.atan2(-d.z, d.x) }

  return (
    <>
      <color attach="background" args={['#E3F1FB']} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[-12, 14, 20]} intensity={2} />
      <group ref={globe} rotation-x={0}>
        {/* the globe, with one slice cut out */}
        <mesh geometry={shell}>
          <meshStandardMaterial map={map} roughness={0.9} />
        </mesh>
        {/* the two cut faces show the layers; tapping them opens 地球的內部 */}
        {s('inside-earth', <>
          {[a, b].map((lon) => (
            <mesh key={lon} rotation-y={faceTurn(lon)}>
              <circleGeometry args={[R, 192, -Math.PI / 2, Math.PI]} />
              <meshStandardMaterial map={layers} side={2} roughness={1} />
            </mesh>
          ))}
        </>)}
        {s('rocks', (
          <group position={pos(18, mid, R * 0.97)}>
            {([[0, 0, 0, '#8C8F96'], [0.5, -0.3, 0.2, '#B07A55'], [-0.4, -0.2, -0.3, '#6E6A62']] as const).map(([x, y, z, c]) => (
              <mesh key={c} position={[x, y, z]}><dodecahedronGeometry args={[0.35, 0]} /><meshStandardMaterial color={c} /></mesh>
            ))}
          </group>
        ))}
        {s('north-pole', <On lat={90} lon={0}><mesh position={[0, 0.9, 0]}><cylinderGeometry args={[0.06, 0.06, 1.8, 16]} /><meshStandardMaterial color="#E6261F" /></mesh><mesh position={[0.35, 1.55, 0]}><boxGeometry args={[0.7, 0.45, 0.04]} /><meshStandardMaterial color="#2457C5" /></mesh></On>)}
        {s('south-pole', <On lat={-90} lon={0}><mesh position={[0, 0.9, 0]}><cylinderGeometry args={[0.06, 0.06, 1.8, 16]} /><meshStandardMaterial color="#E6261F" /></mesh><mesh position={[0, 1.9, 0]}><sphereGeometry args={[0.22, 24, 16]} /><meshStandardMaterial color="#C9CED4" /></mesh></On>)}
        {s('oceans-continents', <On lat={8} lon={-32}>
          <mesh position={[0, 0.2, 0]}><boxGeometry args={[0.7, 0.2, 0.3]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          <mesh position={[0, 0.65, 0]}><coneGeometry args={[0.3, 0.8, 3]} /><meshStandardMaterial color="#E6261F" /></mesh>
        </On>)}
        {s('mountains', <On lat={29} lon={86}>
          {([[0, 0, 1.3], [-0.6, 0.3, 0.9], [0.6, -0.2, 1]] as const).map(([x, z, h]) => (
            <group key={x} position={[x, 0, z]}>
              <mesh position={[0, h / 2, 0]}><coneGeometry args={[0.45, h, 16]} /><meshStandardMaterial color="#8C7A68" /></mesh>
              <mesh position={[0, h * 0.85, 0]}><coneGeometry args={[0.14, h * 0.3, 16]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
            </group>
          ))}
        </On>)}
        {s('volcano', <On lat={25.2} lon={121.5}>
          <mesh position={[0, 0.45, 0]}><cylinderGeometry args={[0.15, 0.5, 0.9, 24]} /><meshStandardMaterial color="#7A5A48" /></mesh>
          <mesh position={[0, 0.92, 0]}><cylinderGeometry args={[0.13, 0.13, 0.06, 24]} /><meshStandardMaterial color="#E6261F" emissive="#E6261F" emissiveIntensity={0.6} /></mesh>
        </On>)}
        {s('earthquake', <On lat={37} lon={140}>
          <mesh position={[0, 0.03, 0]} rotation-y={0.6}><boxGeometry args={[1.1, 0.06, 0.1]} /><meshStandardMaterial color="#5B3A29" /></mesh>
          {[0, 1].map((i) => (
            <mesh key={i} ref={(m) => { shake.current[i] = m }} rotation-x={-Math.PI / 2} position={[0, 0.06, 0]}>
              <ringGeometry args={[0.6, 0.7, 64]} /><meshBasicMaterial color="#E6261F" transparent opacity={0.6} side={2} />
            </mesh>
          ))}
        </On>)}
        {s('rivers', <On lat={-3.2} lon={-60}><mesh position={[0, 0.08, 0]} scale={[1.4, 1, 0.5]}><cylinderGeometry args={[0.35, 0.35, 0.1, 32]} /><meshStandardMaterial color="#2F8FE0" /></mesh></On>)}
        {s('glaciers', <On lat={-49} lon={-73}>
          <mesh position={[0, 0.35, 0]}><coneGeometry args={[0.45, 0.7, 6]} /><meshStandardMaterial color="#8C7A68" /></mesh>
          <mesh position={[0.35, 0.18, 0]} rotation-z={-0.5}><boxGeometry args={[0.8, 0.2, 0.35]} /><meshStandardMaterial color="#DDF3FF" /></mesh>
        </On>)}
        {s('green-sahara', <On lat={22} lon={12}>
          {([[0, 0], [0.5, 0.3], [-0.4, 0.2]] as const).map(([x, z]) => (
            <mesh key={x} position={[x, 0, z]} scale={[1, 0.45, 1]}><sphereGeometry args={[0.35, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#E3C27A" /></mesh>
          ))}
          <mesh position={[-0.1, 0.45, -0.4]}><cylinderGeometry args={[0.04, 0.05, 0.9, 6]} /><meshStandardMaterial color="#8A6A4A" /></mesh>
          <mesh position={[-0.1, 0.92, -0.4]}><sphereGeometry args={[0.25, 20, 16]} /><meshStandardMaterial color="#3F9A4E" /></mesh>
        </On>)}
      </group>
      <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} anchor={ANCHOR} follow={follow} behind={behind} />
    </>
  )
}

// The 地球內部 bubble sits inside the cut, so it turns with the globe and hides round the back.
const mid = (CUT[0] + CUT[1]) / 2
const ANCHOR: Record<string, [number, number, number]> = { 'inside-earth': pos(12, mid, R * 0.7).toArray() }
const LIFT: Record<string, number> = { 'inside-earth': 0.3, rocks: 0.3, 'north-pole': 0.3, 'south-pole': 0.3, 'oceans-continents': 0.3, mountains: 0.3, volcano: 0.3, earthquake: 0.3, rivers: 0.3, glaciers: 0.3, 'green-sahara': 0.3 }
/** A place round the back of the globe hides its bubble; the core in the middle never does. */
const behind = (at: Vector3, eye: Vector3) => at.length() > R * 0.5 && at.clone().normalize().dot(eye.clone().normalize()) < -0.2

/** Keeps the whole globe in view. */
function Fit() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360) * Math.min(1, size.width / size.height)
    camera.position.copy(new Vector3(0, 0.3, 1).normalize().multiplyScalar(R * 1.75 / tan))
    camera.lookAt(0, 0, 0)
  }, [camera, size.width, size.height])
  return null
}

/** ids: the shelf's topics that exist. */
export default function Earth3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const { held, props } = useHold()
  const live = new Set(ids.filter((id) => id in names))
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className="street3d world-earth" role="group" aria-label="3D 地球儀：點地方打開主題 A 3D globe: tap a place to open its topic" {...props}>
      <Canvas camera={{ position: [0, 8, 30], fov: 42 }} dpr={[1, 2]}>
        <Fit />
        <Glints world="earth" still={still}>
          <World live={live} pins={pins} still={still} held={held} />
        </Glints>
        <OrbitControls target={[0, 0, 0]} enableDamping enablePan={false} minDistance={R * 1.6} maxDistance={R * 5} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <WorldHint text="一指轉地球，兩指縮放，點地方或泡泡；手放上去地球會停 One finger turns the globe, two zoom. Touch it and it stops" />
    </div>
  )
}


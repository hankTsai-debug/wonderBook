import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useMemo, useRef } from 'react'
import { AdditiveBlending, BufferAttribute, Color, ExtrudeGeometry, type Group, type Mesh, PlaneGeometry, Shape, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { BubbleLinks, Bubbles, type Pins, Spot, useHold, type V3 } from '../world3d.tsx'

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

function Fish({ c, s = 1 }: { c: string; s?: number }) {
  return (
    <group scale={s}>
      <mesh scale={[1, 0.55, 0.4]}><sphereGeometry args={[0.35, 24, 16]} /><meshStandardMaterial color={c} /></mesh>
      <mesh position={[-0.42, 0, 0]} rotation-z={Math.PI / 2}><coneGeometry args={[0.2, 0.3, 4]} /><meshStandardMaterial color={c} /></mesh>
    </group>
  )
}

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const turtle = useRef<Group>(null)
  const shark = useRef<Group>(null)
  const whale = useRef<Group>(null)
  const school = useRef<Group>(null)
  const arms = useRef<(Mesh | null)[]>([])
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
    arms.current.forEach((m, i) => { if (m) m.rotation.z = (i % 2 ? 0.5 : -0.5) + (still ? 0 : Math.sin(t * 1.5 + i) * 0.25) })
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
      <mesh position={[-30, 3, 0]} rotation-z={-0.15}><cylinderGeometry args={[0.18, 0.25, 4, 16]} /><meshStandardMaterial color="#8A6A4A" /></mesh>
      {[0, 1.3, 2.6, 3.9, 5.2].map((a) => (
        <mesh key={a} position={[-29.7 + Math.cos(a) * 1, 5, Math.sin(a) * 1]} rotation={[Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6]}><boxGeometry args={[2.4, 0.08, 0.6]} /><meshStandardMaterial color="#3F9A4E" /></mesh>
      ))}

      {s('coral-reef', [-17, -7.6, 0], <>
        {([[-2.6, 0, 1, '#FF7A7A', 1.2], [-1, 0, -1.5, '#FFB400', 0.9], [0.8, 0, 1.2, '#B46BD6', 1.1], [2.4, 0, -0.6, '#FF8FB1', 1.3], [-3.6, 0, -1.2, '#4FC3A1', 0.8], [3.6, 0, 1.4, '#FF9F1C', 0.9]] as const).map(([x, y, z, c, h]) => (
          <group key={c} position={[x, y, z]}>
            <mesh position={[0, h, 0]} scale={[1, h, 1]}><sphereGeometry args={[0.9, 28, 20]} /><meshStandardMaterial color={c} roughness={0.9} /></mesh>
            <mesh position={[0.5, h * 1.6, 0.2]} rotation-z={-0.4}><coneGeometry args={[0.25, h * 1.5, 16]} /><meshStandardMaterial color={c} /></mesh>
          </group>
        ))}
        <group ref={school} position={[0, 3.5, 0]}>
          {[0, 1, 2, 3, 4].map((i) => (
            <group key={i} position={[Math.cos(i * 1.26) * 2.4, (i % 2) * 0.6, Math.sin(i * 1.26) * 2.4]} rotation-y={-i * 1.26 - Math.PI / 2}><Fish c={i % 2 ? '#FFB400' : '#2F9ADB'} /></group>
          ))}
        </group>
      </>)}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} ref={(m) => { air.current[i] = m }}><sphereGeometry args={[0.15, 16, 12]} /><meshBasicMaterial color="#E8F6FF" transparent opacity={0.7} /></mesh>
      ))}

      {s('sea-turtle', [0, 0, 1], (
        <group ref={turtle}>
          <mesh scale={[1.5, 0.55, 1.2]}><sphereGeometry args={[1, 40, 24]} /><meshStandardMaterial color="#5E8F3E" /></mesh>
          <mesh position={[1.6, 0.1, 0]}><sphereGeometry args={[0.45, 28, 20]} /><meshStandardMaterial color="#9CC07A" /></mesh>
          {[[0.8, 1.1, -0.5], [0.8, -1.1, 0.5], [-1, 0.9, -0.4], [-1, -0.9, 0.4]].map(([x, z, r]) => (
            <mesh key={`${x}${z}`} position={[x, -0.1, z]} rotation-y={r}><boxGeometry args={[0.9, 0.12, 0.45]} /><meshStandardMaterial color="#9CC07A" /></mesh>
          ))}
        </group>
      ))}

      {s('shark', [0, 0, -1], (
        <group ref={shark}>
          <mesh rotation-z={Math.PI / 2} scale={[1, 1, 0.8]}><capsuleGeometry args={[0.75, 3.6, 6, 32]} /><meshStandardMaterial color="#7B8EA3" /></mesh>
          <mesh position={[0.2, 0.95, 0]} rotation-z={-0.3} scale={[1, 1, 0.3]}><coneGeometry args={[0.6, 1.4, 4]} /><meshStandardMaterial color="#6A7C90" /></mesh>
          <mesh position={[-2.9, 0.3, 0]} rotation-z={0.6} scale={[1, 1, 0.25]}><coneGeometry args={[0.6, 1.6, 4]} /><meshStandardMaterial color="#6A7C90" /></mesh>
          <mesh position={[0.4, -0.45, 0]} scale={[1.6, 0.35, 0.82]}><sphereGeometry args={[0.7, 28, 16]} /><meshStandardMaterial color="#E9EDF3" /></mesh>
        </group>
      ))}

      {s('octopus', [-1, -15.4, 1.5], <>
        <mesh position={[1.8, 0.6, -1]} scale={[2, 1.2, 1.5]}><sphereGeometry args={[1, 28, 20]} /><meshStandardMaterial color="#8B8F96" roughness={1} /></mesh>
        <mesh position={[0, 1.6, 0]} scale={[1, 1.15, 1]}><sphereGeometry args={[0.9, 40, 28]} /><meshStandardMaterial color="#D9583B" /></mesh>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <group key={i} rotation-y={(i / 8) * Math.PI * 2}>
            <mesh ref={(m) => { arms.current[i] = m }} position={[0.7, 0.5, 0]}><cylinderGeometry args={[0.08, 0.2, 1.6, 16]} /><meshStandardMaterial color="#D9583B" /></mesh>
          </group>
        ))}
      </>)}

      {s('blue-whale', [0, 0, -2], (
        <group ref={whale}>
          <mesh rotation-z={Math.PI / 2} scale={[1, 1, 0.85]}><capsuleGeometry args={[1.6, 9, 16, 40]} /><meshStandardMaterial color="#4A6A8A" /></mesh>
          <mesh position={[1, -0.9, 0]} scale={[4.2, 0.6, 1.3]}><sphereGeometry args={[1, 32, 20]} /><meshStandardMaterial color="#9DB4C8" /></mesh>
          <mesh position={[-6.6, 0.2, 0]} rotation-x={Math.PI / 2}><boxGeometry args={[1.2, 3.6, 0.2]} /><meshStandardMaterial color="#4A6A8A" /></mesh>
          <mesh position={[3.4, 0.5, 1.3]}><sphereGeometry args={[0.18, 20, 16]} /><meshStandardMaterial color="#1B2238" /></mesh>
        </group>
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
        <World live={live} pins={pins} still={still} held={held} />
        <OrbitControls target={[0, -11, 0]} enableDamping minDistance={14} maxDistance={110} screenSpacePanning
          onChange={(e) => {
            // Sliding stays inside the sea.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-26, Math.min(26, t.x)), Math.max(-20, Math.min(-3, t.y)), 0)
          }}
          minPolarAngle={1.1} maxPolarAngle={1.85} minAzimuthAngle={-0.7} maxAzimuthAngle={0.7} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <p className="scene-hint">一指轉，兩指滑或縮放，點動物或泡泡；手放上去動物會停 One finger turns, two slide or zoom. Touch it and the animals stop</p>
    </div>
  )
}

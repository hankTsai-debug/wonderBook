import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useRef } from 'react'
import { AdditiveBlending, type Group, type Mesh, type MeshBasicMaterial, Vector3 } from 'three'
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
const ROCK_FROM = new Vector3(-8, 13, -34), ROCK_TO = new Vector3(30, 2, -34)
const BACK = ROCK_FROM.clone().sub(ROCK_TO).normalize()
const UP = new Vector3(0, 1, 0)
const SPARKS = [0, 1, 2, 3, 4, 5]
const LIFT: Record<string, number> = { 't-rex': 0.6, triceratops: 0.6, fossils: 0.4, 'birds-are-dinosaurs': 0.6, 'dinosaur-extinction': 0.6, pterosaurs: 0.4 }

/** A ball stretched into an egg shape, for bodies and heads. */
function Egg({ s, p = [0, 0, 0], c, r = [0, 0, 0] }: { s: V3; p?: V3; c: string; r?: V3 }) {
  return (
    <mesh position={p} scale={s} rotation={r} castShadow>
      <sphereGeometry args={[1, 20, 14]} />
      <meshStandardMaterial color={c} roughness={0.85} />
    </mesh>
  )
}

function Leg({ p, h, r, c }: { p: V3; h: number; r: number; c: string }) {
  return (
    <mesh position={[p[0], p[1] + h / 2, p[2]]} castShadow>
      <cylinderGeometry args={[r, r * 0.8, h, 10]} />
      <meshStandardMaterial color={c} roughness={0.85} />
    </mesh>
  )
}

function TRex({ head }: { head: RefObject<Group | null> }) {
  const c = '#5E8B4E'
  return (
    <group>
      <Egg s={[2.4, 1.5, 1.2]} p={[0, 3.6, 0]} r={[0, 0, 0.25]} c={c} />
      <mesh position={[-3.2, 3, 0]} rotation-z={Math.PI / 2 + 0.15} castShadow><coneGeometry args={[0.9, 4.4, 12]} /><meshStandardMaterial color={c} /></mesh>
      <group ref={head} position={[2.2, 5.2, 0]}>
        <B s={[2.2, 1.1, 1.2]} p={[0.6, -0.2, 0]} c={c} />
        <B s={[1.9, 0.35, 1]} p={[0.6, -0.65, 0]} c="#4C7340" />
        {[-0.38, 0.38].map((z) => <mesh key={z} position={[0.9, 0.55, z * 1.5]}><sphereGeometry args={[0.12, 8, 6]} /><meshStandardMaterial color="#1B2238" /></mesh>)}
        {[0.2, 0.6, 1, 1.4].map((x) => <mesh key={x} position={[x, -0.25, 0.52]} rotation-x={Math.PI}><coneGeometry args={[0.07, 0.22, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>)}
      </group>
      {[-0.45, 0.45].map((z) => <Leg key={z} p={[0.2, 0, z * 1.6]} h={3} r={0.45} c={c} />)}
      {[-0.5, 0.5].map((z) => <mesh key={z} position={[1.9, 3.6, z * 1.4]} rotation-z={-0.8}><cylinderGeometry args={[0.1, 0.1, 0.7, 6]} /><meshStandardMaterial color={c} /></mesh>)}
    </group>
  )
}

function Triceratops({ head }: { head: RefObject<Group | null> }) {
  const c = '#B8834F'
  return (
    <group>
      <Egg s={[2.6, 1.4, 1.4]} p={[0, 2.3, 0]} c={c} />
      <mesh position={[-2.8, 2.2, 0]} rotation-z={Math.PI / 2}><coneGeometry args={[0.5, 1.8, 10]} /><meshStandardMaterial color={c} /></mesh>
      {[[-1.4, -0.7], [-1.4, 0.7], [1.3, -0.7], [1.3, 0.7]].map(([x, z]) => <Leg key={`${x}${z}`} p={[x, 0, z]} h={1.6} r={0.35} c={c} />)}
      <group ref={head} position={[2.5, 2.4, 0]}>
        <mesh position={[0.1, 0.6, 0]} rotation={[0, Math.PI / 2 - 0.5, -0.35]}><circleGeometry args={[1.7, 24]} /><meshStandardMaterial color="#D98F5A" side={2} /></mesh>
        <Egg s={[1, 0.7, 0.7]} p={[0.9, -0.1, 0]} c={c} />
        {[-0.35, 0.35].map((z) => <mesh key={z} position={[1.1, 0.7, z]} rotation-z={-1}><coneGeometry args={[0.12, 1.4, 8]} /><meshStandardMaterial color="#F2EAD8" /></mesh>)}
        <mesh position={[1.8, 0.2, 0]} rotation-z={-1.3}><coneGeometry args={[0.1, 0.6, 8]} /><meshStandardMaterial color="#F2EAD8" /></mesh>
      </group>
    </group>
  )
}

function Pterosaur({ wings }: { wings: RefObject<(Mesh | null)[]> }) {
  const c = '#8A6A9A'
  return (
    <group>
      <Egg s={[0.9, 0.35, 0.35]} c={c} />
      <mesh position={[1.1, 0.15, 0]} rotation-z={-Math.PI / 2}><coneGeometry args={[0.2, 1.4, 8]} /><meshStandardMaterial color="#E0B04F" /></mesh>
      <mesh position={[0.5, 0.55, 0]} rotation-z={0.9}><coneGeometry args={[0.15, 1.1, 6]} /><meshStandardMaterial color={c} /></mesh>
      {[1, -1].map((side, i) => (
        <mesh key={side} ref={(m) => { wings.current[i] = m }} position={[0, 0, side * 1.6]}>
          <boxGeometry args={[1.2, 0.06, 3.2]} />
          <meshStandardMaterial color="#A88BB8" side={2} />
        </mesh>
      ))}
    </group>
  )
}

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const rexHead = useRef<Group>(null)
  const triHead = useRef<Group>(null)
  const flock = useRef<Group>(null)
  const wings = useRef<(Mesh | null)[]>([])
  const wings2 = useRef<(Mesh | null)[]>([])
  const rock = useRef<Group>(null)
  const tail = useRef<Group>(null)
  const sparks = useRef<(Mesh | null)[]>([])
  const time = useRef(3)

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    if (rexHead.current) rexHead.current.rotation.z = still ? 0 : Math.sin(t * 0.8) * 0.08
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
      m.position.copy(rock.current.position).addScaledVector(BACK, 2 + age * 6).add(new Vector3(Math.sin(i * 2.1) * 1.2, -age * 2.5, Math.cos(i * 1.7) * 0.8))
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
      <directionalLight position={[-14, 26, 18]} intensity={2.2} castShadow shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-34} shadow-camera-right={34} shadow-camera-top={24} shadow-camera-bottom={-24} />

      {/* the valley floor, and the ground cut open in front: layers of rock laid down over time */}
      <B s={[80, 0.4, 28]} p={[0, -0.4, -8]} c="#8CBF6A" />
      {([[-3.4, '#B08A60'], [-6.8, '#A77B52'], [-10.2, '#8C6542']] as const).map(([y, c]) => <B key={c} s={[80, 3.4, 28]} p={[0, y - 0.4, -8]} c={c} />)}
      {/* far hills and a quiet volcano */}
      <mesh position={[-22, 0, -22]} scale={[10, 8, 6]}><sphereGeometry args={[1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#7BA35E" /></mesh>
      <mesh position={[22, 0, -24]} scale={[12, 6, 6]}><sphereGeometry args={[1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#7BA35E" /></mesh>
      <mesh position={[0, 6, -26]}><coneGeometry args={[9, 12, 24, 1, true]} /><meshStandardMaterial color="#8A6A55" /></mesh>
      {/* ferns and cycad trees */}
      {[[-18, -6], [-15, 2], [11, -8], [18, 1], [-4, -10], [24, -4], [-26, -2]].map(([x, z], i) => (
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <mesh position={[0, 1.2 + (i % 3) * 0.5, 0]}><cylinderGeometry args={[0.25, 0.35, 2.4 + (i % 3), 8]} /><meshStandardMaterial color="#7A5A3C" /></mesh>
          {[0, 1.2, 2.4, 3.6, 4.8].map((a) => (
            <mesh key={a} position={[Math.cos(a) * 0.9, 2.6 + (i % 3), Math.sin(a) * 0.9]} rotation={[Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7]}>
              <boxGeometry args={[2, 0.08, 0.5]} /><meshStandardMaterial color="#3F8A46" />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[3, 0.05, -2]} rotation-x={-Math.PI / 2} scale={[1.8, 1, 1]}><circleGeometry args={[2.2, 32]} /><meshStandardMaterial color="#5FB4FF" /></mesh>

      {s('t-rex', [-9, 0, -1], <TRex head={rexHead} />)}
      {s('triceratops', [7, 0, -2], <Triceratops head={triHead} />)}

      {/* a small feathered dinosaur next to a bird on a log: birds are dinosaurs */}
      {s('birds-are-dinosaurs', [15, 0, 2], <>
        <mesh position={[0, 0.5, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.5, 0.5, 4, 12]} /><meshStandardMaterial color="#8A6A4A" /></mesh>
        <group position={[-0.8, 1, 0]}>
          <Egg s={[0.7, 0.45, 0.4]} p={[0, 0.9, 0]} c="#3E7CB1" />
          <Egg s={[0.3, 0.25, 0.25]} p={[0.75, 1.3, 0]} c="#3E7CB1" />
          <mesh position={[-0.9, 1, 0]} rotation-z={Math.PI / 2 + 0.3}><coneGeometry args={[0.25, 1.2, 8]} /><meshStandardMaterial color="#E6261F" /></mesh>
          {[-0.15, 0.15].map((z) => <Leg key={z} p={[0.1, 0, z]} h={0.55} r={0.06} c="#4A3A2A" />)}
        </group>
        <group position={[1.1, 1, 0]}>
          <Egg s={[0.4, 0.3, 0.28]} p={[0, 0.45, 0]} c="#C98A2E" />
          <Egg s={[0.2, 0.18, 0.18]} p={[0.38, 0.65, 0]} c="#C98A2E" />
          <mesh position={[0.6, 0.63, 0]} rotation-z={-Math.PI / 2}><coneGeometry args={[0.06, 0.18, 6]} /><meshStandardMaterial color="#FFB400" /></mesh>
          {[-0.08, 0.08].map((z) => <Leg key={z} p={[0, 0, z]} h={0.22} r={0.03} c="#4A3A2A" />)}
        </group>
      </>)}

      {/* a dinosaur skeleton turned to stone, in the cut-open rock */}
      {s('fossils', [-1, -6, 6.1], <>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <B key={i} s={[0.5, 0.35, 0.2]} p={[-2.4 + i * 0.62, Math.sin(i * 0.5) * 0.3, 0]} c="#F2EAD8" />)}
        <B s={[1.2, 0.8, 0.2]} p={[2.9, 0.1, 0]} c="#F2EAD8" />
        {[0, 1, 2, 3].map((i) => <B key={i} s={[0.12, 1, 0.2]} p={[-0.8 + i * 0.5, -1, 0]} c="#F2EAD8" />)}
        {[-1.4, 1].map((x) => <B key={x} s={[0.18, 1.4, 0.2]} p={[x, -2.2, 0]} c="#F2EAD8" />)}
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
          <mesh><dodecahedronGeometry args={[2.2, 0]} /><meshStandardMaterial color="#6B5B4E" emissive="#FF7A1A" emissiveIntensity={0.35} /></mesh>
        </group>
      ))}
      <group ref={tail}>
        <mesh position={[0, 5, 0]}><coneGeometry args={[2, 10, 20, 1, true]} /><meshBasicMaterial color="#FF9F1C" transparent opacity={0.4} side={2} blending={AdditiveBlending} depthWrite={false} /></mesh>
        <mesh position={[0, 3, 0]}><coneGeometry args={[1.2, 6, 16, 1, true]} /><meshBasicMaterial color="#FFE27A" transparent opacity={0.55} side={2} blending={AdditiveBlending} depthWrite={false} /></mesh>
      </group>
      {SPARKS.map((i) => (
        <mesh key={i} ref={(m) => { sparks.current[i] = m }}>
          <sphereGeometry args={[0.35, 10, 8]} />
          <meshBasicMaterial color="#FFC531" transparent opacity={0} blending={AdditiveBlending} depthWrite={false} />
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
      <Canvas shadows="percentage" camera={{ position: [0, 20, 40], fov: 42 }} dpr={[1, 2]}>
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

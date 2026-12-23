import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useMemo, useRef } from 'react'
import { CatmullRomCurve3, type Group, LatheGeometry, type Mesh, type MeshStandardMaterial, SphereGeometry, TubeGeometry, Vector2, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { B, BubbleLinks, Bubbles, Egg, type Pins, Rod, Spot, type Spots, TourCamera, TourCard, TourCtx, TourSteps, useHold, usePhone, useSwipe, useTour, type V3 } from '../world3d.tsx'

// 人體 shelf page: a friendly see-through kid in a bedroom, like a museum model. Inside the kid are
// topics: the brain, the lungs, the heart, the stomach and gut, and the bones. Beside the kid stand a
// big tooth cut in half (teeth), a big eye that blinks (blinking), a bed under the moon (sleep), an arm
// model that lifts a ball (muscles), a cut-open ear that hears a drum (ears) and a loop of blood vessel
// with a pumping heart (blood), a block of skin cut open (skin), a big hair in its follicle (hair), a cut-open fingertip (nails), five
// friends with different skin colours under a sun (skin colour) and a play corner (getting stronger). The heart beats, the lungs breathe, the stomach squeezes, the eye
// blinks, the arm lifts, blood cells flow, a sweat drop rises, new hair cells climb and a ball bounces; while a finger or the mouse is on the picture they stop.

const names = NAMES.body
const LIFT: Record<string, number> = { nails: 0.4, brain: 0.5, teeth: 0.5, blinking: 0.5, sleep: 0.6, muscles: 0.4, ears: 0.4, blood: 0.4, skin: 0.4, hair: 0.3, 'skin-color': 0.4, stronger: 0.4 }
// Bubbles that would sit on top of each other on the chest point at their own part instead
// (points are in each thing's own space).
const ANCHOR: Record<string, V3> = { lungs: [-0.8, 8.05, 0.3], heart: [0.05, 0.75, 0.05], bones: [0.75, 2.4, 0.3], stomach: [0.6, 5.55, 0.9], muscles: [-1.1, 4.3, 0] }

const SKIN = '#FFC9A3', BONE = '#F6EEDC'

/** The see-through skin: pale, so the parts inside show through. It never catches a tap. */
function SkinPart({ s, p, r = [0, 0, 0] }: { s: V3; p: V3; r?: V3 }) {
  return (
    <mesh position={p} scale={s} rotation={r} raycast={() => null}>
      <sphereGeometry args={[1, 48, 32]} />
      <meshStandardMaterial color={SKIN} transparent opacity={0.3} depthWrite={false} roughness={0.6} />
    </mesh>
  )
}

function SkinRod({ p, h, r, rz = 0 }: { p: V3; h: number; r: number; rz?: number }) {
  return (
    <mesh position={p} rotation-z={rz} raycast={() => null}>
      <capsuleGeometry args={[r, h, 12, 32]} />
      <meshStandardMaterial color={SKIN} transparent opacity={0.3} depthWrite={false} roughness={0.6} />
    </mesh>
  )
}

/** A brain: a bumpy, folded ball with a groove down the middle. */
function useBrain() {
  return useMemo(() => {
    const g = new SphereGeometry(1, 96, 64)
    const pos = g.getAttribute('position')
    const v = new Vector3()
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i)
      const folds = 0.045 * Math.sin(v.x * 13 + Math.sin(v.y * 9) * 2) * Math.sin(v.y * 11 + Math.sin(v.z * 8) * 2) + 0.03 * Math.sin(v.z * 15 + v.x * 5)
      const groove = v.y > 0 ? 0.14 * Math.exp(-((v.x / 0.09) ** 2)) : 0
      v.multiplyScalar(1 + folds - groove)
      pos.setXYZ(i, v.x, v.y, v.z)
    }
    g.computeVertexNormals()
    return g
  }, [])
}

/** A tooth cut in half: white enamel on the crown, cream dentin, pink pulp in the middle, and roots. */
function useTooth() {
  return useMemo(() => {
    const lathe = (pts: [number, number][]) => new LatheGeometry(pts.map(([x, y]) => new Vector2(x, y)), 64, Math.PI / 2, Math.PI)
    return {
      dentin: lathe([[0.001, 0], [0.3, 0.05], [0.55, 1.2], [0.75, 2.2], [1, 2.6], [1.15, 3.2], [1.1, 3.7], [0.85, 3.95], [0.001, 3.9]]),
      enamel: lathe([[1.04, 2.55], [1.21, 3.2], [1.16, 3.75], [0.9, 4.02], [0.001, 3.98]]),
      pulp: lathe([[0.001, 0.25], [0.1, 0.3], [0.22, 1.5], [0.38, 2.6], [0.42, 3], [0.001, 3.15]]),
    }
  }, [])
}

/** A letter Z made of three bars, for the sleepy Zzz over the bed. */
function Zed() {
  const c = '#4F63C9'
  return (
    <group>
      <B s={[0.7, 0.14, 0.12]} p={[0, 0.5, 0]} c={c} />
      <B s={[0.7, 0.14, 0.12]} p={[0, -0.14, 0]} c={c} />
      <mesh position={[0, 0.25, 0]} rotation-z={0.86}><boxGeometry args={[0.85, 0.14, 0.12]} /><meshStandardMaterial color={c} /></mesh>
    </group>
  )
}

/** The gut: a coiled small intestine framed by the wider large intestine, as tubes. */
function useGut() {
  return useMemo(() => {
    const tube = (pts: V3[], r: number) => new TubeGeometry(new CatmullRomCurve3(pts.map((q) => new Vector3(...q))), 200, r, 12)
    const coil: V3[] = []
    for (let row = 0; row < 4; row++) {
      const y = 4.85 - row * 0.25
      const dir = row % 2 ? -1 : 1
      for (let k = 0; k <= 6; k++) coil.push([dir * (-0.62 + k * 0.207), y + Math.sin(k * 1.3) * 0.04, 0.5 + Math.sin(k + row) * 0.06])
    }
    return {
      small: tube([[-0.05, 5.12, 0.55], [-0.5, 5.0, 0.55], ...coil], 0.085),
      large: tube([[-0.25, 3.82, 0.4], [-0.9, 3.95, 0.4], [-0.98, 4.6, 0.4], [-0.9, 5.08, 0.4], [0, 5.15, 0.35], [0.9, 5.08, 0.4], [0.98, 4.5, 0.4], [0.85, 3.9, 0.4]], 0.15),
    }
  }, [])
}

/** The loop of blood vessel for `blood`: out of the heart, round and back again. */
function useVessel() {
  return useMemo(() => {
    const pts: Vector3[] = []
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      pts.push(new Vector3(Math.cos(a) * 1.9, 3 + Math.sin(a) * 1.25 + Math.sin(a * 2) * 0.2, Math.sin(a * 3) * 0.15))
    }
    const curve = new CatmullRomCurve3(pts, true)
    return { curve, tube: new TubeGeometry(curve, 240, 0.32, 20, true) }
  }, [])
}

/** The cochlea: a snail-shell spiral tube. */
function useCochlea() {
  return useMemo(() => {
    const pts: Vector3[] = []
    for (let i = 0; i <= 60; i++) {
      const a = i * 0.21
      const r = 0.42 - i * 0.0062
      pts.push(new Vector3(Math.cos(a) * r, Math.sin(a) * r, i * 0.006))
    }
    return new TubeGeometry(new CatmullRomCurve3(pts), 160, 0.07, 10)
  }, [])
}

function World({ live, pins, still, held, spots, tour }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean>; spots: Spots; tour: boolean }) {
  const heart = useRef<Group>(null)
  const lungs = useRef<(Group | null)[]>([])
  const lid = useRef<Group>(null)
  const zzz = useRef<(Group | null)[]>([])
  const glow = useRef<Mesh>(null)
  const belly = useRef<Group>(null)
  const forearm = useRef<Group>(null)
  const biceps = useRef<Mesh>(null)
  const triceps = useRef<Mesh>(null)
  const drum = useRef<Mesh>(null)
  const rings = useRef<(Mesh | null)[]>([])
  const ossicles = useRef<Group>(null)
  const cells = useRef<(Group | null)[]>([])
  const pump = useRef<Group>(null)
  const sweat = useRef<Mesh>(null)
  const hairCells = useRef<(Mesh | null)[]>([])
  const nailCells = useRef<(Mesh | null)[]>([])
  const friends = useRef<(Group | null)[]>([])
  const ball = useRef<Mesh>(null)
  const mark = useRef<Mesh>(null)
  const foam = useRef<(Mesh | null)[]>([])
  const puff = useRef<Group>(null)
  const dome = useRef<Group>(null)
  const jaw = useRef<Group>(null)
  const spark = useRef<Mesh>(null)
  const knee = useRef<Group>(null)
  const ripple = useRef<Mesh>(null)
  const hairs = useRef<(Mesh | null)[]>([])
  const drip = useRef<Mesh>(null)
  const sneeze = useRef<Group>(null)
  const guard = useRef<Group>(null)
  const voiceRings = useRef<(Mesh | null)[]>([])
  const time = useRef(1)
  const brain = useBrain()
  const tooth = useTooth()
  const gut = useGut()
  const vessel = useVessel()
  const cochlea = useCochlea()

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    // The heart beats a little faster than once a second, like a child's heart at rest.
    const beat = still ? 0 : Math.max(0, Math.sin(t * Math.PI * 2.2)) ** 6
    heart.current?.scale.setScalar(1 + beat * 0.1)
    // The lungs fill and empty about every four seconds.
    const breath = still ? 0 : Math.sin(t * 1.5) * 0.07
    lungs.current.forEach((g) => g?.scale.set(1 + breath, 1 + breath * 0.6, 1 + breath))
    // The big eye blinks about every three seconds; a blink is very quick.
    const b = t % 3.2
    if (lid.current) lid.current.rotation.x = !still && b > 3 ? 1.5 - Math.abs(b - 3.1) * 8 : -0.25
    // The sleepy Zzz float up over the bed and fade.
    zzz.current.forEach((g, i) => {
      if (!g) return
      const k = still ? i / 3 : (t * 0.25 + i / 3) % 1
      g.position.set(1.2 + k * 1.5, 2.4 + k * 2.6, 0)
      g.scale.setScalar(0.5 + k * 0.6)
      g.visible = still || k < 0.9
    })
    if (glow.current) glow.current.scale.setScalar(still ? 1 : 1 + Math.sin(t * 0.8) * 0.05)
    // The stomach squeezes slowly to mix the food.
    const churn = still ? 0 : Math.sin(t * 1.6)
    belly.current?.scale.set(1 + churn * 0.06, 1 - churn * 0.07, 1 + churn * 0.04)
    // The arm lifts the ball: the biceps bulges as the elbow bends, the triceps when it straightens.
    const lift = still ? 0.6 : (1 - Math.cos(t * 1.3)) / 2
    if (forearm.current) forearm.current.rotation.z = lift * 1.75
    biceps.current?.scale.set(0.7 * (1 - lift * 0.15), 0.2 * (1 + lift * 0.8), 0.25 * (1 + lift * 0.4))
    triceps.current?.scale.set(0.65, 0.16 * (1.3 - lift * 0.45), 0.22)
    // Sound rings travel into the ear; the eardrum and the tiny bones shake.
    rings.current.forEach((m, i) => {
      if (!m) return
      const k = still ? i / 3 : (t * 0.45 + i / 3) % 1
      m.position.x = -3.1 + k * 1.6
      m.scale.setScalar(1.25 - k * 0.6)
      ;(m.material as MeshStandardMaterial).opacity = Math.sin(k * Math.PI) * 0.9
    })
    const buzz = still ? 0 : Math.sin(t * 40) * 0.5
    drum.current?.scale.set(1 + Math.abs(buzz) * 0.8, 1, 1)
    ossicles.current?.position.set(buzz * 0.04, 0, 0)
    // Blood cells flow round the vessel; the heart pump beats.
    cells.current.forEach((g, i) => {
      if (!g) return
      const u = ((still ? 0 : t * 0.07) + i / cells.current.length) % 1
      g.position.copy(vessel.curve.getPointAt(u))
      g.rotation.set(t * 0.7 + i, i, t * 0.4)
    })
    pump.current?.scale.setScalar(1 + beat * 0.12)
    // A sweat drop comes up out of the pore, sits on the skin and fades.
    if (sweat.current) {
      const k = still ? 0.6 : (t * 0.35) % 1
      sweat.current.position.y = 4.15 + Math.min(k, 0.5) * 0.5
      sweat.current.scale.setScalar(k < 0.85 ? 0.6 + k * 0.6 : (1 - k) * 7)
    }
    // New cells at the bottom of the follicle push the hair up.
    hairCells.current.forEach((m, i) => {
      if (!m) return
      const k = still ? i / 4 : (t * 0.3 + i / 4) % 1
      m.position.y = 2.1 + k * 1.2
      m.scale.setScalar(1 - k * 0.6)
    })
    // New nail cells leave the root under the skin fold and slide forward along the nail.
    nailCells.current.forEach((m, i) => {
      if (!m) return
      const k = still ? i / 3 : (t * 0.25 + i / 3) % 1
      m.position.x = -0.55 + k * 1.5
      m.scale.setScalar(1 - k * 0.7)
    })
    // The five friends wave a little, one after another.
    friends.current.forEach((g, i) => { if (g) g.position.y = still ? 0 : Math.max(0, Math.sin(t * 2.4 - i * 0.6)) * 0.18 })
    // The ball bounces on the mat.
    if (ball.current) ball.current.position.y = 0.4 + (still ? 0 : Math.abs(Math.sin(t * 2.6)) * 1.1)
    // The pencil mark on the height chart creeps up, slowly, and starts again.
    if (mark.current) mark.current.position.y = 8.6 + (still ? 0.5 : ((t * 0.08) % 1) * 1.2)
    // Soap bubbles rise from the sink and pop.
    foam.current.forEach((m, i) => {
      if (!m) return
      const k = still ? i / 5 : (t * 0.4 + i / 5) % 1
      m.position.set(-0.5 + (i % 3) * 0.5, 1.6 + k * 2, 0.2 + (i % 2) * 0.3)
      m.scale.setScalar(k < 0.9 ? 0.6 + k * 0.6 : 0.01)
    })
    // A little cloud puffs out, grows and fades; a sneeze cloud bursts from the tissue box.
    if (puff.current) { const k = still ? 0.5 : (t * 0.3) % 1; puff.current.scale.setScalar(0.4 + k * 0.8); puff.current.position.y = 1.2 + k * 0.6 }
    if (sneeze.current) { const k = still ? 0.6 : (t * 0.45) % 1; sneeze.current.scale.setScalar(k < 0.15 ? k * 6 : 0.9 + (k - 0.15) * 0.5); sneeze.current.visible = still || k < 0.85 }
    // Hic! The dome under the lungs jumps down every two seconds.
    const hic = t % 2.2
    if (dome.current) dome.current.position.y = !still && hic < 0.25 ? -0.35 * Math.sin((hic / 0.25) * Math.PI) : 0
    // The yawning face opens its mouth wide, slowly, and shuts it.
    if (jaw.current) jaw.current.scale.y = still ? 1 : 0.3 + Math.max(0, Math.sin(t * 0.7)) * 1.2
    // A message runs up the nerve from the hand by the hot cup.
    if (spark.current) { const k = still ? 0.5 : (t * 0.5) % 1; spark.current.position.set(-k * 1, 0.9 + k * 2, 0.25) }
    // The big leg bends at the knee and straightens.
    if (knee.current) knee.current.rotation.z = still ? 0.5 : (1 - Math.cos(t * 1.2)) * 0.45
    if (ripple.current) ripple.current.scale.setScalar(still ? 1 : 1 + Math.sin(t * 2) * 0.08)
    // The little hairs on the big arm stand up and lie down: goosebumps in the cold.
    const cold = still ? 1 : (Math.sin(t * 0.9) + 1) / 2
    hairs.current.forEach((m) => { if (m) m.rotation.z = 1.3 * (1 - cold) })
    if (drip.current) { const k = still ? 0.4 : (t * 0.4) % 1; drip.current.position.y = 3.2 - k * 2.6; drip.current.visible = still || k < 0.95 }
    if (guard.current) guard.current.position.y = still ? 0 : Math.abs(Math.sin(t * 1.8)) * 0.25
    // The voice box hums: rings leave the mouth.
    voiceRings.current.forEach((m, i) => {
      if (!m) return
      const k = still ? i / 3 : (t * 0.6 + i / 3) % 1
      m.position.y = 3.7 + k * 1.2
      m.scale.setScalar(0.5 + k)
      ;(m.material as MeshStandardMaterial).opacity = Math.sin(k * Math.PI) * 0.8
    })
  })

  const s = (id: string, where: V3, children: ReactNode) => (
    <Spot id={id} live={live.has(id)} at={where} spots={spots}>{children}</Spot>
  )

  return (
    <>
      <color attach="background" args={['#DDEFF0']} />
      <hemisphereLight args={['#FFFFFF', '#C9A77E', 1.6]} />
      <directionalLight position={[-8, 18, 14]} intensity={1.8} castShadow shadow-mapSize={[4096, 4096]}
        shadow-camera-left={-29} shadow-camera-right={29} shadow-camera-top={16} shadow-camera-bottom={-4} />

      {/* the room: a wooden floor, a round rug, a pale wall with a height chart */}
      <mesh rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[58, 18]} /><meshStandardMaterial color="#E6C79C" roughness={0.9} /></mesh>
      {Array.from({ length: 20 }, (_, i) => <mesh key={i} rotation-x={-Math.PI / 2} position={[-28.5 + i * 3, 0.005, 0]}><planeGeometry args={[0.04, 18]} /><meshBasicMaterial color="#C9A577" /></mesh>)}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.02, 0.5]} receiveShadow><circleGeometry args={[4.2, 64]} /><meshStandardMaterial color="#7FC8C0" /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.03, 0.5]}><ringGeometry args={[3.4, 3.7, 64]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
      <B s={[58, 15, 0.4]} p={[0, 0, -7.2]} c="#F3EAD8" />
      <B s={[58, 0.6, 0.3]} p={[0, 0, -6.9]} c="#C9A577" />
      {/* the height chart on the wall, behind the kid, with a pencil mark that creeps up (growing) */}
      {s('growing', [-3, 0, -6.95], <>
        <B s={[1.2, 13, 0.1]} p={[0, 0.6, 0]} c="#FFFFFF" />
        {Array.from({ length: 13 }, (_, i) => <B key={i} s={[i % 2 ? 0.5 : 0.9, 0.08, 0.1]} p={[-0.15, 1 + i, 0.07]} c={['#E6261F', '#FFB400', '#4CB84C', '#2F8FDB'][i % 4]} />)}
        <mesh ref={mark} position={[0.2, 9, 0.12]}><boxGeometry args={[1.1, 0.14, 0.06]} /><meshStandardMaterial color="#8E4FC0" /></mesh>
      </>)}
      {/* a shelf with books */}
      <B s={[4, 0.2, 1]} p={[-10, 7, -6.5]} c="#B07A4A" />
      {['#E6261F', '#2F8FDB', '#FFB400', '#4CB84C', '#8E4FC0'].map((c, i) => <B key={c} s={[0.35, 1.1 + (i % 2) * 0.25, 0.8]} p={[-11.4 + i * 0.5, 7.2, -6.5]} c={c} />)}

      {/* the see-through kid */}
      <group>
        <SkinPart s={[2.2, 2.15, 2.1]} p={[0, 10.4, 0]} />
        <SkinRod p={[0, 8.2, 0]} h={0.5} r={0.6} />
        <SkinPart s={[1.85, 2.15, 1.25]} p={[0, 6.4, 0]} />
        <SkinPart s={[1.55, 0.95, 1.1]} p={[0, 4.55, 0]} />
        {[1, -1].map((side) => (
          <group key={side}>
            <SkinRod p={[side * 2.25, 6.25, 0]} h={2.4} r={0.45} rz={side * 0.25} />
            <SkinPart s={[0.5, 0.55, 0.4]} p={[side * 2.72, 4.55, 0]} />
            <SkinRod p={[side * 0.72, 2.5, 0]} h={3.2} r={0.55} />
          </group>
        ))}
      </group>
      {/* the kid's face, hair and shoes are solid */}
      {[1, -1].map((side) => (
        <group key={side}>
          <mesh position={[side * 0.75, 10.35, 2.05]}><sphereGeometry args={[0.32, 24, 18]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          <mesh position={[side * 0.75, 10.35, 2.33]}><sphereGeometry args={[0.17, 20, 14]} /><meshStandardMaterial color="#2B2238" /></mesh>
          <mesh position={[side * 0.69, 10.42, 2.47]}><sphereGeometry args={[0.05, 10, 8]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
          <mesh position={[side * 1.3, 9.75, 1.72]} scale={[1, 0.6, 0.3]}><sphereGeometry args={[0.3, 20, 12]} /><meshStandardMaterial color="#FF8FA3" transparent opacity={0.8} /></mesh>
          <Egg s={[0.55, 0.35, 0.85]} p={[side * 0.75, 0.32, 0.25]} c="#E6503A" />
          <B s={[0.9, 0.08, 0.2]} p={[side * 0.75, 0.55, 0.65]} c="#FFFFFF" />
        </group>
      ))}
      <mesh position={[0, 9.43, 1.98]} rotation={[0.2, 0, Math.PI]}><torusGeometry args={[0.45, 0.07, 10, 32, Math.PI]} /><meshStandardMaterial color="#C2413B" /></mesh>
      {/* a tuft of hair, so the brain still shows */}
      {[-0.5, 0, 0.5].map((x, i) => <mesh key={x} position={[x * 0.8, 12.5, -0.3 + i * 0.1]} rotation-z={-x} scale={[0.6, 0.35, 0.5]}><sphereGeometry args={[0.6, 20, 14]} /><meshStandardMaterial color="#6B4428" /></mesh>)}

      {s('brain', [0, 10.85, -0.15], <>
        <mesh geometry={brain} scale={[1.45, 1.05, 1.3]}><meshStandardMaterial color="#F4A6B8" roughness={0.7} /></mesh>
        {/* the cerebellum at the back, which keeps your balance, and the brain stem */}
        <group position={[0, -0.85, -0.85]}>
          <mesh scale={[0.7, 0.4, 0.5]}><sphereGeometry args={[1, 32, 20]} /><meshStandardMaterial color="#E58AA2" /></mesh>
          {[-0.15, 0, 0.15].map((y) => <mesh key={y} position={[0, y, 0]} rotation-x={Math.PI / 2} scale={[0.71, 0.51, 1]}><torusGeometry args={[Math.sqrt(1 - (y / 0.4) ** 2), 0.03, 6, 40]} /><meshStandardMaterial color="#C96F88" /></mesh>)}
        </group>
        <Rod p={[0, -1.6, -0.45]} h={1.3} r={0.16} r2={0.22} c="#E8A0B0" />
      </>)}

      {s('lungs', [0, 0, 0], <>
        {/* the windpipe, with rings, splitting into two tubes */}
        <Rod p={[0, 8.1, 0.15]} h={1.1} r={0.15} c="#F2C6C0" />
        {[7.75, 8, 8.25, 8.5].map((y) => <mesh key={y} position={[0, y, 0.15]} rotation-x={Math.PI / 2}><torusGeometry args={[0.16, 0.03, 6, 20]} /><meshStandardMaterial color="#FFFFFF" /></mesh>)}
        {[1, -1].map((side, i) => (
          <group key={side} ref={(g) => { lungs.current[i] = g }} position={[side * 0.8, 6.75, 0.05]}>
            <Rod p={[-side * 0.4, 0.9, 0.1]} h={0.8} r={0.09} c="#F2C6C0" rz={side * 0.8} />
            <mesh scale={[0.62, 1.1, 0.58]}><sphereGeometry args={[1, 40, 28]} /><meshStandardMaterial color="#F28FA0" roughness={0.8} /></mesh>
            {/* the airways inside, like the branches of a tree */}
            {[-0.5, 0, 0.5].map((a) => <Rod key={a} p={[-side * 0.1 + Math.sin(a) * 0.3, 0.1 - Math.abs(a) * 0.2, 0.45]} h={0.9} r={0.035} c="#D9677E" rz={a} />)}
          </group>
        ))}
      </>)}

      {s('heart', [0.38, 6.75, 0.65], (
        <group ref={heart} rotation-z={-0.35}>
          {/* a heart shape: two round tops and a point, with the big blood vessels on top */}
          {[-0.22, 0.22].map((x) => <mesh key={x} position={[x, 0.15, 0]}><sphereGeometry args={[0.34, 28, 20]} /><meshStandardMaterial color="#E23B4E" roughness={0.5} /></mesh>)}
          <mesh position={[0, -0.25, 0]} rotation-z={Math.PI}><coneGeometry args={[0.52, 0.8, 28]} /><meshStandardMaterial color="#E23B4E" roughness={0.5} /></mesh>
          <mesh position={[0.05, 0.55, -0.05]}><torusGeometry args={[0.2, 0.09, 12, 24, Math.PI]} /><meshStandardMaterial color="#E8505F" /></mesh>
          <Rod p={[-0.2, 0.6, -0.05]} h={0.4} r={0.08} c="#5A7BD8" />
        </group>
      ))}

      {s('bones', [0, 0, 0], <>
        {/* the backbone */}
        {Array.from({ length: 14 }, (_, i) => <mesh key={i} position={[0, 4.75 + i * 0.28, -0.55]}><cylinderGeometry args={[0.17, 0.17, 0.2, 16]} /><meshStandardMaterial color={BONE} /></mesh>)}
        {/* ribs round the chest, open at the front for the breastbone */}
        {Array.from({ length: 6 }, (_, i) => (
          <group key={i} position={[0, 7.65 - i * 0.36, -0.05]} rotation-x={Math.PI / 2 - 0.15} scale={[1.45 - Math.abs(i - 2) * 0.05, 1, 1]}>
            <mesh rotation-z={Math.PI / 2 + 0.45}><torusGeometry args={[1.02, 0.055, 8, 40, Math.PI * 2 - 0.9]} /><meshStandardMaterial color={BONE} /></mesh>
          </group>
        ))}
        <B s={[0.28, 1.9, 0.1]} p={[0, 5.85, 1.02]} c={BONE} />
        {/* collarbones and shoulder balls */}
        {[1, -1].map((side) => <Rod key={side} p={[side * 0.95, 7.95, 0.35]} h={1.6} r={0.07} c={BONE} rz={Math.PI / 2 - side * 0.12} />)}
        {/* the hip bones */}
        <mesh position={[0, 4.5, -0.05]} rotation-x={Math.PI / 2 - 0.3} scale={[1, 0.7, 1]}><torusGeometry args={[0.85, 0.17, 12, 40]} /><meshStandardMaterial color={BONE} /></mesh>
        {[1, -1].map((side) => (
          <group key={side}>
            {/* arm: upper arm, elbow, lower arm, hand */}
            <mesh position={[side * 1.95, 7.6, 0]}><sphereGeometry args={[0.2, 16, 12]} /><meshStandardMaterial color={BONE} /></mesh>
            <Rod p={[side * 2.1, 6.85, 0]} h={1.4} r={0.1} c={BONE} rz={side * 0.22} />
            <mesh position={[side * 2.27, 6.1, 0]}><sphereGeometry args={[0.15, 16, 12]} /><meshStandardMaterial color={BONE} /></mesh>
            {[-0.07, 0.07].map((z) => <Rod key={z} p={[side * 2.47, 5.4, z]} h={1.35} r={0.06} c={BONE} rz={side * 0.3} />)}
            {[-0.24, -0.08, 0.08, 0.24].map((z, j) => <Rod key={z} p={[side * (2.75 + Math.abs(z) * 0.2), 4.35 - (j === 1 || j === 2 ? 0.08 : 0), z]} h={0.55} r={0.04} c={BONE} rz={side * 0.15} />)}
            {/* leg: thigh bone, kneecap, shin bones */}
            <mesh position={[side * 0.68, 4.25, 0]}><sphereGeometry args={[0.2, 16, 12]} /><meshStandardMaterial color={BONE} /></mesh>
            <Rod p={[side * 0.72, 3.25, 0]} h={1.9} r={0.13} c={BONE} />
            <mesh position={[side * 0.72, 2.25, 0.18]} scale={[1, 1, 0.6]}><sphereGeometry args={[0.2, 16, 12]} /><meshStandardMaterial color={BONE} /></mesh>
            {[-0.08, 0.1].map((x, j) => <Rod key={x} p={[side * 0.72 + x, 1.25, 0]} h={1.75} r={j ? 0.06 : 0.1} c={BONE} />)}
          </group>
        ))}
      </>)}

      {/* a big tooth, cut in half to show what is inside, standing on the gum */}
      {s('teeth', [-6.3, 0, 1.5], <>
        <B s={[2.6, 1.2, 2.6]} c="#FFFFFF" />
        <B s={[2.8, 0.2, 2.8]} p={[0, 1.2, 0]} c="#7FC8C0" />
        <group position={[0, 1.4, 0]} scale={1.15}>
          <mesh position={[0, 1.6, 0]} scale={[1.25, 0.5, 1.25]}><sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#F28FA0" /></mesh>
          <mesh geometry={tooth.dentin} castShadow><meshStandardMaterial color="#F5E3B8" side={2} /></mesh>
          <mesh geometry={tooth.enamel}><meshStandardMaterial color="#FFFFFF" roughness={0.15} side={2} /></mesh>
          <mesh geometry={tooth.pulp}><meshStandardMaterial color="#E8506A" side={2} /></mesh>
          {[[0.5, -0.4], [-0.5, -0.4], [0.4, -0.85], [-0.4, -0.85]].map(([x, z]) => <mesh key={`${x}${z}`} position={[x, 3.95, z]}><sphereGeometry args={[0.35, 20, 14]} /><meshStandardMaterial color="#FFFFFF" roughness={0.15} /></mesh>)}
        </group>
        {/* a big toothbrush leaning on the stand */}
        <group position={[1.5, 0, -0.9]} rotation-z={-0.2}>
          <Rod p={[0, 2.4, 0]} h={4.6} r={0.14} c="#2F8FDB" />
          <B s={[0.36, 0.9, 0.5]} p={[0.18, 4.1, 0]} c="#FFFFFF" />
        </group>
      </>)}

      {/* a big eye on a stand; its eyelid blinks to clean and wet the eye */}
      {s('blinking', [-11, 0, -4.5], <>
        <Rod p={[0, 2.3, 0]} h={4.6} r={0.12} c="#8A96A3" />
        <mesh position={[0, 0.05, 0]} scale={[1, 0.15, 1]}><sphereGeometry args={[0.9, 24, 12]} /><meshStandardMaterial color="#8A96A3" /></mesh>
        <group position={[0, 5.9, 0]} rotation-y={0.45}>
          <mesh castShadow><sphereGeometry args={[1.3, 48, 32]} /><meshStandardMaterial color="#FFFFFF" roughness={0.25} /></mesh>
          <mesh position={[0, 0, 1.18]} scale={[1, 1, 0.35]}><sphereGeometry args={[0.6, 32, 20]} /><meshStandardMaterial color="#3F8FD0" /></mesh>
          <mesh position={[0, 0, 1.36]} scale={[1, 1, 0.3]}><sphereGeometry args={[0.28, 24, 16]} /><meshStandardMaterial color="#14182A" /></mesh>
          <mesh position={[0.18, 0.2, 1.43]}><sphereGeometry args={[0.08, 12, 10]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
          {/* the upper eyelid with its lashes */}
          <group ref={lid} rotation-x={-0.25}>
            <mesh><sphereGeometry args={[1.38, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={SKIN} side={2} /></mesh>
            {Array.from({ length: 9 }, (_, i) => {
              const a = 0.55 + i * 0.255
              return <Rod key={i} p={[Math.cos(a) * 1.5, 0.12, Math.sin(a) * 1.5]} h={0.4} r={0.025} c="#2B2238" rz={-Math.cos(a) * 0.5} />
            })}
          </group>
          <mesh rotation-x={Math.PI}><sphereGeometry args={[1.36, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2 - 0.9]} /><meshStandardMaterial color={SKIN} side={2} /></mesh>
        </group>
      </>)}

      {/* a window with the moon and stars over the bed */}
      <group position={[8.5, 7.5, -6.95]}>
        <B s={[5, 4, 0.1]} p={[0, -2, 0]} c="#1E2A5A" />
        <mesh ref={glow} position={[1.2, 0.8, 0.1]}><circleGeometry args={[0.7, 32]} /><meshBasicMaterial color="#FFF4C2" /></mesh>
        <mesh position={[1.5, 1, 0.12]}><circleGeometry args={[0.62, 32]} /><meshBasicMaterial color="#1E2A5A" /></mesh>
        {[[-1.6, 1.2], [-0.6, 0.5], [-1.8, -0.9], [0.4, -1.3], [1.8, -0.6], [-0.3, 1.5]].map(([x, y]) => <mesh key={`${x}${y}`} position={[x, y, 0.1]}><circleGeometry args={[0.08, 8]} /><meshBasicMaterial color="#FFFFFF" /></mesh>)}
        <B s={[5.4, 0.25, 0.3]} p={[0, 2, 0]} c="#FFFFFF" />
        <B s={[5.4, 0.25, 0.3]} p={[0, -2.25, 0]} c="#FFFFFF" />
        <B s={[0.2, 4, 0.3]} p={[0, -2, 0]} c="#FFFFFF" />
        <B s={[0.2, 4, 0.3]} p={[-2.6, -2, 0]} c="#FFFFFF" />
        <B s={[0.2, 4, 0.3]} p={[2.6, -2, 0]} c="#FFFFFF" />
      </group>

      {/* a bed for sleep: a frame, a mattress, a pillow, a striped blanket and a teddy bear */}
      {s('sleep', [8.5, 0, -2.5], <>
        <B s={[3.4, 0.7, 6]} p={[0, 0.3, 0]} c="#B07A4A" />
        <B s={[3.4, 2.6, 0.3]} p={[0, 0, -3]} c="#9A6538" />
        <B s={[3.4, 1.4, 0.3]} p={[0, 0, 3]} c="#9A6538" />
        <B s={[3.2, 0.5, 5.6]} p={[0, 1, 0]} c="#FFFFFF" />
        <Egg s={[1.2, 0.35, 0.65]} p={[0, 1.75, -2.2]} c="#FFF8E7" />
        <B s={[3.3, 0.35, 3.6]} p={[0, 1.4, 1]} c="#6FA8DC" />
        {[0, 1, 2].map((i) => <B key={i} s={[3.32, 0.37, 0.3]} p={[0, 1.4, -0.2 + i * 1.2]} c="#FFD23F" />)}
        <group position={[0.8, 1.75, -1.4]}>
          <Egg s={[0.38, 0.45, 0.32]} c="#B9824F" />
          <mesh position={[0, 0.65, 0]}><sphereGeometry args={[0.32, 20, 16]} /><meshStandardMaterial color="#B9824F" /></mesh>
          {[-0.22, 0.22].map((x) => <mesh key={x} position={[x, 0.92, 0]}><sphereGeometry args={[0.12, 14, 10]} /><meshStandardMaterial color="#9A6538" /></mesh>)}
          <mesh position={[0, 0.6, 0.28]}><sphereGeometry args={[0.1, 14, 10]} /><meshStandardMaterial color="#EBD2B0" /></mesh>
        </group>
        <group position={[0, 0, -2]}>
          {[0, 1, 2].map((i) => <group key={i} ref={(g) => { zzz.current[i] = g }}><Zed /></group>)}
        </group>
        {/* a little night lamp */}
        <group position={[2.6, 0, -2.4]}>
          <B s={[1, 1.4, 1]} c="#C9A577" />
          <Rod p={[0, 1.8, 0]} h={0.8} r={0.06} c="#6B5B4E" />
          <mesh position={[0, 2.4, 0]}><coneGeometry args={[0.5, 0.6, 24, 1, true]} /><meshStandardMaterial color="#FFE7A0" emissive="#FFC24A" emissiveIntensity={0.8} side={2} /></mesh>
        </group>
      </>)}

      {/* the stomach and gut, inside the belly: food goes down the food pipe, the stomach squeezes it */}
      {s('stomach', [0, 0, 0], <>
        <mesh position={[0.18, 7.05, -0.3]}><cylinderGeometry args={[0.08, 0.08, 2.7, 12]} /><meshStandardMaterial color="#E9A08A" /></mesh>
        <group ref={belly} position={[0.55, 5.5, 0.5]} rotation-z={-0.45}>
          <mesh scale={[0.6, 0.4, 0.38]}><sphereGeometry args={[1, 40, 28]} /><meshStandardMaterial color="#F08FA0" roughness={0.55} /></mesh>
          <mesh position={[-0.42, -0.22, 0]} scale={[0.32, 0.22, 0.24]}><sphereGeometry args={[1, 28, 20]} /><meshStandardMaterial color="#F08FA0" roughness={0.55} /></mesh>
          {/* folds on the stomach wall */}
          {[-0.2, 0.05, 0.3].map((x) => <mesh key={x} position={[x, 0, 0.33]} rotation-z={1.2} scale={[1, 0.25, 0.25]}><torusGeometry args={[0.18, 0.03, 6, 16, Math.PI]} /><meshStandardMaterial color="#D9677E" /></mesh>)}
        </group>
        <mesh geometry={gut.large}><meshStandardMaterial color="#E7A57E" roughness={0.7} /></mesh>
        <mesh geometry={gut.small}><meshStandardMaterial color="#F6B9A0" roughness={0.6} /></mesh>
      </>)}

      {/* a big arm model on a stand: the bone, the biceps on top, the triceps under, white tendons */}
      {s('muscles', [4.2, 0, 3.4], <>
        <mesh position={[-0.9, 0.06, 0]} scale={[1, 0.12, 1]}><sphereGeometry args={[0.9, 24, 12]} /><meshStandardMaterial color="#8A96A3" /></mesh>
        <Rod p={[-0.9, 1.75, 0]} h={3.5} r={0.1} c="#8A96A3" />
        <group position={[-1.1, 3.6, 0]} rotation-y={-0.75} scale={1.25}>
          <mesh castShadow><sphereGeometry args={[0.42, 24, 18]} /><meshStandardMaterial color="#F2B99A" /></mesh>
          <mesh position={[0.85, 0, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.1, 0.1, 1.7, 14]} /><meshStandardMaterial color={BONE} /></mesh>
          <mesh ref={biceps} position={[0.85, 0.22, 0.05]} scale={[0.7, 0.2, 0.25]}><sphereGeometry args={[1, 32, 20]} /><meshStandardMaterial color="#D9443F" roughness={0.6} /></mesh>
          <mesh ref={triceps} position={[0.85, -0.2, -0.05]} scale={[0.65, 0.2, 0.22]}><sphereGeometry args={[1, 32, 20]} /><meshStandardMaterial color="#B83A3A" roughness={0.6} /></mesh>
          {/* the tendons tie each end of the muscles to the bones */}
          {[0.15, 1.6].map((x) => <mesh key={x} position={[x, 0.12, 0.05]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.035, 0.035, 0.32, 8]} /><meshStandardMaterial color="#FFFFFF" /></mesh>)}
          <mesh position={[1.72, 0, 0]}><sphereGeometry args={[0.17, 18, 14]} /><meshStandardMaterial color={BONE} /></mesh>
          <group ref={forearm} position={[1.72, 0, 0]}>
            <mesh position={[0.75, 0, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.2, 0.26, 1.5, 18]} /><meshStandardMaterial color="#E0A48A" roughness={0.7} /></mesh>
            <mesh position={[0.75, 0, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.06, 0.06, 1.5, 10]} /><meshStandardMaterial color={BONE} /></mesh>
            <mesh position={[1.65, 0.05, 0]} scale={[1, 0.8, 0.9]}><sphereGeometry args={[0.24, 20, 14]} /><meshStandardMaterial color="#F2B99A" /></mesh>
            <mesh position={[1.75, 0.5, 0]} castShadow><sphereGeometry args={[0.34, 28, 20]} /><meshStandardMaterial color="#FFB04A" roughness={0.5} /></mesh>
          </group>
        </group>
      </>)}

      {/* a big cut-open ear on a stand: the outer ear, the ear canal, the eardrum, three tiny bones and the cochlea */}
      {s('ears', [-9.7, 0, 3.4], <>
        <mesh position={[0, 0.06, 0]} scale={[1, 0.12, 1]}><sphereGeometry args={[0.9, 24, 12]} /><meshStandardMaterial color="#8A96A3" /></mesh>
        <Rod p={[0, 1.2, 0]} h={2.4} r={0.1} c="#8A96A3" />
        <group position={[0.3, 3.6, 0]} rotation-y={0.05} scale={0.95}>
          <B s={[3.2, 2.6, 0.5]} p={[0.35, -1.3, -0.45]} c="#F6C9A8" />
          <B s={[2.6, 1.9, 0.1]} p={[0.5, -0.95, -0.17]} c="#FBE3CF" />
          {/* the outer ear sticks out to the side */}
          <mesh position={[-1.55, 0, 0]} scale={[0.25, 1.05, 0.75]}><sphereGeometry args={[1, 32, 24]} /><meshStandardMaterial color="#F2B99A" roughness={0.7} /></mesh>
          <mesh position={[-1.68, 0.05, 0]} rotation-y={Math.PI / 2} scale={[0.72, 1.02, 1]}><torusGeometry args={[0.8, 0.09, 10, 40, Math.PI * 1.6]} /><meshStandardMaterial color="#E9A889" /></mesh>
          {/* the ear canal */}
          <mesh position={[-0.75, 0, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.2, 0.24, 1.5, 20]} /><meshStandardMaterial color="#7A3E2A" /></mesh>
          <mesh ref={drum} position={[0.02, 0, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.3, 0.3, 0.04, 28]} /><meshStandardMaterial color="#F7C8B0" /></mesh>
          {/* hammer, anvil and stirrup */}
          <group ref={ossicles}>
            <mesh position={[0.15, 0.08, 0.05]} rotation-z={0.5}><capsuleGeometry args={[0.04, 0.28, 6, 12]} /><meshStandardMaterial color="#FFF7E0" /></mesh>
            <mesh position={[0.32, 0.12, 0.05]}><sphereGeometry args={[0.09, 14, 10]} /><meshStandardMaterial color="#FFF7E0" /></mesh>
            <mesh position={[0.48, 0.02, 0.05]} rotation-z={-Math.PI / 2}><torusGeometry args={[0.07, 0.022, 6, 16, Math.PI]} /><meshStandardMaterial color="#FFF7E0" /></mesh>
          </group>
          <mesh geometry={cochlea} position={[0.98, 0.02, 0]}><meshStandardMaterial color="#E58AB5" roughness={0.5} /></mesh>
          {/* the hearing nerve to a little brain */}
          <mesh position={[1.45, 0.45, 0]} rotation-z={-0.6}><cylinderGeometry args={[0.04, 0.04, 0.9, 8]} /><meshStandardMaterial color="#F0C36A" /></mesh>
          <mesh position={[1.85, 0.95, 0]} scale={[0.45, 0.32, 0.35]}><sphereGeometry args={[1, 24, 16]} /><meshStandardMaterial color="#F4A6B8" /></mesh>
          {/* sound rings coming in from a little drum */}
          {[0, 1, 2].map((i) => (
            <mesh key={i} ref={(m) => { rings.current[i] = m }} rotation-y={Math.PI / 2} raycast={() => null}>
              <torusGeometry args={[0.55, 0.035, 8, 40]} /><meshStandardMaterial color="#FFFFFF" transparent opacity={0.8} depthWrite={false} />
            </mesh>
          ))}
        </group>
      </>)}

      {/* a loop of blood vessel with a heart that pumps red cells, white cells and tiny platelets round */}
      {s('blood', [11.3, 0, 2.8], <>
        <B s={[3.6, 0.3, 1]} p={[0, 0, 0]} c="#C9A577" />
        {[-1.3, 1.3].map((x) => <Rod key={x} p={[x, 1.1, 0]} h={1.6} r={0.08} c="#8A96A3" />)}
        <mesh geometry={vessel.tube}><meshStandardMaterial color="#F7A8B0" transparent opacity={0.4} depthWrite={false} roughness={0.2} side={2} /></mesh>
        <group ref={pump} position={[0, 4.3, 0.1]} rotation-z={Math.PI}>
          {[-0.25, 0.25].map((x) => <mesh key={x} position={[x, -0.15, 0]}><sphereGeometry args={[0.36, 24, 18]} /><meshStandardMaterial color="#E23B4E" roughness={0.5} /></mesh>)}
          <mesh position={[0, 0.27, 0]}><coneGeometry args={[0.56, 0.8, 24]} /><meshStandardMaterial color="#E23B4E" roughness={0.5} /></mesh>
        </group>
        {Array.from({ length: 16 }, (_, i) => {
          const kind = i % 8 === 3 ? 'white' : i % 8 === 6 ? 'plate' : 'red'
          return (
            <group key={i} ref={(g) => { cells.current[i] = g }}>
              {kind === 'red' && <>
                <mesh scale={[1, 0.38, 1]}><sphereGeometry args={[0.2, 20, 12]} /><meshStandardMaterial color="#D7263D" roughness={0.5} /></mesh>
                <mesh position={[0, 0.06, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.15, 0.05, 8, 20]} /><meshStandardMaterial color="#E8384F" /></mesh>
              </>}
              {kind === 'white' && <>
                <mesh><icosahedronGeometry args={[0.22, 2]} /><meshStandardMaterial color="#F4F1FF" roughness={0.8} flatShading /></mesh>
                <mesh position={[0.05, 0.04, 0.12]}><sphereGeometry args={[0.1, 12, 10]} /><meshStandardMaterial color="#9C86D9" /></mesh>
              </>}
              {kind === 'plate' && <mesh scale={[1, 0.5, 0.8]}><sphereGeometry args={[0.08, 10, 8]} /><meshStandardMaterial color="#FFD23F" /></mesh>}
            </group>
          )
        })}
      </>)}

      {/* a block of skin cut open like a cake: fat at the bottom, the thick dermis with blood vessels,
          a sweat gland and a hair, and the thin epidermis on top */}
      {s('skin', [-16, 0, -4.2], <>
        <mesh position={[0, 0.06, 0]} scale={[1, 0.12, 1]}><sphereGeometry args={[0.9, 24, 12]} /><meshStandardMaterial color="#8A96A3" /></mesh>
        <Rod p={[0, 1.2, 0]} h={2.4} r={0.1} c="#8A96A3" />
        <B s={[2.8, 0.7, 1.6]} p={[0, 2.4, 0]} c="#FFE29A" />
        {[-1, -0.35, 0.3, 0.95].map((x) => <mesh key={x} position={[x, 2.75, 0.8]} scale={[1, 0.8, 0.25]}><sphereGeometry args={[0.3, 20, 14]} /><meshStandardMaterial color="#FFD36B" /></mesh>)}
        <B s={[2.8, 0.95, 1.6]} p={[0, 3.1, 0]} c="#F5A9A2" />
        <B s={[2.8, 0.18, 1.6]} p={[0, 4.05, 0]} c="#F3C4A2" />
        {/* a red and a blue blood vessel run through the dermis */}
        {[[3.3, '#D7263D'], [3.5, '#3B5BDB']].map(([y, c]) => (
          <mesh key={String(y)} position={[0, Number(y), 0.8]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.07, 0.07, 2.84, 14]} /><meshStandardMaterial color={String(c)} /></mesh>
        ))}
        {/* the sweat gland: a coil deep down and a tube up to a pore, with a drop of sweat */}
        <mesh position={[0.75, 3.3, 0.82]}><torusGeometry args={[0.18, 0.06, 10, 24]} /><meshStandardMaterial color="#5E9ED0" /></mesh>
        <mesh position={[0.75, 3.75, 0.82]}><cylinderGeometry args={[0.035, 0.035, 0.85, 10]} /><meshStandardMaterial color="#7FB8E0" /></mesh>
        <mesh ref={sweat} position={[0.75, 4.2, 0.78]}><sphereGeometry args={[0.12, 20, 14]} /><meshStandardMaterial color="#6CC6F2" transparent opacity={0.85} roughness={0.1} /></mesh>
        {/* a hair grows from its follicle up through the top */}
        <mesh position={[-0.7, 3.55, 0.78]}><cylinderGeometry args={[0.12, 0.09, 0.9, 14]} /><meshStandardMaterial color="#C97C6B" /></mesh>
        <mesh position={[-0.7, 4.3, 0.78]} rotation-z={0.15}><cylinderGeometry args={[0.03, 0.035, 1.7, 8]} /><meshStandardMaterial color="#3A2A20" /></mesh>
        {/* a nerve: a thin yellow line */}
        <mesh position={[-0.05, 3.7, 0.81]} rotation-z={1.2}><cylinderGeometry args={[0.025, 0.025, 0.9, 8]} /><meshStandardMaterial color="#F2C94C" /></mesh>
      </>)}

      {/* a big hair in its follicle: see-through skin, the follicle, the bulb fed by a blood vessel, new
          cells climbing up, and the hair coming out the top; a comb lies on the stand's foot */}
      {s('hair', [8, 0, 4.6], <>
        <mesh position={[0, 0.06, 0]} scale={[1, 0.12, 1]}><sphereGeometry args={[0.9, 24, 12]} /><meshStandardMaterial color="#8A96A3" /></mesh>
        <Rod p={[0, 0.9, 0]} h={1.8} r={0.1} c="#8A96A3" />
        <mesh position={[0, 2.6, 0]}><boxGeometry args={[2, 1.6, 1.3]} /><meshStandardMaterial color="#F5B9A6" transparent opacity={0.45} depthWrite={false} /></mesh>
        <B s={[2, 0.16, 1.3]} p={[0, 3.4, 0]} c="#EFA88F" />
        <mesh position={[0, 2.75, 0]}><cylinderGeometry args={[0.26, 0.2, 1.3, 20, 1, true]} /><meshStandardMaterial color="#E48C7A" side={2} /></mesh>
        <mesh position={[0, 2.05, 0]}><sphereGeometry args={[0.26, 22, 16]} /><meshStandardMaterial color="#C0485A" /></mesh>
        <mesh position={[0, 1.88, 0]}><cylinderGeometry args={[0.045, 0.045, 0.3, 8]} /><meshStandardMaterial color="#D7263D" /></mesh>
        <mesh position={[0, 3.8, 0]}><cylinderGeometry args={[0.1, 0.11, 3.4, 16]} /><meshStandardMaterial color="#3A2A20" roughness={0.6} /></mesh>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} ref={(m) => { hairCells.current[i] = m }} position={[0, 2.1, 0]}><sphereGeometry args={[0.08, 12, 10]} /><meshStandardMaterial color="#FFD23F" /></mesh>
        ))}
        <group position={[0.35, 0.16, 0.55]} rotation-y={0.5}>
          <B s={[0.9, 0.05, 0.18]} p={[0, 0, 0]} c="#E2554F" />
          {Array.from({ length: 8 }, (_, i) => <B key={i} s={[0.04, 0.05, 0.2]} p={[-0.38 + i * 0.11, 0, 0.17]} c="#E2554F" />)}
        </group>
      </>)}

      {/* a big fingertip on a stand, cut open: see-through skin, the fingertip bone inside, the nail on top
          with its root under the skin fold and the pale half-moon; new nail cells slide forward; clippers lie on the foot */}
      {s('nails', [-2.2, 0, 7.6], <group scale={1.05}>
        <mesh position={[0, 0.06, 0]} scale={[1, 0.12, 1]}><sphereGeometry args={[0.9, 24, 12]} /><meshStandardMaterial color="#8A96A3" /></mesh>
        <Rod p={[0, 1.1, 0]} h={2.2} r={0.1} c="#8A96A3" />
        <group position={[0, 2.9, 0]} rotation={[0.45, -0.25, 0]}>
          {/* the finger: a see-through capsule, round at the tip */}
          <mesh rotation-z={Math.PI / 2}><capsuleGeometry args={[0.62, 2.2, 12, 28]} /><meshStandardMaterial color="#F2B8A0" transparent opacity={0.6} depthWrite={false} /></mesh>
          {/* the fingertip bone inside */}
          <mesh position={[-0.2, -0.05, 0]} rotation-z={Math.PI / 2}><capsuleGeometry args={[0.2, 1.5, 8, 20]} /><meshStandardMaterial color="#F4EBD8" /></mesh>
          {/* the root under the skin, and the cuticle fold over it */}
          <mesh position={[-0.55, 0.42, 0]} scale={[0.32, 0.07, 0.3]}><sphereGeometry args={[1, 24, 12]} /><meshStandardMaterial color="#F5C94A" /></mesh>
          <mesh position={[-0.42, 0.6, 0]} rotation-x={Math.PI / 2} scale={[1, 1, 0.75]}><cylinderGeometry args={[0.11, 0.11, 0.62, 20]} /><meshStandardMaterial color="#E7A58E" /></mesh>
          {/* the nail plate, slightly curved over the tip, and its pale half-moon */}
          <mesh position={[0.55, 0.6, 0]} scale={[1.75, 0.14, 0.74]}><sphereGeometry args={[0.5, 32, 16]} /><meshStandardMaterial color="#FFC4CF" roughness={0.2} /></mesh>
          <mesh position={[1.38, 0.56, 0]} scale={[0.12, 0.12, 0.6]}><sphereGeometry args={[0.5, 20, 12]} /><meshStandardMaterial color="#FFF6F0" /></mesh>
          <mesh position={[-0.18, 0.675, 0]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]}><circleGeometry args={[0.24, 24, 0, Math.PI]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          {[0, 1, 2].map((i) => (
            <mesh key={i} ref={(m) => { nailCells.current[i] = m }} position={[-0.55, 0.5, 0]}><sphereGeometry args={[0.06, 12, 10]} /><meshStandardMaterial color="#FFD23F" /></mesh>
          ))}
        </group>
        {/* nail clippers on the stand's foot */}
        <group position={[0.3, 0.17, 0.5]} rotation-y={-0.4}>
          <B s={[0.7, 0.06, 0.16]} p={[0, 0, 0]} c="#B8C2CC" />
          <B s={[0.7, 0.06, 0.16]} p={[0, 0.08, 0]} c="#9AA5B1" />
          <B s={[0.5, 0.04, 0.12]} p={[0.05, 0.18, 0]} c="#7C8794" />
        </group>
      </group>)}

      {/* five friends with different skin colours and hair, the same smile, under a bright sun */}
      {s('skin-color', [-15, 0, 2], <>
        <B s={[4.8, 0.25, 1.5]} p={[0, 0, 0]} c="#B07A4A" />
        <mesh position={[0, 4.6, -0.6]}><sphereGeometry args={[0.45, 24, 18]} /><meshStandardMaterial color="#FFC93C" emissive="#FFB000" emissiveIntensity={0.6} /></mesh>
        {Array.from({ length: 8 }, (_, i) => (
          <mesh key={i} position={[Math.cos(i * 0.785) * 0.72, 4.6 + Math.sin(i * 0.785) * 0.72, -0.6]} rotation-z={i * 0.785 - Math.PI / 2}><coneGeometry args={[0.08, 0.28, 10]} /><meshStandardMaterial color="#FFC93C" /></mesh>
        ))}
        {[['#F8DCC8', '#E3B95A', '#FF8A5C'], ['#EBBE98', '#6B3F22', '#5EC8FF'], ['#C98D60', '#2E1F16', '#7BC043'], ['#94603E', '#1E1510', '#FFD23F'], ['#5F3D2A', '#140E0B', '#B98AF2']].map(([skin, hair, shirt], i) => (
          <group key={i} position={[-1.8 + i * 0.9, 0.25, 0]}>
            <group ref={(g) => { friends.current[i] = g }}>
              {[-0.1, 0.1].map((x) => <mesh key={x} position={[x, 0.3, 0]}><cylinderGeometry args={[0.07, 0.07, 0.6, 10]} /><meshStandardMaterial color="#3B5BDB" /></mesh>)}
              <mesh position={[0, 0.9, 0]}><capsuleGeometry args={[0.22, 0.35, 8, 18]} /><meshStandardMaterial color={shirt} /></mesh>
              {[-1, 1].map((side) => <mesh key={side} position={[side * 0.3, 1.0, 0]} rotation-z={side * -0.5}><capsuleGeometry args={[0.06, 0.32, 6, 12]} /><meshStandardMaterial color={skin} /></mesh>)}
              <mesh position={[0, 1.55, 0]}><sphereGeometry args={[0.3, 28, 20]} /><meshStandardMaterial color={skin} /></mesh>
              <mesh position={[0, 1.62, -0.03]}><sphereGeometry args={[0.31, 28, 20, 0, Math.PI * 2, 0, Math.PI / 2.2]} /><meshStandardMaterial color={hair} /></mesh>
              {[-1, 1].map((side) => <mesh key={side} position={[side * 0.1, 1.58, 0.27]}><sphereGeometry args={[0.04, 10, 8]} /><meshStandardMaterial color="#1B1B1B" /></mesh>)}
              <mesh position={[0, 1.47, 0.27]} rotation={[0.2, 0, Math.PI]}><torusGeometry args={[0.09, 0.02, 6, 16, Math.PI]} /><meshStandardMaterial color="#7A2E2E" /></mesh>
            </group>
          </group>
        ))}
      </>)}

      {/* a play corner: a climbing wall, a mat with a bouncing ball, a bowl of fruit and a cup of milk */}
      {s('stronger', [16.2, 0, 2.2], <>
        <B s={[2.6, 4.2, 0.25]} p={[0, 0, -1]} c="#F2D7A6" />
        {Array.from({ length: 12 }, (_, i) => (
          <mesh key={i} position={[-1 + (i % 4) * 0.66 + (Math.floor(i / 4) % 2) * 0.25, 0.8 + Math.floor(i / 4) * 1.15, -0.82]}><sphereGeometry args={[0.13, 14, 10]} /><meshStandardMaterial color={['#E2554F', '#2F8FDB', '#FFB400', '#4CB84C'][i % 4]} /></mesh>
        ))}
        <B s={[2.6, 0.12, 1.6]} p={[0, 0, 0]} c="#3B7FD0" />
        <mesh ref={ball} position={[-0.5, 0.4, 0.3]} castShadow><sphereGeometry args={[0.3, 28, 20]} /><meshStandardMaterial color="#E2554F" /></mesh>
        <group position={[0.9, 0, 0.7]}>
          <Rod p={[0, 0.45, 0]} h={0.9} r={0.06} c="#B07A4A" />
          <mesh position={[0, 0.92, 0]}><cylinderGeometry args={[0.55, 0.55, 0.06, 24]} /><meshStandardMaterial color="#C9A577" /></mesh>
          <mesh position={[-0.15, 1.05, 0]} rotation-x={Math.PI}><sphereGeometry args={[0.28, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#FFFFFF" side={2} /></mesh>
          <mesh position={[-0.22, 1.1, 0.02]}><sphereGeometry args={[0.11, 16, 12]} /><meshStandardMaterial color="#E8223A" /></mesh>
          <mesh position={[-0.05, 1.1, 0.06]}><sphereGeometry args={[0.1, 16, 12]} /><meshStandardMaterial color="#FF9F1A" /></mesh>
          <mesh position={[-0.15, 1.14, -0.08]} rotation-z={1.2}><capsuleGeometry args={[0.04, 0.22, 6, 10]} /><meshStandardMaterial color="#F4E04D" /></mesh>
          <mesh position={[0.3, 1.1, 0.05]}><cylinderGeometry args={[0.1, 0.09, 0.3, 18]} /><meshStandardMaterial color="#FFFFFF" transparent opacity={0.8} /></mesh>
          <mesh position={[0.3, 1.08, 0.05]}><cylinderGeometry args={[0.085, 0.08, 0.24, 18]} /><meshStandardMaterial color="#F7FBFF" /></mesh>
        </group>
      </>)}

      {/* a front row of models on stands: two kidneys and the bladder, a throat with its voice box that
          hums, a big leg that bends at the knee (joints), a hand by a hot cup with a nerve message
          running up the arm (nerves), and a big tummy with its belly button; an eye chart on the wall */}
      {s('eyes', [4.6, 6.2, -6.95], <>
        <B s={[2, 3.4, 0.1]} p={[0, 0, 0]} c="#FFFFFF" />
        {[[0, 2.8, 0.7], [-0.3, 2.15, 0.45], [0.3, 2.15, 0.45], [-0.45, 1.6, 0.3], [0, 1.6, 0.3], [0.45, 1.6, 0.3], [-0.5, 1.1, 0.2], [-0.17, 1.1, 0.2], [0.17, 1.1, 0.2], [0.5, 1.1, 0.2]].map(([x, y, w], i) => (
          <B key={i} s={[w, w, 0.06]} p={[x, y - w / 2, 0.06]} c={i ? '#2B2238' : '#E6261F'} />
        ))}
        <B s={[1.6, 0.06, 0.06]} p={[0, 0.5, 0.06]} c="#2F8FDB" />
      </>)}
      {s('kidneys', [-12.6, 0, 7.1], <>
        <Rod p={[0, 1, 0]} h={2} r={0.1} c="#B07A4A" />
        {[1, -1].map((side) => <mesh key={side} position={[side * 0.75, 3, 0]} rotation-z={side * 0.3} scale={[0.42, 0.65, 0.35]} castShadow><sphereGeometry args={[1, 28, 20]} /><meshStandardMaterial color="#B5443B" /></mesh>)}
        {[1, -1].map((side) => <Rod key={side} p={[side * 0.4, 2.2, 0.1]} h={1.2} r={0.06} c="#E8C25A" rz={side * -0.5} />)}
        <mesh position={[0, 1.55, 0.15]} scale={[0.5, 0.42, 0.42]}><sphereGeometry args={[1, 24, 18]} /><meshStandardMaterial color="#E8C25A" /></mesh>
      </>)}
      {s('voice', [-6.8, 0, 7.2], <>
        <Rod p={[0, 1, 0]} h={2} r={0.1} c="#B07A4A" />
        <Rod p={[0, 2.8, 0]} h={1.6} r={0.32} c="#F2C6C0" />
        <mesh position={[0, 2.8, 0.2]} scale={[0.38, 0.3, 0.3]}><sphereGeometry args={[1, 24, 18]} /><meshStandardMaterial color="#FF9F1A" /></mesh>
        {[1, -1].map((side) => <mesh key={side} position={[side * 0.1, 2.8, 0.45]} rotation-z={side * 0.25}><boxGeometry args={[0.05, 0.4, 0.05]} /><meshStandardMaterial color="#FFFFFF" /></mesh>)}
        {[0, 1, 2].map((i) => (
          <mesh key={i} ref={(m) => { voiceRings.current[i] = m }} position={[0, 3.9, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.35, 0.04, 8, 28]} /><meshStandardMaterial color="#FF9F1A" transparent opacity={0.6} /></mesh>
        ))}
      </>)}
      {s('joints', [3.6, 0, 7.3], <>
        <B s={[1.4, 0.3, 1]} p={[0, 0, 0]} c="#B07A4A" />
        <Rod p={[0, 1.3, 0]} h={1.8} r={0.22} c={BONE} />
        <mesh position={[0, 2.45, 0]}><sphereGeometry args={[0.38, 24, 18]} /><meshStandardMaterial color="#9AD0F5" /></mesh>
        <group ref={knee} position={[0, 2.45, 0]}><Rod p={[0, 1.1, 0]} h={1.8} r={0.22} c={BONE} /></group>
      </>)}
      {s('nerves', [9.4, 0, 7.3], <>
        <B s={[1.8, 0.9, 1.2]} p={[0, 0, 0]} c="#C9A577" />
        <Rod p={[-0.4, 1.4, 0]} h={2.4} r={0.2} c="#F2B8A0" rz={0.5} />
        <Rod p={[-0.4, 1.4, 0.21]} h={2.4} r={0.04} c="#F2C230" rz={0.5} />
        <mesh position={[0.25, 0.85, 0]} scale={[0.3, 0.2, 0.25]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#F2B8A0" /></mesh>
        <mesh position={[0.6, 1.15, 0]}><cylinderGeometry args={[0.25, 0.2, 0.5, 20]} /><meshStandardMaterial color="#E6261F" /></mesh>
        {[0, 1].map((i) => <mesh key={i} position={[0.55 + i * 0.12, 1.6 + i * 0.25, 0]}><sphereGeometry args={[0.07, 10, 8]} /><meshStandardMaterial color="#FFFFFF" transparent opacity={0.6} /></mesh>)}
        <mesh ref={spark} position={[0, 0.9, 0.25]}><sphereGeometry args={[0.13, 14, 10]} /><meshBasicMaterial color="#FFF27A" /></mesh>
      </>)}
      {s('belly-button', [15, 0, 7.1], <>
        <Rod p={[0, 0.9, 0]} h={1.8} r={0.1} c="#B07A4A" />
        <mesh position={[0, 2.6, 0]} scale={[1, 1, 0.75]} castShadow><sphereGeometry args={[1, 32, 24]} /><meshStandardMaterial color="#FFC9A3" /></mesh>
        <mesh position={[0, 2.5, 0.74]} rotation-x={Math.PI / 2}><torusGeometry args={[0.13, 0.05, 8, 20]} /><meshStandardMaterial color="#C77B5E" /></mesh>
        <mesh position={[0, 2.5, 0.72]} scale={[0.1, 0.1, 0.05]}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial color="#8C4A36" /></mesh>
      </>)}

      {/* on the wall a framed fingerprint, and by the wall a sleepy face that yawns */}
      {s('fingerprints', [-15.5, 8.2, -6.95], <>
        <B s={[2.2, 2.6, 0.1]} p={[0, -1.3, 0]} c="#B07A4A" />
        <B s={[1.9, 2.3, 0.1]} p={[0, -1.15, 0.05]} c="#FFFFFF" />
        {[0.2, 0.35, 0.5, 0.65, 0.8].map((r) => <mesh key={r} position={[0, 0, 0.12]} scale={[1, 1.25, 1]}><torusGeometry args={[r, 0.035, 6, 40, Math.PI * 1.6]} /><meshStandardMaterial color="#5B6B85" /></mesh>)}
      </>)}
      {s('yawn', [-7, 0, -5.4], <>
        <Rod p={[0, 1.1, 0]} h={2.2} r={0.12} c="#B07A4A" />
        <mesh position={[0, 3.4, 0]} scale={[1.2, 1.2, 0.6]}><sphereGeometry args={[1, 32, 24]} /><meshStandardMaterial color="#FFD9A8" /></mesh>
        {[1, -1].map((side) => <mesh key={side} position={[side * 0.42, 3.75, 0.68]} rotation-z={Math.PI / 2}><capsuleGeometry args={[0.04, 0.25, 4, 8]} /><meshStandardMaterial color="#3B2A20" /></mesh>)}
        <group ref={jaw} position={[0, 3, 0.62]}><mesh scale={[0.35, 0.3, 0.1]}><sphereGeometry args={[1, 20, 16]} /><meshStandardMaterial color="#7A2E2E" /></mesh></group>
      </>)}

      {/* the left end of the room: a sink with soap (germs), a nose sniffing a flower, a tongue with an
          ice lolly, a big glass of water, and a tissue box with a sneeze cloud */}
      {s('germs', [-24, 0, -4.6], <>
        <B s={[3, 2.2, 1.6]} p={[0, 0, 0]} c="#FFFFFF" />
        <mesh position={[0, 2.25, 0.1]}><cylinderGeometry args={[1, 0.8, 0.12, 32]} /><meshStandardMaterial color="#BFE3F5" /></mesh>
        <Rod p={[0, 2.9, -0.65]} h={1.1} r={0.1} c="#AEB8C4" />
        <Rod p={[0, 3.4, -0.3]} h={0.7} r={0.08} c="#AEB8C4" rz={Math.PI / 2 - 0.1} ry={Math.PI / 2} />
        <B s={[0.6, 0.35, 0.4]} p={[1.1, 2.2, 0.4]} c="#FF8FB8" />
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} ref={(m) => { foam.current[i] = m }} position={[0, 2, 0]}><sphereGeometry args={[0.22, 16, 12]} /><meshStandardMaterial color="#E8F6FF" transparent opacity={0.7} /></mesh>
        ))}
        {[-0.9, -0.55].map((x, i) => <mesh key={x} position={[x, 2.55, 0.5]} scale={0.14}><dodecahedronGeometry args={[1]} /><meshStandardMaterial color={i ? '#7BC043' : '#9B6BD6'} /></mesh>)}
      </>)}
      {s('nose', [-25.5, 0, 4.8], <>
        <Rod p={[0, 1, 0]} h={2} r={0.1} c="#B07A4A" />
        <mesh position={[0, 2.6, 0]} rotation-x={-0.3} scale={[0.8, 1.1, 0.9]}><coneGeometry args={[0.9, 1.6, 32]} /><meshStandardMaterial color="#F7A98B" /></mesh>
        {[1, -1].map((side) => <mesh key={side} position={[side * 0.35, 1.95, 0.35]} scale={[0.16, 0.1, 0.1]}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial color="#8C4A36" /></mesh>)}
        <Rod p={[1.4, 1.1, 0.6]} h={2.2} r={0.05} c="#4CB84C" />
        {[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[1.4 + Math.cos(i * 1.26) * 0.28, 2.3 + Math.sin(i * 1.26) * 0.28, 0.6]}><sphereGeometry args={[0.18, 12, 10]} /><meshStandardMaterial color="#FF7FB0" /></mesh>)}
        <mesh position={[1.4, 2.3, 0.62]}><sphereGeometry args={[0.15, 12, 10]} /><meshStandardMaterial color="#FFD23F" /></mesh>
      </>)}
      {s('tongue', [-20.8, 0, 1.4], <>
        <B s={[1.6, 1.6, 1.6]} p={[0, 0, 0]} c="#FFB4C2" />
        <mesh position={[0, 1.85, 0.1]} rotation-x={-1.3} scale={[0.85, 1.3, 0.25]}><sphereGeometry args={[1, 32, 20]} /><meshStandardMaterial color="#F0708A" /></mesh>
        <mesh position={[0, 1.95, 0.3]} rotation-x={-1.3}><boxGeometry args={[0.03, 1.6, 0.02]} /><meshStandardMaterial color="#C94A64" /></mesh>
        {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[-0.5 + (i % 5) * 0.25, 2.12, -0.4 + Math.floor(i / 5) * 0.6]}><sphereGeometry args={[0.06, 8, 6]} /><meshStandardMaterial color="#FFC2CF" /></mesh>)}
        <group position={[0.4, 3.2, -0.6]} rotation-z={0.4}>
          <B s={[0.5, 0.9, 0.25]} p={[0, 0, 0]} c="#FF9F1A" />
          <Rod p={[0, -0.35, 0]} h={0.6} r={0.04} c="#E8C99B" />
        </group>
      </>)}
      {s('water-body', [-24.5, 0, 1], <>
        <mesh position={[0, 1.6, 0]}><cylinderGeometry args={[0.95, 0.8, 3.2, 36, 1, true]} /><meshStandardMaterial color="#FFFFFF" transparent opacity={0.35} side={2} depthWrite={false} /></mesh>
        <mesh position={[0, 1.15, 0]}><cylinderGeometry args={[0.88, 0.8, 2.3, 36]} /><meshStandardMaterial color="#5FB4FF" transparent opacity={0.75} /></mesh>
        <mesh ref={ripple} position={[0, 2.32, 0]} rotation-x={-Math.PI / 2}><ringGeometry args={[0.3, 0.4, 32]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        <mesh position={[0, 0.03, 0]}><cylinderGeometry args={[0.82, 0.82, 0.06, 36]} /><meshStandardMaterial color="#DDEFF8" /></mesh>
      </>)}
      {s('sneeze', [-21, 0, 5.4], <>
        <B s={[1.8, 1, 1.1]} p={[0, 0, 0]} c="#7FC8C0" />
        <mesh position={[0, 1.25, 0]} scale={[0.5, 0.45, 0.35]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        <group ref={sneeze} position={[0.6, 2.2, 0.3]}>
          {[[0, 0], [0.45, 0.2], [-0.4, 0.25], [0.15, 0.5], [0.6, -0.2]].map(([x, y], i) => <mesh key={i} position={[x, y, 0]}><sphereGeometry args={[0.3, 14, 10]} /><meshStandardMaterial color="#DCEFFA" transparent opacity={0.85} /></mesh>)}
        </group>
      </>)}

      {/* the right end: a white blood cell guard with a shield (the body's fighters), a big knee with a
          plaster (cuts and scabs), the dome under the lungs that jumps (hiccups), a big arm with goosebumps,
          a runner's sweat drop, and a little cloud by a bowl of beans (farts) */}
      {s('immune', [21, 0, -4.4], <group ref={guard}>
        <mesh position={[0, 1.6, 0]} scale={[1.2, 1.4, 1]}><sphereGeometry args={[1, 32, 24]} /><meshStandardMaterial color="#F4F6FB" roughness={0.5} /></mesh>
        <mesh position={[0, 1.5, 0.35]} scale={[0.45, 0.4, 0.45]}><sphereGeometry args={[1, 20, 16]} /><meshStandardMaterial color="#B9A8E6" /></mesh>
        {[1, -1].map((side) => <mesh key={side} position={[side * 0.4, 2.3, 0.88]}><sphereGeometry args={[0.13, 12, 10]} /><meshStandardMaterial color="#1B1B1B" /></mesh>)}
        <mesh position={[1.25, 1.5, 0.45]} rotation-y={-0.5} scale={[1, 1.2, 1]}><cylinderGeometry args={[0.6, 0.6, 0.12, 6]} /><meshStandardMaterial color="#3B7FD0" /></mesh>
      </group>)}
      {s('scab', [24.8, 0, -3.6], <>
        <Rod p={[0, 1.6, 0]} h={1.8} r={0.55} c="#F2B8A0" rz={0.5} />
        <Rod p={[0.95, 0.75, 0]} h={1.5} r={0.5} c="#F2B8A0" rz={-0.3} />
        <mesh position={[0.4, 2.15, 0]} scale={[0.75, 0.6, 0.62]}><sphereGeometry args={[1, 24, 18]} /><meshStandardMaterial color="#F2B8A0" /></mesh>
        <B s={[0.9, 0.5, 0.06]} p={[0.45, 1.9, 0.6]} c="#E8B27A" />
        <mesh position={[0.45, 2.15, 0.64]} scale={[0.18, 0.13, 0.04]}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial color="#8C4A36" /></mesh>
      </>)}
      {s('hiccups', [13.6, 0, -4.8], <>
        <Rod p={[0, 1.3, 0]} h={2.6} r={0.12} c="#B07A4A" />
        {[1, -1].map((side) => <mesh key={side} position={[side * 0.65, 3.6, 0]} scale={[0.55, 0.85, 0.5]}><sphereGeometry args={[1, 24, 18]} /><meshStandardMaterial color="#F48FA0" /></mesh>)}
        <group ref={dome}><mesh position={[0, 2.75, 0]} rotation-x={Math.PI} scale={[1.4, 0.45, 0.9]}><sphereGeometry args={[1, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#E2554F" side={2} /></mesh></group>
      </>)}
      {s('goosebumps', [24.8, 0, 4.6], <>
        <B s={[1.6, 0.4, 1.2]} p={[0, 0, 0]} c="#B07A4A" />
        <Rod p={[0, 1.9, 0]} h={2.8} r={0.5} c="#F2B8A0" />
        {Array.from({ length: 9 }, (_, i) => (
          <group key={i} position={[Math.cos(i * 2.1) * 0.48, 1.1 + i * 0.3, 0.2 + Math.sin(i * 2.1) * 0.25]}>
            <mesh scale={0.09}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#E9A088" /></mesh>
            <mesh ref={(m) => { hairs.current[i] = m }} position={[0, 0.02, 0]}><boxGeometry args={[0.025, 0.35, 0.025]} /><meshStandardMaterial color="#5B3A28" /></mesh>
          </group>
        ))}
        <mesh position={[0.9, 3.8, 0.3]} scale={0.3}><octahedronGeometry args={[1]} /><meshStandardMaterial color="#BFE3F5" /></mesh>
      </>)}
      {s('sweat', [21.2, 0, 1.4], <>
        <mesh position={[0, 3.6, 0]} scale={[0.9, 0.9, 0.8]}><sphereGeometry args={[1, 28, 20]} /><meshStandardMaterial color="#FFD9A8" /></mesh>
        <mesh position={[0, 4.15, 0]} rotation-x={Math.PI / 2} scale={[1, 0.85, 1]}><torusGeometry args={[0.85, 0.12, 10, 32]} /><meshStandardMaterial color="#E6261F" /></mesh>
        <Rod p={[0, 1.4, 0]} h={2.6} r={0.12} c="#B07A4A" />
        <mesh ref={drip} position={[0.75, 3.2, 0.4]} scale={[0.18, 0.26, 0.18]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#5FB4FF" transparent opacity={0.85} /></mesh>
      </>)}
      {s('fart', [20.4, 0, 5.6], <>
        <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.8, 0.55, 0.7, 28]} /><meshStandardMaterial color="#F4F6FB" /></mesh>
        {Array.from({ length: 8 }, (_, i) => <mesh key={i} position={[Math.cos(i) * 0.4, 0.72, Math.sin(i) * 0.4]} scale={[0.16, 0.1, 0.1]}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#A0522D" /></mesh>)}
        <group ref={puff} position={[0, 1.2, 0]}>
          {[[0, 0], [0.4, 0.15], [-0.35, 0.2], [0.1, 0.4]].map(([x, y], i) => <mesh key={i} position={[x, y, 0]}><sphereGeometry args={[0.3, 14, 10]} /><meshStandardMaterial color="#B8E07A" transparent opacity={0.75} /></mesh>)}
        </group>
      </>)}


      {!tour && <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} anchor={ANCHOR} />}
    </>
  )
}

/** Keeps the whole room in view; a tall phone shows the kid, and two fingers slide. */
function Fit() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360) * (size.width / size.height)
    const d = Math.max((size.width < size.height ? 6.5 : 30.5) / tan, 21)
    camera.position.copy(new Vector3(0, 6.2, 0).add(new Vector3(0, 0.12, 1).normalize().multiplyScalar(d)))
  }, [camera, size.width, size.height])
  return null
}

/** ids: the shelf's topics that exist. A phone gets the tour (see TourCamera); a bigger screen the free room with bubbles. */
export default function Body3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const spots = useRef<Record<string, Group | null>>({})
  const { held, props } = useHold()
  const live = new Set(ids.filter((id) => id in names))
  const phone = usePhone()
  const tour = useTour('body', [...live])
  const swipe = useSwipe(tour.step)
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className={phone ? 'world-tour' : undefined}>
      <div className={phone ? 'street3d world-body tour' : 'street3d world-body'} role="group" {...(phone ? swipe : props)}
        aria-label={phone ? '3D 人體：滑一下看下一個 A 3D body: swipe to see the next thing' : '3D 人體：點身體的部分打開主題 A 3D body: tap a part to open its topic'}>
        <Canvas shadows="soft" camera={{ position: [0, 9, 30], fov: 42 }} dpr={[1, 2]}>
          <TourCtx.Provider value={phone ? tour : null}>
            {!phone && <Fit />}
            <World live={live} pins={pins} still={still} held={held} spots={spots} tour={phone} />
            {phone ? <TourCamera spots={spots} ids={[...live]} at={tour.at} still={still} onOrder={tour.setOrder} /> : (
              <OrbitControls target={[0, 6.2, 0]} enableDamping minDistance={8} maxDistance={50} screenSpacePanning={false}
                onChange={(e) => {
                  // Sliding stays in the room: only left and right.
                  const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
                  if (t) t.set(Math.max(-22, Math.min(22, t.x)), 6.2, 0)
                }}
                minPolarAngle={0.9} maxPolarAngle={1.62} minAzimuthAngle={-1.1} maxAzimuthAngle={1.1} />
            )}
          </TourCtx.Provider>
        </Canvas>
        {phone ? <TourSteps step={tour.step} /> : <>
          <BubbleLinks live={live} pins={pins} names={names} />
          <p className="scene-hint">一指轉，兩指滑或縮放，點身體或泡泡；手放上去，會動的東西會停 One finger turns, two slide or zoom. Touch it and moving things stop</p>
        </>}
      </div>
      {phone && <TourCard at={tour.at} order={tour.order} names={names} />}
    </div>
  )
}

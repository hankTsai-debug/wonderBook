import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type PointerEvent as FingerEvent, type ReactNode, type RefObject, useEffect, useMemo, useRef, useState } from 'react'
import { Box3, CatmullRomCurve3, type Group, type Mesh, type MeshStandardMaterial, type PerspectiveCamera, SphereGeometry, TubeGeometry, Vector3 } from 'three'
import { findTopic } from '../../content/index.ts'
import { loadLevel } from '../../level.ts'
import { BODY_ZONES, NAMES } from '../worldNames.ts'
import { B, Egg, Glints, glow, Rod, type Spots, useGlow, useHold, useSwipe, useTour, type V3 } from '../world3d.tsx'
import { SCENES } from './index.ts'
import WorldHint from '../WorldHint.tsx'

// 人體 shelf page, as a split view. On one side stands a big, friendly, see-through kid, with every
// topic in its place on or in the body: the brain, eyes and mouth in the head; the heart and lungs in
// the chest; a blood vessel, nerves, nails and germs on the arms and hands; a plaster on a knee; and a
// few everyday things (a pillow, a glass of water, a height chart, a bowl of fruit and vegetables) round the feet. On the other side
// is the picked topic, big: its own animated scene, a line from it, and a big button that opens it.
// Only the picked part glows and has a name tag, so labels never cover each other. A child picks a part
// by tapping it, by the ‹ › buttons, by a swipe across the scene, or by a zone button (頭 胸口 …).
// Dragging the body turns it. The kid's parts move (the heart beats, the lungs breathe, the eyes
// blink); while a finger or the mouse is on the body they stop.

const names = NAMES.body
const SKIN = '#FFC9A3', BONE = '#F6EEDC'
const ORDER: string[] = BODY_ZONES.flatMap((z) => [...z.ids])
const zoneOf = (id: string) => BODY_ZONES.find((z) => (z.ids as readonly string[]).includes(id)) ?? BODY_ZONES[0]
// How close the camera comes for each zone (1 shows the whole kid and the things at its feet), and
// which way it looks: parts at the back (kidneys, a fart) are seen from behind.
const ZOOM: Record<string, number> = { head: 0.62, chest: 0.85, belly: 0.85, arms: 0.9, legs: 0.85, day: 1 }
// Where the tag points, for a part whose middle is somewhere else (the ears' middle is in the brain).
const ANCHOR: Record<string, V3> = { ears: [2.25, 10.3, 0], nerves: [-2.52, 5.2, 0.15], bones: [1.2, 7.95, 0.35], blood: [2.3, 6.1, 0.3] }
// Small parts: the camera comes close, so they are more than a few dots on a phone.
const SMALL = new Set(['nails', 'fingerprints', 'germs', 'goosebumps', 'numb', 'belly-button', 'sweat', 'teeth', 'tongue', 'scab', 'immune', 'voice', 'skin', 'nose', 'sneeze', 'joints'])
const TURN: Record<string, number> = { kidneys: 2.5, fart: 2.7, ears: 0.9, hair: 0.3, sweat: 0.35, sneeze: -0.45, voice: 0.35, 'belly-button': 0.2 }

/** The part under the mouse or pen, and since when (performance.now()); id '' for none. */
type Hover = RefObject<{ id: string; since: number }>

/** One topic's part of the body. A tap picks it; a tap on the picked part opens its topic. */
function Part({ id, at = [0, 0, 0], live, spots, pick, picked, hover, children }: {
  id: string; at?: V3; live: boolean; spots: Spots; pick: (id: string) => void; picked: string; hover: Hover; children: ReactNode
}) {
  const g = useRef<Group>(null)
  // The picked part glows already (see BodyCamera).
  const shine = useGlow(id, g, live, picked === id)
  useEffect(() => {
    const all = spots.current
    all[id] = g.current
    return () => { all[id] = null }
  }, [id, spots])
  const tap = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    // A drag that turns the body is not a tap.
    if (!live || e.delta >= 8) return
    shine.tapped()
    if (picked === id) window.location.hash = id
    else pick(id)
  }
  const over = (on: boolean) => (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    shine.over(on, e.pointerType)
    // A mouse or pen on a part names it (see BodyCamera); a finger names a part by picking it.
    if (on && live && e.pointerType !== 'touch') hover.current = { id, since: performance.now() }
    else if (hover.current.id === id) hover.current = { id: '', since: performance.now() }
    document.body.style.cursor = on && live ? 'pointer' : ''
  }
  return <group ref={g} position={at} onClick={tap} onPointerOver={over(true)} onPointerOut={over(false)}>{children}</group>
}

/** An invisible ball round a small part, so a finger can hit it. */
function Hit({ p, r }: { p: V3; r: number }) {
  return <mesh position={p}><sphereGeometry args={[r, 12, 8]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>
}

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

/** A tube through some points, for a blood vessel or a nerve. */
function useTube(pts: V3[], r: number) {
  return useMemo(() => {
    const curve = new CatmullRomCurve3(pts.map((q) => new Vector3(...q)))
    return { curve, tube: new TubeGeometry(curve, 120, r, 10) }
  // The points are fixed for each tube.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/** A germ: a green ball with little bumps all round. */
const GERM = (() => {
  const g = new SphereGeometry(1, 20, 14)
  const pos = g.getAttribute('position')
  const v = new Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    v.multiplyScalar(1 + 0.18 * Math.max(0, Math.sin(v.x * 9) * Math.sin(v.y * 9) * Math.sin(v.z * 9)))
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  g.computeVertexNormals()
  return g
})()

// Where things sit on the arms: a point a share `u` of the way down an arm, from the shoulder to the wrist.
const arm = (side: number, u: number, z = 0): V3 => [side * (1.84 + 0.82 * u), 7.85 - 3.2 * u, z]
const FRIENDS = ['#F6D7C3', '#E8B894', '#C68863', '#8D5A3B', '#5C3A24']

function World({ live, still, held, spots, pick, picked, hover }: {
  live: Set<string>; still: boolean; held: RefObject<boolean>; spots: Spots; pick: (id: string) => void; picked: string; hover: Hover
}) {
  const heart = useRef<Group>(null)
  const lungs = useRef<(Group | null)[]>([])
  const belly = useRef<Group>(null)
  const lids = useRef<(Group | null)[]>([])
  const mouth = useRef<Group>(null)
  const sneeze = useRef<Group>(null)
  const drop = useRef<Mesh>(null)
  const rings = useRef<(Mesh | null)[]>([])
  const dome = useRef<Mesh>(null)
  const cells = useRef<(Mesh | null)[]>([])
  const guard = useRef<Group>(null)
  const biceps = useRef<Mesh>(null)
  const spark = useRef<Mesh>(null)
  const hairs = useRef<(Group | null)[]>([])
  const germs = useRef<(Mesh | null)[]>([])
  const soap = useRef<(Mesh | null)[]>([])
  const print = useRef<Group>(null)
  const pee = useRef<Mesh>(null)
  const gas = useRef<(Mesh | null)[]>([])
  const pad = useRef<Mesh>(null)
  const tingle = useRef<(Mesh | null)[]>([])
  const mark = useRef<Mesh>(null)
  const zzz = useRef<(Group | null)[]>([])
  const ripple = useRef<Mesh>(null)
  const ball = useRef<Mesh>(null)
  const friends = useRef<(Group | null)[]>([])
  const time = useRef(1)
  const brain = useBrain()
  const gut = useGut()
  const cochlea = useCochlea()
  // The artery goes from the heart, over the shoulder and down the arm; the vein comes back beside it.
  const artery = useTube([[0.45, 7.1, 0.5], [1.3, 7.75, 0.3], arm(1, 0.15, 0.3), arm(1, 0.5, 0.28), arm(1, 0.85, 0.26), [2.75, 4.5, 0.2]], 0.07)
  const vein = useTube([[2.65, 4.45, 0.05], arm(1, 0.85, 0.06), arm(1, 0.5, 0.08), arm(1, 0.15, 0.1), [1.2, 7.6, 0.1], [0.1, 7.0, 0.2]], 0.065)
  // A nerve leaves the spinal cord, goes over the shoulder and down the arm to the fingers.
  const nerve = useTube([[-0.1, 7.6, -0.5], [-1.2, 7.8, -0.1], arm(-1, 0.15, 0.05), arm(-1, 0.55, 0.12), arm(-1, 0.95, 0.12), [-2.75, 4.1, 0.12], [-2.75, 3.85, 0.1]], 0.045)

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    // The heart beats a little faster than once a second, like a child's heart at rest.
    const beat = still ? 0 : Math.max(0, Math.sin(t * Math.PI * 2.2)) ** 6
    heart.current?.scale.setScalar(1 + beat * 0.1)
    // The lungs fill and empty about every four seconds.
    const breath = still ? 0 : Math.sin(t * 1.5) * 0.07
    lungs.current.forEach((g) => g?.scale.set(1 + breath, 1 + breath * 0.6, 1 + breath))
    const churn = still ? 0 : Math.sin(t * 1.6)
    belly.current?.scale.set(1 + churn * 0.06, 1 - churn * 0.07, 1 + churn * 0.04)
    // The eyelids blink about every three seconds; a blink is very quick.
    const b = t % 3.2
    lids.current.forEach((g) => { if (g) g.rotation.x = !still && b > 3 ? 1.5 - Math.abs(b - 3.1) * 8 : -0.55 })
    // Now and then the mouth opens wide in a slow yawn.
    const y = t % 9
    if (mouth.current) mouth.current.scale.y = still || y < 6 ? 1 : 1 + Math.sin(((y - 6) / 3) * Math.PI) * 1.4
    // A sneeze cloud bursts from the nose, grows and fades.
    if (sneeze.current) {
      const k = still ? 0.5 : (t * 0.35) % 1
      sneeze.current.position.set(-k * 0.9, -k * 0.25, k * 1.4)
      sneeze.current.scale.setScalar(k < 0.12 ? k * 6 : 0.7 + k * 0.6)
      sneeze.current.visible = still || k < 0.85
    }
    // A sweat drop runs down the forehead.
    if (drop.current) { const k = still ? 0.3 : (t * 0.3) % 1; drop.current.position.y = 11.45 - k * 0.7; drop.current.visible = still || k < 0.9 }
    // The voice box hums: rings leave the throat.
    rings.current.forEach((m, i) => {
      if (!m) return
      const k = still ? i / 3 : (t * 0.7 + i / 3) % 1
      m.position.z = 0.75 + k * 1.1
      m.scale.setScalar(0.6 + k * 0.9)
      ;(m.material as MeshStandardMaterial).opacity = Math.sin(k * Math.PI) * 0.85
    })
    // Hic! The dome under the lungs jumps down every two seconds.
    const hic = t % 2.2
    if (dome.current) dome.current.position.y = 5.72 - (!still && hic < 0.25 ? 0.22 * Math.sin((hic / 0.25) * Math.PI) : 0)
    // Red blood cells run down the artery to the hand.
    cells.current.forEach((m, i) => {
      if (!m) return
      const u = ((still ? 0 : t * 0.12) + i / cells.current.length) % 1
      m.position.copy(artery.curve.getPointAt(u))
      m.rotation.set(t + i, i, t * 0.5)
    })
    // The white blood cell hops at the germ beside it.
    if (guard.current) guard.current.position.x = still ? 0 : Math.max(0, Math.sin(t * 2)) * 0.12
    // The biceps bulges and relaxes; a message runs down the nerve to the fingers.
    biceps.current?.scale.set(0.27 * (1 + (still ? 0.2 : (Math.sin(t * 1.4) + 1) * 0.12)), 0.62, 0.27 * (1 + (still ? 0.2 : (Math.sin(t * 1.4) + 1) * 0.12)))
    if (spark.current) spark.current.position.copy(nerve.curve.getPointAt(still ? 0.5 : (t * 0.45) % 1))
    // The little hairs on the forearm stand up and lie down: goosebumps in the cold.
    const cold = still ? 1 : (Math.sin(t * 0.9) + 1) / 2
    hairs.current.forEach((m) => { if (m) m.rotation.x = 1.2 * (1 - cold) })
    // Germs wiggle on the hand, and soap bubbles rise.
    germs.current.forEach((m, i) => m?.rotation.set(t * 0.8 + i, t * 0.6, 0))
    soap.current.forEach((m, i) => {
      if (!m) return
      const k = still ? i / 4 : (t * 0.35 + i / 4) % 1
      m.position.set(2.95 + (i % 2) * 0.2, 4.2 + k * 1.1, 0.35 + (i % 3) * 0.08)
      m.scale.setScalar(k < 0.9 ? 0.6 + k * 0.6 : 0.01)
    })
    // The fingerprint turns slowly, so its swirl shows.
    if (print.current) print.current.rotation.z = still ? 0 : t * 0.3
    // A drop of pee runs from the kidneys to the bladder.
    if (pee.current) { const k = still ? 0.5 : (t * 0.4) % 1; pee.current.position.set(0.6 - k * 0.55, 4.9 - k * 0.95, -0.45 + k * 0.35) }
    // A little puff of gas floats out behind and fades.
    gas.current.forEach((m, i) => {
      if (!m) return
      const k = still ? 0.4 + i * 0.1 : (t * 0.25 + i * 0.12) % 1
      m.position.set((i - 1) * 0.22, 3.95 + k * 0.5 + (i % 2) * 0.1, -1.25 - k * 1.1)
      m.scale.setScalar(0.5 + k)
      ;(m.material as MeshStandardMaterial).opacity = (1 - k) * 0.7
    })
    // The knee's cushion glows softly, a scab's pad shines, and pins and needles twinkle on the foot.
    if (pad.current) pad.current.scale.setScalar(still ? 1 : 1 + Math.sin(t * 2) * 0.06)
    tingle.current.forEach((m, i) => m?.scale.setScalar(still ? 0.8 : 0.4 + Math.abs(Math.sin(t * 3 + i * 1.7)) * 0.8))
    // The pencil mark on the height chart creeps up, slowly, and starts again.
    if (mark.current) mark.current.position.y = 11.4 + (still ? 0.4 : ((t * 0.08) % 1) * 1)
    // The sleepy Zzz float up over the pillow and fade.
    zzz.current.forEach((g, i) => {
      if (!g) return
      const k = still ? i / 3 : (t * 0.25 + i / 3) % 1
      g.position.set(0.4 + k * 0.9, 1.1 + k * 1.8, 0)
      g.scale.setScalar(0.3 + k * 0.4)
      g.visible = still || k < 0.9
    })
    ripple.current?.scale.setScalar(still ? 1 : 1 + Math.sin(t * 2) * 0.05)
    if (ball.current) ball.current.position.y = 0.35 + (still ? 0 : Math.abs(Math.sin(t * 2.6)) * 0.8)
    friends.current.forEach((g, i) => { if (g) g.position.y = still ? 0 : Math.max(0, Math.sin(t * 2.4 - i * 0.6)) * 0.12 })
  })

  const s = (id: string, where: V3, children: ReactNode) => (
    <Part id={id} at={where} live={live.has(id)} spots={spots} pick={pick} picked={picked} hover={hover}>{children}</Part>
  )

  return (
    <>
      <color attach="background" args={['#DDEFF0']} />
      <hemisphereLight args={['#FFFFFF', '#C9A77E', 1.6]} />
      <directionalLight position={[-6, 18, 14]} intensity={1.8} castShadow shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={15} shadow-camera-bottom={-2} />
      <directionalLight position={[6, 8, -12]} intensity={0.6} />

      {/* a round mat to stand on */}
      <mesh rotation-x={-Math.PI / 2} receiveShadow><circleGeometry args={[7, 72]} /><meshStandardMaterial color="#9FD6CF" roughness={0.9} /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 0]}><ringGeometry args={[6.3, 6.55, 72]} /><meshStandardMaterial color="#FFFFFF" /></mesh>

      {/* the see-through kid */}
      <group>
        <SkinPart s={[2.2, 2.15, 2.1]} p={[0, 10.4, 0]} />
        <SkinRod p={[0, 8.2, 0]} h={0.5} r={0.6} />
        <SkinPart s={[1.85, 2.15, 1.25]} p={[0, 6.4, 0]} />
        <SkinPart s={[1.55, 0.95, 1.1]} p={[0, 4.55, 0]} />
        {[1, -1].map((side) => (
          <group key={side}>
            <SkinRod p={[side * 2.25, 6.25, 0]} h={2.4} r={0.45} rz={side * 0.25} />
            <SkinPart s={[0.42, 0.45, 0.3]} p={[side * 2.72, 4.45, 0]} />
            {/* four fingers and a thumb */}
            {[-0.24, -0.08, 0.08, 0.24].map((x) => <SkinRod key={x} p={[side * 2.72 + x, 3.98 - Math.abs(x) * 0.25, 0.05]} h={0.32} r={0.075} />)}
            <SkinRod p={[side * 2.72 - side * 0.42, 4.35, 0.22]} h={0.25} r={0.08} rz={-side * 0.9} />
            <SkinRod p={[side * 0.72, 2.5, 0]} h={3.2} r={0.55} />
          </group>
        ))}
      </group>
      {/* the face's cheeks, the eyebrows, the shoes */}
      {[1, -1].map((side) => (
        <group key={side}>
          <mesh position={[side * 1.3, 9.75, 1.5]} scale={[1, 0.6, 0.3]}><sphereGeometry args={[0.3, 20, 12]} /><meshStandardMaterial color="#FF8FA3" transparent opacity={0.8} /></mesh>
          <mesh position={[side * 0.75, 10.95, 1.86]} rotation-z={side * 0.12} scale={[1, 0.3, 0.3]}><sphereGeometry args={[0.3, 16, 10]} /><meshStandardMaterial color="#6B4428" /></mesh>
          <Egg s={[0.55, 0.35, 0.85]} p={[side * 0.75, 0.32, 0.25]} c="#E6503A" />
          <B s={[0.9, 0.08, 0.2]} p={[side * 0.75, 0.55, 0.65]} c="#FFFFFF" />
        </group>
      ))}

      {/* ---- the head ---- */}
      {s('hair', [0, 0, 0], <>
        {[-0.5, 0, 0.5].map((x, i) => <mesh key={x} position={[x * 0.8, 12.5, -0.3 + i * 0.1]} rotation-z={-x} scale={[0.6, 0.35, 0.5]}><sphereGeometry args={[0.6, 20, 14]} /><meshStandardMaterial color="#6B4428" /></mesh>)}
        <mesh position={[-1.35, 12.05, 0.6]} rotation-z={0.7} scale={[0.5, 0.3, 0.45]}><sphereGeometry args={[0.6, 20, 14]} /><meshStandardMaterial color="#6B4428" /></mesh>
      </>)}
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

      {/* the eyes, and the eyelids that blink to clean and wet them */}
      {s('eyes', [0, 0, 0], <>
        {[1, -1].map((side) => (
          <group key={side} position={[side * 0.75, 10.35, 1.64]}>
            <mesh><sphereGeometry args={[0.32, 24, 18]} /><meshStandardMaterial color="#FFFFFF" roughness={0.25} /></mesh>
            <mesh position={[0, 0, 0.22]} scale={[1, 1, 0.5]}><sphereGeometry args={[0.17, 20, 14]} /><meshStandardMaterial color="#3F8FD0" /></mesh>
            <mesh position={[0, 0, 0.29]}><sphereGeometry args={[0.08, 14, 10]} /><meshStandardMaterial color="#14182A" /></mesh>
            <mesh position={[-0.06, 0.07, 0.33]}><sphereGeometry args={[0.03, 8, 6]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
          </group>
        ))}
      </>)}
      {s('blinking', [0, 0, 0], <>
        {[1, -1].map((side, i) => (
          <group key={side} position={[side * 0.75, 10.35, 1.64]}>
            <group ref={(g) => { lids.current[i] = g }} rotation-x={-0.55}>
              <mesh><sphereGeometry args={[0.35, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#F7B48E" side={2} /></mesh>
              {[-0.2, -0.07, 0.07, 0.2].map((x) => <Rod key={x} p={[x, 0.02, 0.36]} h={0.12} r={0.015} c="#2B2238" rz={-x * 2} />)}
            </group>
          </group>
        ))}
      </>)}
      {s('ears', [0, 0, 0], <>
        {[1, -1].map((side) => <Egg key={side} s={[0.22, 0.5, 0.36]} p={[side * 2.2, 10.25, 0]} c="#F7B48E" />)}
        {/* the cochlea, the snail shell deep inside the ear */}
        <mesh geometry={cochlea} position={[1.72, 10.05, 0.25]} scale={0.6}><meshStandardMaterial color="#F28FA0" /></mesh>
      </>)}
      {s('nose', [0, 9.85, 1.95], <>
        <Egg s={[0.26, 0.32, 0.3]} c="#F7B48E" />
        {[1, -1].map((side) => <mesh key={side} position={[side * 0.1, -0.2, 0.18]}><sphereGeometry args={[0.05, 10, 8]} /><meshStandardMaterial color="#B5654A" /></mesh>)}
      </>)}
      {/* a sneeze cloud from the nose */}
      {s('sneeze', [-0.2, 9.75, 2.35], <>
        <group ref={sneeze}>
          {[[0, 0, 0, 0.22], [0.2, 0.12, 0.05, 0.16], [-0.18, 0.1, 0.08, 0.17], [0.02, -0.14, 0.1, 0.15]].map(([x, y, z, r]) => <mesh key={`${x}${y}`} position={[x, y, z]}><sphereGeometry args={[r, 16, 12]} /><meshStandardMaterial color="#FFFFFF" transparent opacity={0.85} /></mesh>)}
        </group>
        <Hit p={[-0.3, 0, 0.5]} r={0.45} />
      </>)}
      {s('sweat', [1.15, 0, 1.55], <>
        <mesh ref={drop} position={[0, 11.45, 0]}><sphereGeometry args={[0.11, 16, 12]} /><meshStandardMaterial color="#8FD3FF" roughness={0.1} transparent opacity={0.9} /></mesh>
        <Hit p={[0, 11.1, 0.1]} r={0.4} />
      </>)}
      {/* the mouth: the lips open in a yawn; teeth on top and the tongue below */}
      {s('yawn', [0, 9.34, 1.79], <>
        <group ref={mouth}>
          <mesh scale={[0.46, 0.22, 0.1]}><sphereGeometry args={[1, 24, 16]} /><meshStandardMaterial color="#7A2335" /></mesh>
          <mesh scale={[0.5, 0.26, 0.1]} position={[0, 0, -0.02]}><torusGeometry args={[0.92, 0.12, 10, 32]} /><meshStandardMaterial color="#D9566B" /></mesh>
        </group>
      </>)}
      {s('teeth', [0, 9.46, 1.85], <>
        {[-0.21, -0.07, 0.07, 0.21].map((x) => <B key={x} s={[0.12, 0.1, 0.06]} p={[x, -0.06, 0]} c="#FFFFFF" />)}
      </>)}
      {s('tongue', [0, 9.24, 1.84], <>
        <mesh scale={[0.26, 0.09, 0.08]}><sphereGeometry args={[1, 20, 12]} /><meshStandardMaterial color="#F07E93" /></mesh>
      </>)}

      {/* ---- the neck and chest ---- */}
      {s('voice', [0, 8.3, 0.32], <>
        <mesh rotation-x={Math.PI / 2}><torusGeometry args={[0.17, 0.07, 10, 24]} /><meshStandardMaterial color="#FFD23F" /></mesh>
        {[0, 1, 2].map((i) => <mesh key={i} ref={(m) => { rings.current[i] = m }}><torusGeometry args={[0.2, 0.025, 6, 28]} /><meshStandardMaterial color="#FFD23F" transparent /></mesh>)}
        <Hit p={[0, 0, 0.6]} r={0.4} />
      </>)}
      {/* the diaphragm: a dome of muscle under the lungs; a hiccup makes it jump */}
      {s('hiccups', [0, 0, 0], (
        <mesh ref={dome} position={[0, 5.72, 0.05]} scale={[1.5, 0.38, 0.95]}>
          <sphereGeometry args={[1, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#E8707E" transparent opacity={0.75} side={2} />
        </mesh>
      ))}

      {/* ---- the belly ---- */}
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

      {/* the kidneys, at the back, clean the blood and send pee down to the bladder */}
      {s('kidneys', [0, 0, 0], <>
        {[1, -1].map((side) => <Egg key={side} s={[0.26, 0.42, 0.2]} p={[side * 0.82, 5.05, -0.5]} r={[0, 0, side * 0.25]} c="#B5475B" />)}
        {[1, -1].map((side) => <Rod key={side} p={[side * 0.45, 4.45, -0.3]} h={1} r={0.03} c="#F2D46B" rz={side * 0.45} />)}
        <Egg s={[0.32, 0.25, 0.26]} p={[0, 3.85, -0.05]} c="#F2D46B" />
        <mesh ref={pee}><sphereGeometry args={[0.06, 10, 8]} /><meshStandardMaterial color="#FFE066" /></mesh>
      </>)}
      {s('belly-button', [0, 4.75, 1.07], <>
        <mesh><torusGeometry args={[0.09, 0.035, 8, 20]} /><meshStandardMaterial color="#E39A82" /></mesh>
        <mesh position={[0, 0, -0.02]}><circleGeometry args={[0.08, 16]} /><meshStandardMaterial color="#B5654A" /></mesh>
        <Hit p={[0, 0, 0]} r={0.3} />
      </>)}
      {/* a little puff of gas behind: everyone farts */}
      {s('fart', [0, 0, 0], <>
        {[0, 1, 2].map((i) => <mesh key={i} ref={(m) => { gas.current[i] = m }}><sphereGeometry args={[0.2, 16, 12]} /><meshStandardMaterial color="#C8E68C" transparent /></mesh>)}
        <Hit p={[0, 4.3, -1.7]} r={0.6} />
      </>)}

      {/* ---- the arms and hands ---- */}
      {/* on the kid's left arm (on the right as you look): a blood vessel, a white blood cell, cut-open skin, goosebumps, germs */}
      {s('blood', [0, 0, 0], <>
        <mesh geometry={artery.tube}><meshStandardMaterial color="#E23B4E" /></mesh>
        <mesh geometry={vein.tube}><meshStandardMaterial color="#5A7BD8" /></mesh>
        {Array.from({ length: 7 }, (_, i) => <mesh key={i} ref={(m) => { cells.current[i] = m }} scale={[1, 1, 0.45]}><sphereGeometry args={[0.07, 12, 8]} /><meshStandardMaterial color="#C21F35" /></mesh>)}
      </>)}
      {s('immune', arm(1, 0.38, 0.5), <>
        <group ref={guard}>
          <mesh geometry={GERM} scale={0.17}><meshStandardMaterial color="#FFFFFF" roughness={0.5} /></mesh>
          {[1, -1].map((x) => <mesh key={x} position={[x * 0.05, 0.04, 0.15]}><sphereGeometry args={[0.025, 8, 6]} /><meshBasicMaterial color="#2B2238" /></mesh>)}
        </group>
        <mesh geometry={GERM} position={[0.3, -0.05, 0]} scale={0.08}><meshStandardMaterial color="#7CC242" /></mesh>
        <Hit p={[0.1, 0, 0]} r={0.35} />
      </>)}
      {s('skin', arm(1, 0.1, 0.42), <group rotation-z={0.25}>
        {/* a little block of skin cut open: the top layer, the middle layer, the fat underneath */}
        <B s={[0.5, 0.06, 0.26]} p={[0, 0.2, 0]} c="#F7B48E" />
        <B s={[0.5, 0.11, 0.26]} p={[0, 0.09, 0]} c="#F28FA0" />
        <B s={[0.5, 0.09, 0.26]} p={[0, 0, 0]} c="#FFE29A" />
      </group>)}
      {s('goosebumps', arm(1, 0.72, 0.38), <group rotation-z={0.25}>
        {Array.from({ length: 6 }, (_, i) => (
          <group key={i} position={[(i % 3 - 1) * 0.14, Math.floor(i / 3) * 0.2 - 0.1, 0.02]}>
            <mesh scale={[1, 1, 0.6]}><sphereGeometry args={[0.05, 10, 8]} /><meshStandardMaterial color="#F7B48E" /></mesh>
            <group ref={(g) => { hairs.current[i] = g }}><Rod p={[0, 0.02, 0.06]} h={0.16} r={0.008} c="#6B4428" rz={0} /></group>
          </group>
        ))}
        <Hit p={[0, 0, 0]} r={0.32} />
      </group>)}
      {s('germs', [0, 0, 0], <>
        {[[2.62, 4.35, 0.32], [2.85, 4.5, 0.3], [2.75, 4.15, 0.34]].map((p, i) => <mesh key={i} ref={(m) => { germs.current[i] = m }} geometry={GERM} position={p as V3} scale={0.08}><meshStandardMaterial color={['#7CC242', '#B05FD6', '#F2A93B'][i]} /></mesh>)}
        {[0, 1, 2, 3].map((i) => <mesh key={i} ref={(m) => { soap.current[i] = m }}><sphereGeometry args={[0.07, 12, 8]} /><meshStandardMaterial color="#E8F6FF" transparent opacity={0.6} roughness={0.05} /></mesh>)}
        <Hit p={[2.75, 4.35, 0.3]} r={0.38} />
      </>)}
      {/* on the other arm: the biceps, a nerve with a message running down it, the nails, a fingerprint */}
      {s('muscles', arm(-1, 0.32, 0.12), (
        <mesh ref={biceps} rotation-z={-0.25} scale={[0.27, 0.62, 0.27]}><sphereGeometry args={[1, 24, 16]} /><meshStandardMaterial color="#D9484E" roughness={0.6} /></mesh>
      ))}
      {s('nerves', [0, 0, 0], <>
        <mesh geometry={nerve.tube}><meshStandardMaterial color="#FFD23F" /></mesh>
        <mesh ref={spark}><sphereGeometry args={[0.09, 12, 8]} /><meshBasicMaterial color="#FFF6B0" /></mesh>
        <Hit p={arm(-1, 0.75, 0.2)} r={0.3} />
      </>)}
      {s('nails', [0, 0, 0], <>
        {[-0.24, -0.08, 0.08, 0.24].map((x) => <mesh key={x} position={[-2.72 + x, 3.82 - Math.abs(x) * 0.25, 0.13]} scale={[1.25, 1.5, 0.4]}><sphereGeometry args={[0.065, 12, 8]} /><meshStandardMaterial color="#FFC2D1" roughness={0.2} /></mesh>)}
        <Hit p={[-2.72, 3.85, 0.15]} r={0.32} />
      </>)}
      {s('fingerprints', [-2.32, 4.45, 0.4], <>
        <group ref={print}>
          <mesh><circleGeometry args={[0.13, 24]} /><meshStandardMaterial color="#F7B48E" /></mesh>
          {[0.04, 0.07, 0.1].map((r) => <mesh key={r} position={[0, 0, 0.005]}><torusGeometry args={[r, 0.007, 6, 28, Math.PI * 1.6]} /><meshStandardMaterial color="#B5654A" /></mesh>)}
        </group>
        <Hit p={[0, 0, 0]} r={0.28} />
      </>)}

      {/* ---- the legs ---- */}
      {s('joints', [-0.72, 2.25, 0], <>
        <mesh ref={pad} rotation-x={Math.PI / 2}><torusGeometry args={[0.6, 0.06, 10, 40]} /><meshStandardMaterial color="#4CC9F0" transparent opacity={0.85} /></mesh>
        <Hit p={[0, 0, 0.4]} r={0.45} />
      </>)}
      {s('scab', [0.72, 2.35, 0.56], <group rotation-z={0.35}>
        <B s={[0.56, 0.2, 0.04]} p={[0, -0.1, 0]} c="#F2D3A0" />
        <B s={[0.2, 0.14, 0.05]} p={[0, -0.07, 0.005]} c="#FFFFFF" />
        <Hit p={[0, 0, 0]} r={0.35} />
      </group>)}
      {/* pins and needles: sparkles on the foot that went to sleep */}
      {s('numb', [-0.75, 0.6, 0.75], <>
        {[[0, 0.15, 0.2], [0.35, 0.3, 0], [-0.3, 0.35, 0.1], [0.1, 0.55, 0.3]].map((p, i) => (
          <mesh key={i} ref={(m) => { tingle.current[i] = m }} position={p as V3}><octahedronGeometry args={[0.1]} /><meshStandardMaterial color="#FFD23F" emissive="#FFB400" emissiveIntensity={0.5} /></mesh>
        ))}
        <Hit p={[0, 0.25, 0.1]} r={0.45} />
      </>)}

      {/* ---- every day, round the feet ---- */}
      {/* a height chart beside the kid, with a pencil mark that creeps up */}
      {s('growing', [5.8, 0, -0.4], <>
        <B s={[0.9, 13, 0.12]} c="#FFFFFF" />
        {Array.from({ length: 13 }, (_, i) => <B key={i} s={[i % 2 ? 0.35 : 0.6, 0.06, 0.06]} p={[-0.15, 0.5 + i, 0.08]} c={['#E6261F', '#FFB400', '#4CB84C', '#2F8FDB'][i % 4]} />)}
        <mesh ref={mark} position={[0.15, 11.6, 0.1]}><boxGeometry args={[0.8, 0.12, 0.06]} /><meshStandardMaterial color="#8E4FC0" /></mesh>
      </>)}
      {/* a pillow and a little blanket, with Zzz */}
      {s('sleep', [-4.3, 0, 0.6], <>
        <B s={[2.2, 0.25, 1.4]} c="#6FA8DC" />
        <Egg s={[0.75, 0.25, 0.45]} p={[0, 0.5, -0.3]} c="#FFF8E7" />
        {[0, 1, 2].map((i) => <group key={i} ref={(g) => { zzz.current[i] = g }}><Zed /></group>)}
      </>)}
      {/* a big glass of water */}
      {s('water-body', [-3.1, 0, 2.8], <>
        <mesh position={[0, 0.65, 0]}><cylinderGeometry args={[0.42, 0.36, 1.3, 32, 1, true]} /><meshStandardMaterial color="#FFFFFF" transparent opacity={0.35} side={2} /></mesh>
        <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.39, 0.35, 0.95, 32]} /><meshStandardMaterial color="#5EB8F2" transparent opacity={0.85} /></mesh>
        <mesh ref={ripple} position={[0, 0.98, 0]} rotation-x={-Math.PI / 2}><ringGeometry args={[0.15, 0.22, 24]} /><meshBasicMaterial color="#D6F0FF" /></mesh>
      </>)}
      {/* a bowl of fruit and vegetables of many colours: broccoli, a carrot, a tomato, grapes and a banana */}
      {s('fruit-veg', [-0.3, 0, 3.6], <>
        <mesh position={[0, 0.28, 0]}><sphereGeometry args={[0.75, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /><meshStandardMaterial color="#F2F4F7" side={2} /></mesh>
        <mesh position={[0, 0.28, 0]} rotation-x={-Math.PI / 2}><ringGeometry args={[0.68, 0.75, 32]} /><meshStandardMaterial color="#E6E9EE" side={2} /></mesh>
        <Rod p={[-0.3, 0.4, -0.05]} h={0.3} r={0.06} c="#7FB069" />
        {[[-0.38, 0.6, -0.05], [-0.22, 0.62, 0], [-0.3, 0.66, -0.15]].map((p, i) => <mesh key={i} position={p as V3}><sphereGeometry args={[0.13, 14, 10]} /><meshStandardMaterial color="#3E8E3E" /></mesh>)}
        <mesh position={[0.28, 0.45, 0.1]}><sphereGeometry args={[0.2, 18, 12]} /><meshStandardMaterial color="#E6261F" /></mesh>
        {[[0.05, 0.42, 0.3], [0.15, 0.42, 0.35], [0.1, 0.52, 0.32]].map((p, i) => <mesh key={i} position={p as V3}><sphereGeometry args={[0.08, 12, 8]} /><meshStandardMaterial color="#7A3FA0" /></mesh>)}
        <mesh position={[0.15, 0.45, -0.3]} rotation-z={1.2}><coneGeometry args={[0.09, 0.6, 14]} /><meshStandardMaterial color="#F07F1E" /></mesh>
        <mesh position={[-0.05, 0.42, -0.4]} rotation-z={Math.PI / 2} rotation-y={0.4}><capsuleGeometry args={[0.08, 0.5, 6, 12]} /><meshStandardMaterial color="#FFD23F" /></mesh>
      </>)}
      {/* a ball that bounces, and an apple: play and good food make you stronger */}
      {s('stronger', [2.6, 0, 2.8], <>
        <mesh ref={ball} castShadow><sphereGeometry args={[0.35, 24, 16]} /><meshStandardMaterial color="#FF8A3D" /></mesh>
        <mesh position={[0.75, 0.28, 0.1]}><sphereGeometry args={[0.28, 20, 14]} /><meshStandardMaterial color="#E6261F" /></mesh>
        <Rod p={[0.75, 0.6, 0.1]} h={0.15} r={0.025} c="#6B4428" />
      </>)}
      {/* five friends with different skin colours, holding hands */}
      {s('skin-color', [4.9, 0, 1.6], <>
        <B s={[2.1, 0.05, 0.05]} p={[0, 0.62, 0.05]} c="#3F5873" />
        {FRIENDS.map((c, i) => (
          <group key={c} ref={(g) => { friends.current[i] = g }} position={[(i - 2) * 0.48, 0, 0]}>
            <mesh position={[0, 0.45, 0]}><capsuleGeometry args={[0.15, 0.4, 6, 12]} /><meshStandardMaterial color={['#E6261F', '#FFB400', '#4CB84C', '#2F8FDB', '#8E4FC0'][i]} /></mesh>
            <mesh position={[0, 0.98, 0]}><sphereGeometry args={[0.17, 16, 12]} /><meshStandardMaterial color={c} /></mesh>
          </group>
        ))}
      </>)}
    </>
  )
}

const BODY = new Vector3(0, 6.6, 0)

/**
 * Keeps the kid in view and turns it toward the picked part: the camera comes a little closer for
 * the zone (the head, the legs …) and looks from behind for parts at the back. Dragging turns it more.
 * It also lights up the picked part and puts the one name tag over it.
 */
function BodyCamera({ spots, at, still, held, spin, tag, hover, tip }: {
  spots: Spots; at: string; still: boolean; held: RefObject<boolean>; spin: RefObject<number>; tag: RefObject<HTMLDivElement | null>
  hover: Hover; tip: RefObject<HTMLDivElement | null>
}) {
  const { camera, size } = useThree()
  const canvas = useThree((st) => st.gl.domElement)
  // Where a mouse or pen rests on the picture, if it does (not while a button is down: that is a drag).
  const mouse = useRef<{ x: number; y: number } | null>(null)
  useEffect(() => {
    const keep = (e: PointerEvent) => { mouse.current = e.pointerType === 'touch' || e.buttons ? null : { x: e.clientX, y: e.clientY } }
    const gone = () => { mouse.current = null }
    canvas.addEventListener('pointermove', keep)
    canvas.addEventListener('pointerleave', gone)
    return () => { canvas.removeEventListener('pointermove', keep); canvas.removeEventListener('pointerleave', gone) }
  }, [canvas])
  // The pointed-at part, measured once each time the pointer comes to it, and where the camera was a frame ago.
  const pointed = useRef<{ id: string; top: Vector3 }>({ id: '', top: new Vector3() })
  const last = useRef(new Vector3())
  const wasMoving = useRef(false)
  const looked = useRef(0)
  const aim = useRef<{ az: number; d: number; target: Vector3 } | null>(null)
  const seen = useRef<{ id: string; c: Vector3; top: Vector3; g: Group | null }>({ id: '', c: new Vector3(), top: new Vector3(), g: null })
  const drift = useRef(0)
  useEffect(() => () => glow(seen.current.g, 0), [])
  useFrame(({ clock }, dt) => {
    const g = spots.current[at]
    if (!g) return
    const was = seen.current
    if (was.id !== at || was.g !== g) {
      glow(was.g, 0)
      // A part is measured once a visit, so moving bits (a bouncing ball) do not shake the camera.
      const box = new Box3().setFromObject(g)
      const mid = box.getCenter(new Vector3())
      const c = ANCHOR[at] ? new Vector3(...ANCHOR[at]) : mid
      // The tag points a little above the middle of the part, not at the top of a long one (the food pipe).
      seen.current = { id: at, c, top: new Vector3(c.x, ANCHOR[at] || SMALL.has(at) ? c.y : Math.min(box.max.y, c.y + 0.7), c.z), g }
      spin.current = 0
    }
    const { c, top } = seen.current
    glow(g, still ? 0.3 : 0.28 + Math.sin(clock.elapsedTime * 4) * 0.12)
    const cam = camera as PerspectiveCamera
    const half = Math.tan((cam.fov * Math.PI) / 360)
    const zone = zoneOf(at).id
    // A narrow picture (a phone) is filled by the kid alone; the whole mat shows only for the everyday things.
    const d = Math.max(7.6 / half, (zone === 'day' ? 6.6 : 4.4) / (half * cam.aspect)) * (SMALL.has(at) ? 0.42 : ZOOM[zone])
    const target = BODY.clone().lerp(c, SMALL.has(at) ? 0.95 : zone === 'day' ? 0.3 : 0.7)
    if (!still && !held.current) drift.current += Math.min(dt, 0.1)
    const side = zone === 'arms' ? Math.sign(c.x) * 0.45 : 0
    const az = (TURN[at] ?? side) + spin.current + (still ? 0 : Math.sin(drift.current * 0.35) * 0.1)
    // The camera swings round the kid (it eases the angle, the distance and the point it looks at),
    // so going to a part at the back never passes through the body, and it comes to a full stop.
    const k = still || !aim.current ? 1 : 1 - Math.exp(-dt * 3)
    const now = (aim.current ??= { az, d, target: target.clone() })
    const ease = (a: number, b: number) => (Math.abs(b - a) < 1e-3 ? b : a + (b - a) * k)
    now.az = ease(now.az, az)
    now.d = ease(now.d, d)
    if (now.target.distanceTo(target) < 1e-3) now.target.copy(target)
    else now.target.lerp(target, k)
    cam.position.copy(now.target).add(new Vector3(Math.sin(now.az) * Math.cos(0.12), Math.sin(0.12), Math.cos(now.az) * Math.cos(0.12)).multiplyScalar(now.d))
    cam.lookAt(now.target)
    // The name tag sits just above the part, inside the picture. A pointer on the picked part adds
    // "打開 Open" to it: a click there opens the topic.
    const el = tag.current
    const h = hover.current
    let picked: { x: number; y: number } | null = null
    if (el) {
      el.classList.toggle('hot', h.id === at)
      picked = place(el, top, at, cam, size)
    }
    // A pointer that rests on another part gets that part's name in a small white bubble. It waits a
    // moment (so a pointer passing over the face does not flash names) and hides while the camera moves.
    const step = cam.position.distanceTo(last.current)
    const moving = step > now.d * 0.0005
    last.current.copy(cam.position)
    // While the camera moves (it turns to a picked part after a click, or drifts), the parts move under a
    // still pointer: look again at what is under it a few times a second, and once more when it stops.
    const t = performance.now()
    if (mouse.current && ((step > 0 && t - looked.current > 150) || (step === 0 && wasMoving.current))) {
      looked.current = t
      // A move to the same place makes the picture find what is under the pointer now, as a real move does.
      canvas.dispatchEvent(new PointerEvent('pointermove', { clientX: mouse.current.x, clientY: mouse.current.y, pointerType: 'mouse', bubbles: true }))
    }
    wasMoving.current = step > 0
    const b = tip.current
    if (!b) return
    const part = h.id && h.id !== at ? spots.current[h.id] : null
    if (!part || moving || performance.now() - h.since < 120) {
      if (b.style.visibility !== 'hidden') b.style.visibility = 'hidden'
      return
    }
    if (pointed.current.id !== h.id) {
      const box = new Box3().setFromObject(part)
      const m = ANCHOR[h.id] ? new Vector3(...ANCHOR[h.id]) : box.getCenter(new Vector3())
      pointed.current = { id: h.id, top: new Vector3(m.x, ANCHOR[h.id] || SMALL.has(h.id) ? m.y : Math.min(box.max.y, m.y + 0.7), m.z) }
      const n = names[h.id as keyof typeof names] as readonly [string, string]
      b.textContent = `${n[0]} ${n[1]}`
    }
    const p = place(b, pointed.current.top, h.id, cam, size)
    // The white bubble never covers the orange tag: when they would overlap, it goes just above the tag.
    if (el && picked && p && el.style.visibility !== 'hidden') {
      const w = b.offsetWidth, hh = b.offsetHeight, tw = el.offsetWidth, th = el.offsetHeight
      if (Math.abs(p.x - picked.x) < (w + tw) / 2 + 4 && p.y > picked.y - th - 4 && p.y - hh < picked.y + 4) {
        // Above the tag, unless that is under the zone buttons at the top; then just below it.
        const up = picked.y - th - 10
        b.style.transform = `translate(${p.x}px, ${up - hh < 64 ? picked.y + hh + 12 : up}px) translate(-50%, -100%)`
      }
    }
  })
  return null
}

/** Puts a name tag just above a point of a part, inside the picture. Returns where its bottom middle is. */
function place(el: HTMLElement, top: Vector3, id: string, cam: PerspectiveCamera, size: { width: number; height: number }) {
  const p = top.clone().project(cam)
  const x = Math.round(Math.min(Math.max((p.x + 1) / 2 * size.width, 70), size.width - 70))
  const y = Math.round(Math.min(Math.max((1 - p.y) / 2 * size.height - (SMALL.has(id) || ANCHOR[id] ? 34 : 10), 104), size.height - 30))
  el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`
  el.style.visibility = p.z < 1 ? 'visible' : 'hidden'
  return { x, y }
}

/** The picked topic, big: its own scene, which shows each of its facts in turn, and a line from it. */
function Detail({ id, still }: { id: string; still: boolean }) {
  const topic = findTopic(id)
  // A topic's scene id is usually its own id, but not always (bones uses the skeleton scene).
  const scene = topic && SCENES[topic.scene]
  const [k, setK] = useState(0)
  useEffect(() => {
    if (still) return
    const t = setInterval(() => setK((n) => (n + 1) % 3), 6000)
    return () => clearInterval(t)
  }, [still])
  if (!topic || !scene) return null
  const fact = topic.facts[k % topic.facts.length]
  const level = loadLevel()
  const Scene = scene.flat
  return (
    <>
      <div className="body-scene"><Scene focus={fact.focus} /></div>
      <div className="body-fact" aria-live="polite">
        <div className="body-dots">
          {topic.facts.map((f, i) => (
            <button key={f.focus} type="button" aria-pressed={i === k % topic.facts.length} onClick={() => setK(i)} aria-label={`第 ${i + 1} 個小知識 Fact ${i + 1}`} />
          ))}
        </div>
        {/* All three facts stand in the same spot and only the current one shows, so the box keeps the
            height of the longest and the card under it does not jump when the fact changes. */}
        <div className="body-texts">
          {topic.facts.map((f, i) => (
            <div key={f.focus} className={i === k % topic.facts.length ? undefined : 'off'} aria-hidden={i !== k % topic.facts.length}>
              <p lang="zh-Hant">{f.text[level].zh}</p>
              <p lang="en" className="en">{f.text[level].en}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

/** ids: the shelf's topics that exist. */
export default function Body3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const spots = useRef<Record<string, Group | null>>({})
  const { held, props } = useHold()
  const live = new Set(ids.filter((id) => id in names))
  const order = ORDER.filter((id) => live.has(id))
  const tour = useTour('body', order)
  const swipe = useSwipe(tour.step)
  const spin = useRef(0)
  const tag = useRef<HTMLDivElement>(null)
  const drag = useRef<number | null>(null)
  const hover = useRef({ id: '', since: 0 })
  const tip = useRef<HTMLDivElement>(null)
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  const at = tour.at
  const n = names[at as keyof typeof names] as readonly [string, string] | undefined
  const zone = zoneOf(at).id
  // One finger dragging sideways turns the body; a short tap still picks a part.
  const turn = {
    onPointerDown: (e: FingerEvent) => { props.onPointerDown(); if (e.isPrimary) drag.current = e.clientX },
    onPointerMove: (e: FingerEvent) => {
      if (drag.current === null) return
      spin.current = Math.max(-Math.PI, Math.min(Math.PI, spin.current + (e.clientX - drag.current) * -0.01))
      drag.current = e.clientX
    },
    onPointerUp: (e: FingerEvent) => { props.onPointerUp(e); drag.current = null },
    onPointerCancel: () => { drag.current = null },
    onPointerEnter: props.onPointerEnter,
    onPointerLeave: (e: FingerEvent) => { props.onPointerLeave(e); drag.current = null },
  }
  return (
    <div className="body-split">
      <div className="street3d world-body body-whole" role="group" {...turn}
        aria-label="3D 人體：點身體的部分，旁邊會放大 A 3D body: tap a part to see it big beside">
        <Canvas shadows="percentage" camera={{ position: [0, 8, 26], fov: 36 }} dpr={[1, 2]}>
          <Glints world="body" still={still}>
            <World live={live} still={still} held={held} spots={spots} pick={tour.go} picked={at} hover={hover} />
          </Glints>
          <BodyCamera spots={spots} at={at} still={still} held={held} spin={spin} tag={tag} hover={hover} tip={tip} />
        </Canvas>
        {n && <div ref={tag} className="body-tag" aria-hidden="true">{n[0]} {n[1]}<span className="body-tag-open"> · 打開 Open ›</span></div>}
        <div ref={tip} className="body-tip" aria-hidden="true" style={{ visibility: 'hidden' }} />
        <WorldHint text="點身體，拖一拖轉身體 Tap the body; drag to turn it" />
        <div className="body-zones" role="group" aria-label="身體的區域 Parts of the body">
          {BODY_ZONES.map((z) => {
            const first = z.ids.find((id) => live.has(id))
            return first && (
              <button key={z.id} type="button" aria-pressed={z.id === zone} onClick={() => tour.go(first)}><b>{z.name[0]}</b><span>{z.name[1]}</span></button>
            )
          })}
        </div>
      </div>
      <div className="body-detail" {...swipe}>
        <Detail key={at} id={at} still={still} />
        {n && (
          <div className="body-card">
            <button type="button" className="body-step" onClick={() => tour.step(-1)} aria-label="上一個 Previous">‹</button>
            <div className="tour-name"><b>{n[0]}</b><span>{n[1]} · {order.indexOf(at) + 1} / {order.length}</span></div>
            <button type="button" className="body-step" onClick={() => tour.step(1)} aria-label="下一個 Next">›</button>
            <a className="tour-open" href={`#${at}`}>打開 Open ›</a>
          </div>
        )}
      </div>
    </div>
  )
}

import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useMemo, useRef } from 'react'
import { type BufferGeometry, Color, DoubleSide, type Group, type Mesh, type MeshBasicMaterial, type MeshStandardMaterial, NeutralToneMapping, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { BubbleLinks, Bubbles, Glints, type Pins, Spot, useHold, type V3 } from '../world3d.tsx'
import WorldHint from '../WorldHint.tsx'
import { clouds, groundAt, islandSide, islandTop, meadow, SCALE, scenery } from './garden/island.ts'
import { AUTUMN, bush, can, LEAVES, stump, sunflowers, tree, tulips } from './garden/models.ts'
import { wing } from './garden/parts.ts'

// 植物 shelf page (Hank, 2026-12-29: "3D garden now"). It has the look of the 3D garden in My Little
// Places, so children see one family of gardens (Hank, 2026-12-29; no link to that app): the same
// floating low-poly island with its picket fence, flower arch, dirt path, grass and wild flowers,
// clouds below it, the same sky, light and colours, ported to R3F in ./garden/ (each file says which
// myLittlePlaces/src/garden/ file it comes from). The sun stands in the sky over the whole garden.
// At the back, left to right: a 楓香-like tree in red, orange and yellow, dropping a leaf now and then (葉子變色);
// dandelions whose seeds drift off in the wind (種子去旅行); a low 含羞草 whose leaflets fold shut now and
// then (含羞草); a big shade tree under soft sun rays (葉子做食物); a little table with a bean sprouting in a
// clear cup and a seedling tray (種子發芽); a sunflower bed with two bees buzzing round it (花和蜜蜂); a
// white flower in a glass of blue water turning blue, a plant in a clear pot showing its roots and a
// watering can (植物喝水); a cut stump and a log showing their rings (年輪). Bushes, tulips and
// butterflies are props. Things move gently; a finger on the picture stops them all.
// The tree, sunflowers, bushes, tulips, stump, watering can and butterfly wings are My Little Places
// models (./garden/models.ts); the bean cup, 含羞草, dandelions, glass and sun are ours, in its palette.

const names = NAMES.plants
/** Every topic's thing is drawn this much bigger than the island's own props, so a child can find it. */
const BIG = 1.3
/** Where each thing stands on the island (x across, z from the fence to the arch); y is the ground there. */
const AT: Record<string, V3> = Object.fromEntries(Object.entries({
  'leaf-color': [-17, -11], photosynthesis: [0, -13], 'tree-rings': [21, -9],
  'seeds-travel': [-23, 1], 'flowers-bees': [10, -1], 'roots-water': [23, 7],
  'touch-me-not': [-11, 12], 'seed-sprout': [9, 14],
} as Record<string, [number, number]>).map(([id, [x, z]]) => [id, [x, groundAt(x, z), z]]))
const LIFT: Record<string, number> = { photosynthesis: 0.4, 'leaf-color': 0.4 }
/** The big tree's rays and the drifting seeds would lift their bubbles too high: these bubbles sit at a fixed point. */
const ANCHOR: Record<string, V3> = { photosynthesis: [0, 12.6, 0], 'seeds-travel': [0, 5.8 * BIG, 0] }
/** Small things are drawn bigger still. */
const SCALE_OF: Record<string, number> = { 'seeds-travel': 1.4, 'touch-me-not': 1.6, 'seed-sprout': 1.4, 'roots-water': 1.4 }
/** The sun, high over the big tree. */
const SUN: V3 = [0, 17, -24]
/** The topics' spots in island units, kept free of pebbles, grass and flowers. */
const CLEAR: [number, number, number][] = Object.values(AT).map(([x, , z]) => [x / SCALE, z / SCALE, 1.3])

/** A ported model: one merged geometry with face colours. Each has its own material, so a thing glows alone. */
function Model({ geo, p, s = 1, r = 0, shadow = true, ownColour = false }: { geo: BufferGeometry; p?: V3; s?: number; r?: number; shadow?: boolean; ownColour?: boolean }) {
  useEffect(() => () => geo.dispose(), [geo])
  return (
    <mesh geometry={geo} position={p} scale={s} rotation-y={r} castShadow={shadow} receiveShadow>
      <meshStandardMaterial vertexColors flatShading roughness={0.85} metalness={0} onBeforeCompile={ownColour ? glowInOwnColour : undefined} customProgramCacheKey={ownColour ? () => 'own-colour-glow' : undefined} />
    </mesh>
  )
}
/**
 * The shared glint and hover glow tint a thing gold (world3d.tsx). On the green tree of 葉子做食物 that
 * reads as yellow leaves, which is wrong for a topic about green leaves: this material glows brighter in
 * its own colours instead, as strongly as the gold glow would be.
 */
function glowInOwnColour(sh: { fragmentShader: string }) {
  sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance = diffuseColor.rgb * dot( emissive, vec3( 0.45 ) );')
}
const useModel = (make: () => BufferGeometry) => useMemo(make, [make])

// Our own parts, low-poly and flat-shaded like My Little Places.
/** The flat-shaded material of the garden. */
const Mat = ({ c, ...rest }: { c: string } & Record<string, unknown>) => <meshStandardMaterial color={c} flatShading roughness={0.85} {...rest} />
/** A box whose position is its bottom centre. */
function B({ s, p = [0, 0, 0], c }: { s: V3; p?: V3; c: string }) {
  return <mesh position={[p[0], p[1] + s[1] / 2, p[2]]} castShadow><boxGeometry args={s} /><Mat c={c} /></mesh>
}
function Cyl({ r, h, p = [0, 0, 0], c, top, n = 10 }: { r: number; h: number; p?: V3; c: string; top?: number; n?: number }) {
  return <mesh position={[p[0], p[1] + h / 2, p[2]]} castShadow><cylinderGeometry args={[top ?? r, r, h, n]} /><Mat c={c} /></mesh>
}
/** A stick from its middle, tipped by rz. */
function Rod({ p, h, r, c, rz = 0, r2 = r }: { p: V3; h: number; r: number; c: string; rz?: number; r2?: number }) {
  return <mesh position={p} rotation-z={rz}><cylinderGeometry args={[r, r2, h, 6]} /><Mat c={c} /></mesh>
}
/** A ball stretched by s (a leaf, a bean, a petal). */
function Egg({ s, p = [0, 0, 0], c, r = [0, 0, 0] }: { s: V3; p?: V3; c: string; r?: V3 }) {
  return <mesh position={p} scale={s} rotation={r}><sphereGeometry args={[1, 8, 6]} /><Mat c={c} /></mesh>
}
/** Clear glass or plastic: see-through, so the roots and the water inside show. */
function Glass({ r, h, p = [0, 0, 0], top }: { r: number; h: number; p?: V3; top?: number }) {
  return (
    <mesh position={[p[0], p[1] + h / 2, p[2]]}>
      <cylinderGeometry args={[top ?? r, r, h, 14, 1, true]} />
      <meshStandardMaterial color="#e8f6ff" flatShading transparent opacity={0.35} depthWrite={false} side={DoubleSide} />
    </mesh>
  )
}

/** The island and everything on it that never moves, from My Little Places, drawn SCALE times bigger. */
function Island() {
  const geos = useMemo(() => {
    const top = islandTop()
    return { top: top.geo, side: islandSide(top.edge), still: scenery(CLEAR), meadow: meadow(CLEAR), clouds: clouds() }
  }, [])
  useEffect(() => () => Object.values(geos).forEach((g) => g.dispose()), [geos])
  const solid = <meshStandardMaterial vertexColors flatShading roughness={0.85} metalness={0} />
  return (
    <group scale={SCALE}>
      <mesh geometry={geos.top} receiveShadow>{solid}</mesh>
      <mesh geometry={geos.side}>{solid}</mesh>
      <mesh geometry={geos.still} castShadow receiveShadow>{solid}</mesh>
      <mesh geometry={geos.meadow} receiveShadow>{solid}</mesh>
      <mesh geometry={geos.clouds}><meshStandardMaterial vertexColors flatShading roughness={1} emissive="#fff4e6" emissiveIntensity={0.35} /></mesh>
    </group>
  )
}

/** Bushes along the fence and two patches of tulips (props, from My Little Places). */
function Props() {
  const b = useModel(bush)
  const t = useModel(tulips)
  useEffect(() => () => { b.dispose(); t.dispose() }, [b, t])
  return (
    <>
      {([[-25, -10], [-9, -24], [9, -24], [26, -6], [-26, 8]] as const).map(([x, z], i) => <mesh key={x} geometry={b} position={[x, groundAt(x, z), z]} scale={2.8} rotation-y={i} castShadow><meshStandardMaterial vertexColors flatShading roughness={0.85} /></mesh>)}
      {([[-20, 20], [20, 20]] as const).map(([x, z]) => <mesh key={x} geometry={t} position={[x, groundAt(x, z), z]} scale={2.6} castShadow><meshStandardMaterial vertexColors flatShading roughness={0.85} /></mesh>)}
    </>
  )
}

type Parts = {
  sun: RefObject<Group | null>; rays: RefObject<MeshBasicMaterial | null>; falling: RefObject<(Mesh | null)[]>; drift: RefObject<(Group | null)[]>
  leaflets: RefObject<(Group | null)[]>; sprout: RefObject<Group | null>; bees: RefObject<(Group | null)[]>; wings: RefObject<(Mesh | null)[]>
  flower: RefObject<MeshStandardMaterial | null>; flies: RefObject<(Group | null)[]>; flaps: RefObject<(Group | null)[]>; crown: RefObject<Group | null>
}

const WHITE = new Color('#ffffff')
const BLUE = new Color('#4e9bff')
const ease = (k: number) => k * k * (3 - 2 * k)
/** How shut the 含羞草's leaflets are at time t (0 open, 1 shut): they shut fast, stay, then open slowly. */
function folded(t: number) {
  const p = t % 9
  if (p < 0.5) return ease(p / 0.5)
  if (p < 3) return 1
  if (p < 5.5) return 1 - ease((p - 3) / 2.5)
  return 0
}
/** The butterflies of My Little Places: their colours, where they circle, how wide and how fast (world units). */
const FLY = [
  { c: '#ffb347', at: [-6, 1], r: 6, sp: 0.35 },
  { c: '#8fd3ff', at: [13, 2], r: 5, sp: 0.3 },
  { c: '#ff8fb1', at: [-19, -10], r: 5, sp: 0.4 },
]

/** 含羞草: a low plant whose leaves are rows of tiny leaflets, with pink pom-pom flowers. */
function TouchMeNot({ leaflets }: { leaflets: RefObject<(Group | null)[]> }) {
  const leaves = [0, 1, 2, 3, 4, 5]
  let n = 0
  return (
    <>
      <Rod p={[0, 0.5, 0]} h={1} r={0.12} c="#7f5236" />
      {leaves.map((i) => {
        const a = (i / leaves.length) * Math.PI * 2 + 0.3
        return (
          <group key={i} position={[0, 0.9, 0]} rotation={[0, a, 0.35]}>
            <Rod p={[1, 0, 0]} h={2} r={0.04} c="#5c9a3c" rz={Math.PI / 2} />
            {[0.4, 0.7, 1, 1.3, 1.6, 1.9].map((x) => [1, -1].map((side) => {
              const k = n++
              return (
                <group key={`${x}${side}`} position={[x, 0, 0]} ref={(g) => { leaflets.current[k] = g; if (g) g.userData.side = side }}>
                  <mesh position={[0, 0, side * 0.22]}><boxGeometry args={[0.16, 0.03, 0.42]} /><Mat c={k % 3 ? '#6aaa48' : '#5fa84e'} /></mesh>
                </group>
              )
            }))}
          </group>
        )
      })}
      {([[0.7, 1.5, 0.6], [-0.6, 1.4, 0.3], [0.1, 1.6, -0.7]] as V3[]).map((p) => (
        <group key={p[0]}>
          <Rod p={[p[0], p[1] - 0.35, p[2]]} h={0.7} r={0.03} c="#5c9a3c" />
          <mesh position={p}><icosahedronGeometry args={[0.28, 1]} /><Mat c="#ff9fbf" /></mesh>
        </group>
      ))}
    </>
  )
}

/** A bee: a yellow body with dark stripes and two clear wings that flutter. */
function Bee({ bee, wings, i }: { bee: (g: Group | null) => void; wings: RefObject<(Mesh | null)[]>; i: number }) {
  return (
    <group ref={bee}>
      <Egg s={[0.42, 0.3, 0.3]} c="#ffc93c" />
      {[-0.12, 0.12].map((x) => <mesh key={x} position={[x, 0, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.31, 0.31, 0.08, 10]} /><Mat c="#2b2118" /></mesh>)}
      <mesh position={[0.42, 0.05, 0]}><icosahedronGeometry args={[0.17, 1]} /><Mat c="#2b2118" /></mesh>
      {[1, -1].map((side, k) => (
        <mesh key={side} ref={(m) => { wings.current[i * 2 + k] = m }} position={[0, 0.28, side * 0.12]}>
          <sphereGeometry args={[0.25, 8, 6]} />
          <meshStandardMaterial color="#ffffff" flatShading transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  )
}

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const parts: Parts = {
    sun: useRef(null), rays: useRef(null), falling: useRef([]), drift: useRef([]), leaflets: useRef([]), sprout: useRef(null),
    bees: useRef([]), wings: useRef([]), flower: useRef(null), flies: useRef([]), flaps: useRef([]), crown: useRef(null),
  }
  const time = useRef(3)
  const green = useModel(tree)
  const autumn = useMemo(() => tree(AUTUMN), [])
  const bed = useModel(sunflowers)
  const rings = useModel(stump)
  const pot = useModel(can)
  const wingGeo = useModel(wing)
  useEffect(() => () => wingGeo.dispose(), [wingGeo])

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    const m = still ? 0 : 1
    // The sun's rays turn slowly, and the light on the big tree glows softly.
    if (parts.sun.current) parts.sun.current.rotation.z = m * t * 0.15
    if (parts.rays.current) parts.rays.current.opacity = 0.1 + m * (Math.sin(t * 0.9) + 1) * 0.04
    if (parts.crown.current) parts.crown.current.rotation.z = m * Math.sin(t * 0.7) * 0.02
    // Coloured leaves fall from the tree, swaying, one after another.
    parts.falling.current.forEach((l, i) => {
      if (!l) return
      const k = still ? 0.2 + i * 0.15 : (t * 0.1 + i / 5) % 1
      l.position.set(-2 + i + Math.sin(k * 7 + i) * 0.9, 6.5 - k * 6.4, 1.8 + (i % 2) * 0.6)
      l.rotation.set(k * 5 + i, k * 3, k * 9)
      ;(l.material as MeshStandardMaterial).opacity = Math.min(1, (1 - k) * 4)
    })
    // Dandelion seeds float off on the wind, up and to the right, and fade.
    parts.drift.current.forEach((s, i) => {
      if (!s) return
      const k = still ? 0.15 + i * 0.12 : (t * 0.09 + i / 6) % 1
      s.position.set(0.4 + k * 7, 3.6 + k * 3 + Math.sin(k * 9 + i) * 0.4, -0.3 + (i % 3) * 0.3)
      s.rotation.z = Math.sin(k * 8 + i) * 0.5
      s.scale.setScalar(Math.min(1, (1 - k) * 3))
    })
    // The 含羞草's leaflets fold up shut now and then, then open again slowly.
    const f = still ? 0 : folded(t) * 1.25
    parts.leaflets.current.forEach((g) => { if (g) g.rotation.x = -(g.userData.side as number) * f })
    // The bean's shoot sways a little.
    if (parts.sprout.current) parts.sprout.current.rotation.z = m * Math.sin(t * 1.1) * 0.08
    // Two bees buzz round the sunflowers in a figure of eight.
    parts.bees.current.forEach((b, i) => {
      if (!b) return
      const a = still ? 0.8 + i * 2 : t * 0.7 + i * Math.PI
      b.position.set(Math.sin(a) * 3.6, 5.4 + Math.sin(a * 2) * 0.5 + i * 0.4, 1.4 + Math.sin(a * 2) * 1.2)
      b.rotation.y = -Math.atan2(Math.cos(a * 2) * 2.4, Math.cos(a) * 3.6)
    })
    parts.wings.current.forEach((w, i) => { if (w) w.scale.set(1, 0.25 + m * Math.abs(Math.sin(t * 30 + i)) * 0.3, 0.6) })
    // The white flower in blue water turns blue, then starts again as a fresh white one.
    if (parts.flower.current) parts.flower.current.color.copy(WHITE).lerp(BLUE, still ? 0.6 : ease(Math.min(1, (t * 0.08) % 1.25)))
    // Butterflies circle over the garden, flapping (as in My Little Places).
    FLY.forEach((fl, i) => {
      const g = parts.flies.current[i]
      if (!g) return
      const a = (still ? 0 : t) * fl.sp + i * 1.7
      const x = fl.at[0] + Math.cos(a) * fl.r + Math.sin(a * 2.3) * 1.5
      const z = fl.at[1] + Math.sin(a * 1.3) * fl.r * 0.6
      g.position.set(x, groundAt(x, z) + 4.5 + Math.sin(a * 3.1) * 1.2, z)
      g.rotation.y = Math.atan2(-Math.sin(a) * fl.r, Math.cos(a * 1.3) * 1.3 * fl.r)
      const flap = still ? 0.5 : Math.sin(t * 16 + i) * 0.9 + 0.2
      const w = parts.flaps.current
      if (w[i * 2]) w[i * 2]!.rotation.z = flap
      if (w[i * 2 + 1]) w[i * 2 + 1]!.rotation.z = -flap
    })
  })

  const s = (id: string, children: ReactNode) => (
    <Spot id={id} live={live.has(id)} at={AT[id]} spots={spots} pin={id in names}><group scale={(SCALE_OF[id] ?? 1) * BIG}>{children}</group></Spot>
  )

  return (
    <>
      {/* the sky, sun and rim light of My Little Places (myLittlePlaces/src/garden/scene.ts) */}
      <hemisphereLight args={['#fff7e8', '#86b866', 1.35]} />
      <directionalLight position={[-30, 57, 38]} intensity={2.3} color="#ffe4bd" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0008} shadow-normalBias={0.1}
        shadow-camera-left={-45} shadow-camera-right={45} shadow-camera-top={45} shadow-camera-bottom={-45} shadow-camera-near={5} shadow-camera-far={160} />
      <directionalLight position={[38, 15, -46]} intensity={0.6} color="#ffd3a6" />
      <Island />
      <Props />
      {/* the sun over the whole garden; tapping it opens 葉子做食物 too */}
      <Spot id="photosynthesis" live={live.has('photosynthesis')} at={SUN} spots={spots} pin={false}>
        <mesh><icosahedronGeometry args={[2.4, 2]} /><meshStandardMaterial color="#ffd84a" flatShading emissive="#ffb400" emissiveIntensity={0.9} /></mesh>
        <group ref={parts.sun}>
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2
            return <mesh key={i} position={[Math.cos(a) * 3.4, Math.sin(a) * 3.4, 0]} rotation-z={a - Math.PI / 2}><coneGeometry args={[0.35, 1.2, 5]} /><meshStandardMaterial color="#ffd84a" flatShading emissive="#ffb400" emissiveIntensity={0.7} /></mesh>
          })}
        </group>
      </Spot>
      {/* 葉子變色: the My Little Places tree in autumn colours, a leaf falling now and then */}
      {s('leaf-color', <>
        <Model geo={autumn} s={2.1} />
        {Array.from({ length: 5 }, (_, i) => (
          <mesh key={i} ref={(l) => { parts.falling.current[i] = l }}>
            <boxGeometry args={[0.45, 0.04, 0.4]} />
            <meshStandardMaterial color={LEAVES[i]} flatShading transparent />
          </mesh>
        ))}
        {[[-1.4, 1.5], [1.2, 2.1], [2.2, 0.8], [-0.4, 2.6]].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.05, z]} rotation-y={i}><boxGeometry args={[0.45, 0.03, 0.4]} /><Mat c={LEAVES[i]} /></mesh>
        ))}
      </>)}
      {/* 種子去旅行: three dandelion puffs; their seeds float away on the wind */}
      {s('seeds-travel', <>
        {([[-1, 2.6, 0], [0, 3.4, -0.3], [1.1, 2.9, 0.4]] as V3[]).map(([x, h, z]) => (
          <group key={x} position={[x, 0, z]}>
            <Rod p={[0, h / 2, 0]} h={h} r={0.05} c="#5c9a3c" />
            <mesh position={[0, h + 0.3, 0]}><icosahedronGeometry args={[0.75, 1]} /><meshStandardMaterial color="#ffffff" flatShading transparent opacity={0.8} roughness={1} /></mesh>
            <mesh position={[0, h + 0.3, 0]}><icosahedronGeometry args={[0.15, 0]} /><Mat c="#b8a66a" /></mesh>
          </group>
        ))}
        {[0, 1.2, 2.4, 3.6, 4.8].map((a) => <Egg key={a} s={[0.9, 0.06, 0.25]} p={[Math.cos(a) * 0.7, 0.1, Math.sin(a) * 0.7]} r={[0, -a, 0]} c="#6aaa48" />)}
        <Rod p={[1.9, 0.8, 0.9]} h={1.6} r={0.05} c="#5c9a3c" />
        <mesh position={[1.9, 1.7, 0.9]}><icosahedronGeometry args={[0.35, 1]} /><Mat c="#ffd23f" /></mesh>
        {Array.from({ length: 6 }, (_, i) => (
          <group key={i} ref={(g) => { parts.drift.current[i] = g }}>
            <mesh position={[0, 0.18, 0]}><icosahedronGeometry args={[0.18, 0]} /><meshStandardMaterial color="#ffffff" flatShading transparent opacity={0.9} /></mesh>
            <Rod p={[0, 0, 0]} h={0.3} r={0.015} c="#b8a66a" />
          </group>
        ))}
      </>)}
      {/* 含羞草: a low plant whose leaflets fold shut now and then */}
      {s('touch-me-not', <TouchMeNot leaflets={parts.leaflets} />)}
      {/* 葉子做食物: the My Little Places shade tree in the sun, soft rays falling on its leaves */}
      {s('photosynthesis', <>
        <group ref={parts.crown}><Model geo={green} s={2} ownColour /></group>
        {/* soft sunlight from the sun towards the crown, ending above it, so the leaves stay green. A basic
            material has no glow, so the gold glint lights the tree, not this light (this group is drawn BIG times bigger). */}
        <mesh position={[0, 11.35, -4.98]} rotation-x={-1.2}>
          <coneGeometry args={[2.6, 7.5, 24, 1, true]} />
          <meshBasicMaterial ref={parts.rays} color="#fff6c8" transparent opacity={0.12} depthWrite={false} side={DoubleSide} />
        </mesh>
      </>)}
      {/* 種子發芽: a small table with a bean sprouting in a clear cup (root down, shoot up) and a seedling tray */}
      {s('seed-sprout', <>
        <B s={[4.4, 0.25, 2.4]} p={[0, 2, 0]} c="#c4936a" />
        {([[-1.9, -0.9], [1.9, -0.9], [-1.9, 0.9], [1.9, 0.9]] as const).map(([x, z]) => <B key={`${x}${z}`} s={[0.22, 2, 0.22]} p={[x, 0, z]} c="#b5835a" />)}
        <group position={[-0.8, 2.25, 0.2]}>
          <Glass r={0.6} h={1.7} top={0.75} />
          <Cyl r={0.58} h={0.8} c="#fff3df" />
          <Egg s={[0.3, 0.22, 0.22]} p={[0, 1.05, 0.35]} c="#9a6a44" />
          <Rod p={[0, 0.6, 0.45]} h={0.8} r={0.04} r2={0.015} c="#fff7e6" />
          <Rod p={[0.15, 0.45, 0.45]} h={0.35} r={0.015} c="#fff7e6" rz={0.7} />
          <Rod p={[-0.13, 0.35, 0.45]} h={0.3} r={0.015} c="#fff7e6" rz={-0.7} />
          <group ref={parts.sprout} position={[0, 1.15, 0.3]}>
            <Rod p={[0, 0.6, 0]} h={1.2} r={0.05} c="#6aaa48" />
            <Egg s={[0.32, 0.05, 0.18]} p={[0.28, 1.2, 0]} c="#6fbf5a" r={[0, 0, 0.3]} />
            <Egg s={[0.32, 0.05, 0.18]} p={[-0.28, 1.2, 0]} c="#6fbf5a" r={[0, 0, -0.3]} />
          </group>
        </group>
        <group position={[1.2, 2.25, 0]}>
          <B s={[2, 0.4, 1.4]} c="#5a6a7a" />
          {[-0.6, 0, 0.6].map((x) => [-0.35, 0.35].map((z) => (
            <group key={`${x}${z}`} position={[x, 0.4, z]}>
              <B s={[0.45, 0.02, 0.45]} c="#7a5236" />
              <Rod p={[0, 0.2, 0]} h={0.4} r={0.025} c="#6aaa48" />
              <Egg s={[0.14, 0.03, 0.08]} p={[0.1, 0.4, 0]} c="#6fbf5a" />
              <Egg s={[0.14, 0.03, 0.08]} p={[-0.1, 0.4, 0]} c="#6fbf5a" />
            </group>
          )))}
        </group>
      </>)}
      {/* 花和蜜蜂: a bed of My Little Places sunflowers, two bees buzzing round them */}
      {s('flowers-bees', <>
        <Model geo={bed} s={2.4} />
        {[0, 1].map((i) => <Bee key={i} i={i} wings={parts.wings} bee={(g) => { parts.bees.current[i] = g }} />)}
      </>)}
      {/* 植物喝水: a white flower in a glass of blue water turning blue, a plant in a clear pot showing its roots, a watering can */}
      {s('roots-water', <>
        <B s={[3.6, 1.2, 2]} c="#c4936a" />
        <group position={[-0.8, 1.2, 0]}>
          <Glass r={0.5} h={1.8} />
          <mesh position={[0, 0.55, 0]}><cylinderGeometry args={[0.46, 0.46, 1.1, 14]} /><meshStandardMaterial color="#4e9bff" flatShading transparent opacity={0.7} /></mesh>
          <Rod p={[0, 1.6, 0]} h={2.6} r={0.05} c="#5c9a3c" />
          <Egg s={[0.4, 0.07, 0.18]} p={[0.25, 2, 0]} c="#6aaa48" r={[0, 0, 0.5]} />
          <mesh position={[0, 3.05, 0]}><icosahedronGeometry args={[0.55, 1]} /><meshStandardMaterial ref={parts.flower} color="#ffffff" flatShading roughness={1} /></mesh>
        </group>
        <group position={[0.9, 1.2, 0]}>
          <Glass r={0.55} h={1.2} top={0.7} />
          <Cyl r={0.53} h={1.05} top={0.66} c="#7a5236" />
          {[-0.4, 0, 0.4].map((x) => <Rod key={x} p={[x * 0.6, 0.55, 0.62]} h={0.8} r={0.025} c="#fff7e6" rz={x * 0.6} />)}
          <Rod p={[0, 1.5, 0]} h={0.9} r={0.05} c="#5c9a3c" />
          {[0, 2.1, 4.2].map((a) => <Egg key={a} s={[0.45, 0.06, 0.25]} p={[Math.cos(a) * 0.35, 1.8, Math.sin(a) * 0.35]} r={[0, -a, 0.3]} c="#6fbf5a" />)}
        </group>
        <Model geo={pot} p={[2.4, 0, 1.6]} s={1.8} r={-2.4} />
      </>)}
      {/* 年輪: the My Little Places stump with its rings, and a log with its cut end to the front */}
      {s('tree-rings', <Model geo={rings} s={2.6} />)}
      {/* butterflies over the garden (props), with My Little Places wings */}
      {FLY.map((fl, i) => (
        <group key={fl.c} ref={(g) => { parts.flies.current[i] = g }}>
          <Egg s={[0.08, 0.08, 0.3]} c="#3a2a22" />
          {[1, -1].map((side, k) => (
            <group key={side} ref={(g) => { parts.flaps.current[i * 2 + k] = g }}>
              <mesh geometry={wingGeo} scale={[side * 4.2, 4.2, 4.2]}><meshStandardMaterial color={fl.c} roughness={0.6} side={DoubleSide} /></mesh>
            </group>
          ))}
        </group>
      ))}
      <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} anchor={ANCHOR} />
    </>
  )
}

/** The point the camera looks at: the island's middle, a little to the front (as in My Little Places). */
const TARGET = new Vector3(0, -0.4 * SCALE + 5, 0.4 * SCALE)

/**
 * Frames the island as My Little Places does (myLittlePlaces/src/garden/scene.ts, fit): a wide screen
 * sees the whole island from above at a slant; a tall phone looks down more steeply and shows the
 * middle, with edge dots for the things off its picture (like the other worlds).
 */
function Fit() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number; aspect: number; updateProjectionMatrix: () => void }
    const aspect = size.width / size.height
    const tall = aspect < 1
    cam.fov = tall ? 48 : 36
    cam.updateProjectionMatrix()
    const tv = Math.tan((cam.fov * Math.PI) / 360)
    const th = tv * aspect
    // A little closer than My Little Places, so the topics' things are big enough to find.
    const d = tall ? 6.5 * SCALE / th : Math.max(10.4 * SCALE / th, 7.6 * SCALE / tv)
    const polar = tall ? 0.66 : 0.92
    camera.position.set(TARGET.x, TARGET.y + Math.cos(polar) * d, TARGET.z + Math.sin(polar) * d)
    camera.lookAt(TARGET)
  }, [camera, size.width, size.height])
  return null
}

/** ids: the shelf's topics that exist. */
export default function Garden3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const { held, props } = useHold()
  const live = new Set(ids.filter((id) => id in names))
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className="street3d world-plants" role="group" aria-label="3D 校園花園：點植物打開主題 A 3D school garden: tap a plant to open its topic" {...props}>
      <Canvas shadows="percentage" camera={{ position: [0, 30, 60], fov: 42 }} dpr={[1, 2]}
        onCreated={({ gl }) => { gl.toneMapping = NeutralToneMapping; gl.toneMappingExposure = 1.05 }}>
        <Fit />
        <Glints world="plants" still={still}>
          <World live={live} pins={pins} still={still} held={held} />
        </Glints>
        <OrbitControls target={TARGET.toArray()} enableDamping minDistance={10} maxDistance={160} screenSpacePanning
          onChange={(e) => {
            // Sliding stays inside the garden.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-26, Math.min(26, t.x)), Math.max(-2, Math.min(10, t.y)), Math.max(-8, Math.min(8, t.z)))
          }}
          minPolarAngle={0.5} maxPolarAngle={1.3} minAzimuthAngle={-0.8} maxAzimuthAngle={0.8} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <WorldHint text="一指轉，兩指滑或縮放，點植物或泡泡；手放上去，會動的東西會停 One finger turns, two slide or zoom. Touch it and moving things stop" />
    </div>
  )
}

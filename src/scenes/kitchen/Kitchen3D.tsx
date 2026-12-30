import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useRef } from 'react'
import { type Group, type Mesh, type MeshStandardMaterial, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { BubbleLinks, Bubbles, Glints, type Pins, Spot, useHold, type V3 } from '../world3d.tsx'
import WorldHint from '../WorldHint.tsx'

// 廚房 shelf page (Hank, 2026-12-27): a Taiwanese kitchen standing on a giant round cutting board. A
// white-tiled wall with a window, and one long counter in front of it. Along the counter stand the tools,
// left to right: the fridge (on the floor beside the counter), the microwave on a shelf, the rice cooker, the
// induction stove with a pot, the pressure cooker, the air fryer, the thermos and a knife on its own little
// board. In front, between the little oven and the thermos, stands a big clear glass of water on a round
// wooden tray, with a spoon in it and a few sugar grains sinking (糖跑去哪 Sugar in water). The kettle, the gas
// stove under its range hood and the little oven stand there too; they carry no bubble until their topics
// exist (Hank holds a topic back until it has a good video for children). Steam puffs, the microwave glows; a
// finger on the picture stops it all.

const names = NAMES.kitchen
/** The things on the counter, left to right, and where each stands along it. */
const AT: Record<string, number> = {
  fridge: -30, microwave: -24.5, 'rice-cooker': -19, 'electric-kettle': -14, 'induction-stove': -9, 'pressure-cooker': -3.5,
  'gas-stove': 2.5, 'air-fryer': 8.5, 'toaster-oven': 13.4, dissolving: 17.2, thermos: 20.8, 'kitchen-knife': 24.5,
}
const LIFT: Record<string, number> = { fridge: 0.6, microwave: 0.6, 'rice-cooker': 0.4, 'pressure-cooker': 0.4 }
/** The top of the counter, the wall and the floor (the cutting board). */
const TOP = 0
const WALL = -6
const FLOOR = -4.6
const COUNTER = [-26.5, 28] as const

/** A rounded box made of plain boxes: s is its size, p its centre. */
function B({ s, p = [0, 0, 0], c, glow }: { s: V3; p?: V3; c: string; glow?: string }) {
  return (
    <mesh position={[p[0], p[1] + s[1] / 2, p[2]]}>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} emissive={glow ?? '#000000'} emissiveIntensity={glow ? 0.6 : 0} />
    </mesh>
  )
}
function Cyl({ r, h, p = [0, 0, 0], c, top }: { r: number; h: number; p?: V3; c: string; top?: number }) {
  return <mesh position={[p[0], p[1] + h / 2, p[2]]}><cylinderGeometry args={[top ?? r, r, h, 28]} /><meshStandardMaterial color={c} /></mesh>
}

/** The kitchen: the giant cutting board under everything, the tiled wall, a window and the counter. */
function Room() {
  return (
    <>
      {/* the giant round cutting board, with its darker rim and a few knife marks */}
      <mesh position={[0, FLOOR - 1, 2]}><cylinderGeometry args={[42, 42, 2, 72]} /><meshStandardMaterial color="#E9C08A" /></mesh>
      <mesh position={[0, FLOOR - 1.02, 2]}><cylinderGeometry args={[42.6, 42.6, 1.9, 72]} /><meshStandardMaterial color="#B98552" /></mesh>
      {[[-12, 9, 0.4], [6, 12, -0.3], [18, 7, 0.9]].map(([x, z, r]) => (
        <mesh key={x} rotation-x={-Math.PI / 2} rotation-z={r} position={[x, FLOOR + 0.01, z]}><planeGeometry args={[5, 0.06]} /><meshBasicMaterial color="#C99A62" /></mesh>
      ))}
      {/* the wall: white tiles with thin grey lines */}
      <mesh position={[0, 7, WALL]}><planeGeometry args={[66, 24]} /><meshStandardMaterial color="#FBFBF7" /></mesh>
      {Array.from({ length: 21 }, (_, i) => (
        <mesh key={`v${i}`} position={[-33 + i * 3.3, 7, WALL + 0.01]}><planeGeometry args={[0.05, 24]} /><meshBasicMaterial color="#D9DDE2" /></mesh>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={`h${i}`} position={[0, -4 + i * 3.3, WALL + 0.01]}><planeGeometry args={[66, 0.05]} /><meshBasicMaterial color="#D9DDE2" /></mesh>
      ))}
      {/* a window over the sink with an iron grille, and blue sky */}
      <group position={[11, 11.5, WALL + 0.05]}>
        <mesh><boxGeometry args={[12, 6.4, 0.2]} /><meshStandardMaterial color="#8A9AA8" /></mesh>
        <mesh position={[0, 0, 0.12]}><planeGeometry args={[11.2, 5.6]} /><meshBasicMaterial color="#BFE6FA" /></mesh>
        {[-4, -1.3, 1.3, 4].map((x) => <mesh key={x} position={[x, 0, 0.2]}><boxGeometry args={[0.12, 5.6, 0.1]} /><meshStandardMaterial color="#556270" /></mesh>)}
        <mesh position={[0, 0, 0.2]}><boxGeometry args={[11.2, 0.12, 0.1]} /><meshStandardMaterial color="#556270" /></mesh>
      </group>
      {/* the counter: a light top on dark-red cupboards with handles */}
      <mesh position={[(COUNTER[0] + COUNTER[1]) / 2, TOP - 0.3, -2]}><boxGeometry args={[COUNTER[1] - COUNTER[0], 0.6, 7]} /><meshStandardMaterial color="#EEE9E1" /></mesh>
      <mesh position={[(COUNTER[0] + COUNTER[1]) / 2, (TOP - 0.6 + FLOOR) / 2, -2.2]}><boxGeometry args={[COUNTER[1] - COUNTER[0] - 0.4, TOP - 0.6 - FLOOR, 6.4]} /><meshStandardMaterial color="#B5523A" /></mesh>
      {Array.from({ length: 11 }, (_, i) => {
        const x = COUNTER[0] + 2.5 + i * 5
        return (
          <group key={i}>
            <mesh position={[x + 2.45, (TOP - 0.6 + FLOOR) / 2, 1.02]}><planeGeometry args={[0.05, TOP - 1 - FLOOR]} /><meshBasicMaterial color="#8E3B28" /></mesh>
            <mesh position={[x + 1.6, TOP - 1.6, 1.08]}><boxGeometry args={[0.8, 0.14, 0.12]} /><meshStandardMaterial color="#E6E6E6" /></mesh>
          </group>
        )
      })}
      {/* a shelf for the microwave */}
      <mesh position={[AT.microwave, 6.2, WALL + 1.6]}><boxGeometry args={[5, 0.3, 3]} /><meshStandardMaterial color="#C58B4F" /></mesh>
    </>
  )
}

type Parts = { sugar: RefObject<(Mesh | null)[]>; steam: RefObject<(Mesh | null)[]>; puff: RefObject<(Mesh | null)[]>; glow: RefObject<MeshStandardMaterial | null>; coil: RefObject<MeshStandardMaterial | null>; valve: RefObject<Group | null>; fan: RefObject<Group | null> }

/** Steam: little white balls that rise from a spout, one after another. */
function Steam({ at, refs, n = 4 }: { at: V3; refs: RefObject<(Mesh | null)[]>; n?: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <mesh key={i} ref={(m) => { refs.current[i] = m }} position={at}>
          <sphereGeometry args={[0.32, 14, 10]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.6} depthWrite={false} />
        </mesh>
      ))}
    </>
  )
}

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const parts: Parts = { sugar: useRef([]), steam: useRef([]), puff: useRef([]), glow: useRef(null), coil: useRef(null), valve: useRef(null), fan: useRef(null) }
  const time = useRef(3)

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    const m = still ? 0 : 1
    // Steam rises and fades from the rice cooker's lid and the pressure cooker's valve.
    const rise = (refs: (Mesh | null)[], speed: number) => refs.forEach((s, i) => {
      if (!s) return
      const k = still ? 0.3 + i * 0.15 : (t * speed + i / refs.length) % 1
      s.position.y = (s.userData.y0 ??= s.position.y) + k * 2.4
      s.position.x = (s.userData.x0 ??= s.position.x) + Math.sin(k * 5 + i) * 0.25
      s.scale.setScalar(0.6 + k * 1.2)
      ;(s.material as MeshStandardMaterial).opacity = 0.65 * (1 - k)
    })
    rise(parts.steam.current, 0.35)
    rise(parts.puff.current, 0.5)
    if (parts.glow.current) parts.glow.current.emissiveIntensity = 0.5 + m * (Math.sin(t * 2.2) + 1) * 0.3
    if (parts.coil.current) parts.coil.current.emissiveIntensity = 0.35 + m * (Math.sin(t * 3) + 1) * 0.2
    if (parts.valve.current) parts.valve.current.rotation.z = m * Math.sin(t * 9) * 0.25
    if (parts.fan.current) parts.fan.current.rotation.y = m * t * 4
    // Sugar grains sink slowly through the glass, shrink as they dissolve, and start again at the top.
    parts.sugar.current.forEach((g, i) => {
      if (!g) return
      const k = still ? 0.3 + i * 0.15 : (t * 0.25 + i / 4) % 1
      g.position.y = 0.9 - k * 0.8
      g.scale.setScalar(1 - k * 0.8)
    })
  })

  const s = (id: string, children: ReactNode, y = TOP, z = -2) => (
    <Spot id={id} live={live.has(id)} at={[AT[id], y, z]} spots={spots} pin={id in names}><group scale={1.4}>{children}</group></Spot>
  )

  return (
    <>
      <color attach="background" args={['#FFE9DC']} />
      <hemisphereLight args={['#FFFFFF', '#C9A97A', 1.7]} />
      <directionalLight position={[-12, 26, 20]} intensity={1.5} />
      <Room />
      {/* 冰箱: a tall white fridge standing on the floor beside the counter, with magnets on its door */}
      {s('fridge', <>
        <B s={[3, 8, 2.6]} c="#F4F6F8" />
        <B s={[3.02, 0.08, 2.62]} p={[0, 5.2, 0]} c="#9AA5B1" />
        <B s={[0.16, 1.6, 0.16]} p={[1.2, 5.6, 1.35]} c="#9AA5B1" />
        <B s={[0.16, 1.4, 0.16]} p={[1.2, 3, 1.35]} c="#9AA5B1" />
        {([['#E6261F', -0.6, 6.6], ['#FFB400', -0.1, 7], ['#0A5CFF', -0.8, 3.8]] as const).map(([c, x, y]) => (
          <mesh key={c} position={[x, y, 1.32]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.16, 0.16, 0.06, 16]} /><meshStandardMaterial color={c} /></mesh>
        ))}
      </>, FLOOR, -2)}
      {/* 微波爐: on its shelf, the window glows while it runs */}
      {s('microwave', <>
        <B s={[3.2, 1.8, 2]} c="#2F3742" />
        <mesh position={[-0.4, 0.9, 1.01]}><planeGeometry args={[1.8, 1.2]} /><meshStandardMaterial ref={parts.glow} color="#FFCF4D" emissive="#FFB400" emissiveIntensity={0.6} /></mesh>
        {[0, 1, 2].map((i) => <B key={i} s={[0.5, 0.18, 0.06]} p={[1.1, 1.2 - i * 0.36, 1]} c="#9AA5B1" />)}
      </>, 6.35, WALL + 1.6)}
      {/* 電鍋: a round green pot with a lid and a knob, steam puffing from the lid */}
      {s('rice-cooker', <>
        <Cyl r={1.25} h={1.7} c="#4FA36B" />
        <Cyl r={1.3} h={0.12} p={[0, 0.15, 0]} c="#3D8A58" />
        <Cyl r={1.2} h={0.35} p={[0, 1.7, 0]} c="#E7ECEA" top={0.9} />
        <mesh position={[0, 2.15, 0]}><sphereGeometry args={[0.18, 14, 10]} /><meshStandardMaterial color="#2F3742" /></mesh>
        <B s={[0.5, 0.35, 0.2]} p={[0, 0.5, 1.25]} c="#F2C14E" />
        <Steam at={[0.2, 2.3, 0]} refs={parts.steam} />
      </>)}
      {/* 快煮壺 (a prop for now): a kettle on its base */}
      {s('electric-kettle', <>
        <Cyl r={0.9} h={0.2} c="#2F3742" />
        <Cyl r={0.8} h={1.9} p={[0, 0.2, 0]} c="#C9D3DC" top={0.6} />
        <B s={[0.2, 1.2, 0.2]} p={[-0.95, 0.6, 0]} c="#2F3742" />
        <mesh position={[0.85, 1.6, 0]} rotation-z={-0.9}><cylinderGeometry args={[0.1, 0.16, 0.7, 12]} /><meshStandardMaterial color="#C9D3DC" /></mesh>
      </>)}
      {/* 電磁爐: a black glass plate; its ring glows under a steel pot */}
      {s('induction-stove', <>
        <B s={[3.4, 0.25, 3]} c="#1E2228" />
        <mesh position={[0, 0.27, 0]} rotation-x={-Math.PI / 2}><ringGeometry args={[0.9, 1.15, 40]} /><meshStandardMaterial ref={parts.coil} color="#FF7A45" emissive="#FF5A1F" emissiveIntensity={0.4} /></mesh>
        <Cyl r={0.95} h={1.1} p={[0, 0.27, 0]} c="#B7C1CB" />
        <B s={[1.4, 0.12, 0.12]} p={[1.6, 1.05, 0]} c="#2F3742" />
      </>)}
      {/* 壓力鍋: a heavy pot with a long handle, its valve jiggling */}
      {s('pressure-cooker', <>
        <Cyl r={1.2} h={1.5} c="#AEB8C2" />
        <Cyl r={1.25} h={0.25} p={[0, 1.5, 0]} c="#8E99A5" />
        <B s={[1.8, 0.22, 0.4]} p={[1.9, 1.45, 0]} c="#2F3742" />
        <group ref={parts.valve} position={[0, 1.75, 0]}><Cyl r={0.18} h={0.35} c="#2F3742" /></group>
        <Steam at={[0, 2.2, 0]} refs={parts.puff} n={3} />
      </>)}
      {/* 瓦斯爐 under its 抽油煙機 (props for now): two burners with blue flames, a hood above */}
      {s('gas-stove', <>
        <B s={[4, 0.3, 2.8]} c="#2F3742" />
        {[-0.95, 0.95].map((x) => (
          <group key={x}>
            <Cyl r={0.55} h={0.15} p={[x, 0.3, 0]} c="#1E2228" />
            <mesh position={[x, 0.55, 0]}><coneGeometry args={[0.45, 0.35, 20, 1, true]} /><meshBasicMaterial color="#4C8DFF" transparent opacity={0.8} side={2} /></mesh>
          </group>
        ))}
      </>)}
      <group position={[AT['gas-stove'], 8.2, WALL + 1.4]}>
        <B s={[5.4, 1, 2.6]} c="#C9D3DC" />
        <B s={[1.6, 4, 1.4]} p={[0, 1, -0.5]} c="#B7C1CB" />
      </group>
      {/* 氣炸鍋: a black box with a drawer; a little fan turns inside the top */}
      {s('air-fryer', <>
        <B s={[2.2, 2.6, 2.2]} c="#2A2E35" />
        <B s={[1.9, 1.1, 0.12]} p={[0, 0.3, 1.1]} c="#3A3F47" />
        <B s={[0.9, 0.18, 0.3]} p={[0, 0.8, 1.25]} c="#9AA5B1" />
        <mesh position={[0, 2.2, 1.11]}><circleGeometry args={[0.3, 20]} /><meshStandardMaterial color="#FF7A45" emissive="#FF5A1F" emissiveIntensity={0.5} /></mesh>
        <group ref={parts.fan} position={[0, 2.65, 0]}>
          {[0, 1, 2].map((i) => <mesh key={i} rotation-y={(i * Math.PI * 2) / 3}><boxGeometry args={[1.2, 0.06, 0.2]} /><meshStandardMaterial color="#9AA5B1" /></mesh>)}
        </group>
      </>)}
      {/* 烤箱 (a prop for now): a small oven with a glass door and two knobs */}
      {s('toaster-oven', <>
        <B s={[3, 1.8, 2]} c="#C0392B" />
        <mesh position={[-0.35, 0.9, 1.01]}><planeGeometry args={[1.9, 1.2]} /><meshStandardMaterial color="#3A2A22" /></mesh>
        {[1.2, 0.6].map((y) => <mesh key={y} position={[1.15, y, 1.03]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.18, 0.18, 0.08, 16]} /><meshStandardMaterial color="#F2F4F7" /></mesh>)}
      </>)}
      {/* 糖跑去哪: a big clear glass of water on a round wooden tray, with a spoon, and sugar grains sinking in it,
          near the front of the counter; drawn big, so a child can see it and tap it */}
      {s('dissolving', <group scale={1.8}>
        <mesh position={[0, -0.02, 0]}><cylinderGeometry args={[0.78, 0.78, 0.05, 32]} /><meshStandardMaterial color="#D9A86C" /></mesh>
        <mesh position={[0, 0.7, 0]}><cylinderGeometry args={[0.5, 0.42, 1.4, 28, 1, true]} /><meshStandardMaterial color="#FFFFFF" transparent opacity={0.35} side={2} /></mesh>
        <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.47, 0.4, 0.98, 28]} /><meshStandardMaterial color="#BFE3FA" transparent opacity={0.8} /></mesh>
        <mesh position={[0, 0.03, 0]}><cylinderGeometry args={[0.42, 0.42, 0.06, 28]} /><meshStandardMaterial color="#DDEFFA" /></mesh>
        {[[-0.15, 0.25, 0.1], [0.1, 0.5, -0.1], [0.05, 0.8, 0.15], [-0.1, 0.65, -0.05]].map((p, i) => (
          <mesh key={i} ref={(m) => { parts.sugar.current[i] = m }} position={p as V3}><boxGeometry args={[0.09, 0.09, 0.09]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        ))}
        <mesh position={[0.18, 1.2, 0]} rotation-z={-0.25}><cylinderGeometry args={[0.04, 0.04, 1.6, 10]} /><meshStandardMaterial color="#9AA5B1" /></mesh>
      </group>, TOP, 0)}
      {/* 保溫瓶: a tall flask with a cup for a lid */}
      {s('thermos', <>
        <Cyl r={0.55} h={2.8} c="#2E86C1" />
        <Cyl r={0.6} h={0.7} p={[0, 2.8, 0]} c="#E7ECEA" />
        <B s={[0.9, 0.1, 0.1]} p={[0, 1.4, 0.55]} c="#E7ECEA" />
      </>)}
      {/* 刀子: a knife lying on its own small cutting board, beside a carrot */}
      {s('kitchen-knife', <>
        <B s={[3, 0.25, 2]} c="#D9A86C" />
        <B s={[1.8, 0.06, 0.45]} p={[-0.2, 0.25, 0.2]} c="#DDE3E8" />
        <B s={[0.9, 0.18, 0.3]} p={[1.15, 0.25, 0.2]} c="#2F3742" />
        <mesh position={[0.2, 0.42, -0.5]} rotation-z={Math.PI / 2}><coneGeometry args={[0.18, 1.4, 16]} /><meshStandardMaterial color="#F07F1E" /></mesh>
      </>)}
      <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} />
    </>
  )
}

/** Keeps the whole counter in view; a tall phone shows the middle, and two fingers slide. */
function Fit() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360) * (size.width / size.height)
    const d = (size.width < size.height ? 13 : 34) / tan
    camera.position.copy(new Vector3(0, 5, 0).add(new Vector3(0, 0.25, 1).normalize().multiplyScalar(d)))
  }, [camera, size.width, size.height])
  return null
}

/** ids: the shelf's topics that exist. */
export default function Kitchen3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const { held, props } = useHold()
  const live = new Set(ids.filter((id) => id in names))
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className="street3d world-kitchen" role="group" aria-label="3D 廚房：點廚具打開主題 A 3D kitchen: tap a kitchen tool to open its topic" {...props}>
      <Canvas camera={{ position: [0, 10, 60], fov: 42 }} dpr={[1, 2]}>
        <Fit />
        <Glints world="kitchen" still={still}>
          <World live={live} pins={pins} still={still} held={held} />
        </Glints>
        <OrbitControls target={[0, 5, 0]} enableDamping minDistance={10} maxDistance={100} screenSpacePanning
          onChange={(e) => {
            // Sliding stays along the counter.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-30, Math.min(26, t.x)), Math.max(0, Math.min(9, t.y)), Math.max(-3, Math.min(3, t.z)))
          }}
          minPolarAngle={0.9} maxPolarAngle={1.62} minAzimuthAngle={-0.8} maxAzimuthAngle={0.8} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <WorldHint text="一指轉，兩指滑或縮放，點廚具或泡泡；手放上去，會動的東西會停 One finger turns, two slide or zoom. Touch it and moving things stop" />
    </div>
  )
}

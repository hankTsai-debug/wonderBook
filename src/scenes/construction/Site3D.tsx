import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useRef } from 'react'
import { type Group, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { BubbleLinks, Bubbles, Glints, type Pins, Spot, useHold, type V3 } from '../world3d.tsx'
import WorldHint from '../WorldHint.tsx'

// 蓋房子 shelf page (Hank, 2026-12-27): a building site seen from the sidewalk, outside its fence,
// because that is where a child watches one from (the safety message of the shelf). Behind a
// yellow-and-black fence with a gate: a building going up (concrete floors, rebar sticking out of
// the top, scaffolding on its face) with a tower crane beside it, and on the dirt the machines: an
// excavator digging, a dump truck tipping its load, a concrete mixer turning its drum, a bulldozer
// pushing, a pile driver hammering and a road roller on a new road. A hard hat sits on the site
// office. Things move gently; a finger on the picture stops them.

const names = NAMES.construction
/** Where each thing stands: x along the site, z from the back (the building) to the fence. */
const AT: Record<string, V3> = {
  'road-roller': [-30, 0, 4], bulldozer: [-22, 0, -2], 'pile-driver': [-15, 0, -9], excavator: [-7, 0, -1],
  'dump-truck': [1, 0, 2], concrete: [9, 0, -12], scaffolding: [9, 0, -8], crane: [20, 0, -13],
  'concrete-mixer': [21, 0, 3], 'hard-hat': [31, 0, -1], 'site-fence': [-14, 0, 11],
}
const LIFT: Record<string, number> = { crane: 0, 'pile-driver': 1, scaffolding: 1, concrete: 1 }
/** The crane's jib turns, so its bubble sits above the top of its mast. */
const ANCHOR: Record<string, V3> = { crane: [0, 18, 0] }
const YELLOW = '#F2B705'
const DARK = '#2F3742'

function B({ s, p = [0, 0, 0], c, r = [0, 0, 0] }: { s: V3; p?: V3; c: string; r?: V3 }) {
  return <mesh position={[p[0], p[1] + s[1] / 2, p[2]]} rotation={r}><boxGeometry args={s} /><meshStandardMaterial color={c} /></mesh>
}
/** A wheel lying on its side along z (a truck's), or a drum along z (a roller's). */
function Wheel({ p, r = 0.6, w = 0.4, c = '#1E2228' }: { p: V3; r?: number; w?: number; c?: string }) {
  return <mesh position={p} rotation-x={Math.PI / 2}><cylinderGeometry args={[r, r, w, 20]} /><meshStandardMaterial color={c} /></mesh>
}
/** A crawler track: a long dark rounded block. */
function Track({ p, l = 4 }: { p: V3; l?: number }) {
  return (
    <group position={p}>
      <B s={[l, 0.8, 0.8]} c="#2A2E35" />
      <Wheel p={[-l / 2, 0.4, 0]} r={0.4} w={0.8} c="#2A2E35" />
      <Wheel p={[l / 2, 0.4, 0]} r={0.4} w={0.8} c="#2A2E35" />
    </group>
  )
}
/** A truck's cab, facing +x, with its window. */
function Cab({ p, c = YELLOW }: { p: V3; c?: string }) {
  return (
    <group position={p}>
      <B s={[1.8, 2, 2.2]} c={c} />
      <B s={[0.05, 0.8, 1.8]} p={[0.92, 1, 0]} c="#9FD3FF" />
    </group>
  )
}

/** The ground: dirt inside the fence, a sidewalk and a road outside it, a new road on the left. */
function Ground() {
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.01, -4]}><planeGeometry args={[90, 34]} /><meshStandardMaterial color="#C79A68" /></mesh>
      {/* dug earth around the excavator, and a pile of sand */}
      <mesh position={[-7, -0.2, -5]} scale={[1, 0.25, 1]}><sphereGeometry args={[3, 20, 12]} /><meshStandardMaterial color="#8E6A44" /></mesh>
      <mesh position={[4, 0, -4]} scale={[1, 0.55, 1]}><sphereGeometry args={[2.2, 20, 12]} /><meshStandardMaterial color="#E3C27A" /></mesh>
      {/* a new road: dark asphalt behind the roller, lighter loose gravel in front */}
      <mesh rotation-x={-Math.PI / 2} position={[-34, 0.01, 4]}><planeGeometry args={[12, 4]} /><meshStandardMaterial color="#3A3F47" /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[-25, 0.01, 4]}><planeGeometry args={[6, 4]} /><meshStandardMaterial color="#8C8C8C" /></mesh>
      {/* the sidewalk and the road outside the fence, where the camera stands */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.02, 15]}><planeGeometry args={[90, 6]} /><meshStandardMaterial color="#D9D4CC" /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 24]}><planeGeometry args={[90, 12]} /><meshStandardMaterial color="#5A6069" /></mesh>
    </>
  )
}

/** The fence along the front: panels striped yellow and black at the bottom, with a gate and a sign. */
function Fence() {
  return (
    <>
      {Array.from({ length: 22 }, (_, i) => {
        const x = -42 + i * 4
        if (x === -14 || x === -10) return null
        return (
          <group key={i} position={[x, 0, 12]}>
            <B s={[3.9, 2.4, 0.15]} c="#F4F1E8" />
            {[0, 1, 2, 3].map((k) => <B key={k} s={[0.5, 0.5, 0.17]} p={[-1.5 + k * 1, 0, 0]} r={[0, 0, 0.5]} c={k % 2 ? DARK : YELLOW} />)}
          </group>
        )
      })}
    </>
  )
}

type Parts = { arm: RefObject<Group | null>; bed: RefObject<Group | null>; drum: RefObject<Group | null>; hammer: RefObject<Group | null>; roller: RefObject<Group | null>; dozer: RefObject<Group | null>; slew: RefObject<Group | null> }

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const parts: Parts = { arm: useRef(null), bed: useRef(null), drum: useRef(null), hammer: useRef(null), roller: useRef(null), dozer: useRef(null), slew: useRef(null) }
  const time = useRef(3)

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    const m = still ? 0 : 1
    if (parts.arm.current) parts.arm.current.rotation.z = 0.35 + m * Math.sin(t * 0.8) * 0.3
    if (parts.bed.current) parts.bed.current.rotation.z = m * Math.max(0, Math.sin(t * 0.5)) * 0.6
    if (parts.drum.current) parts.drum.current.rotation.x = m * t * 1.5
    if (parts.hammer.current) parts.hammer.current.position.y = 7 + (still ? 1.5 : Math.abs(Math.sin(t * 1.6)) * 3)
    if (parts.roller.current) parts.roller.current.position.x = m * Math.sin(t * 0.4) * 1.6
    if (parts.dozer.current) parts.dozer.current.position.x = m * Math.sin(t * 0.5) * 1.2
    if (parts.slew.current) parts.slew.current.rotation.y = Math.PI * 0.85 + (still ? 0 : Math.sin(t * 0.2) * 0.5)
  })

  const s = (id: string, children: ReactNode) => (
    <Spot id={id} live={live.has(id)} at={AT[id]} spots={spots} pin={id in names}>{children}</Spot>
  )

  return (
    <>
      <color attach="background" args={['#CFE8F7']} />
      <fog attach="fog" args={['#CFE8F7', 110, 200]} />
      <hemisphereLight args={['#FFFFFF', '#B89668', 1.6]} />
      <directionalLight position={[-20, 30, 25]} intensity={1.5} />
      <Ground />
      <Fence />
      {/* 工地圍籬: the gate in the fence, shut, with a sign: a hand that says stop and a hard hat */}
      {s('site-fence', <>
        <B s={[7.8, 2.6, 0.2]} c={YELLOW} />
        {[-3, -1, 1, 3].map((x) => <B key={x} s={[0.12, 2.6, 0.22]} p={[x, 0, 0]} c={DARK} />)}
        <B s={[2.2, 2.2, 0.1]} p={[0, 2.8, 0.1]} c="#FFFFFF" />
        <mesh position={[0, 3.9, 0.18]}><circleGeometry args={[0.85, 28]} /><meshStandardMaterial color="#D7261E" /></mesh>
        <B s={[0.7, 0.9, 0.05]} p={[0, 3.45, 0.22]} c="#FFFFFF" />
      </>)}
      {/* 混凝土和鋼筋: the building going up, grey floors on columns, rebar sticking out on top */}
      {s('concrete', <>
        {[0, 1, 2, 3].map((f) => (
          <group key={f} position={[0, f * 3.2, 0]}>
            <B s={[10, 0.5, 7]} p={[0, 2.7, 0]} c="#B9BEC4" />
            {[[-4.5, -3], [4.5, -3], [-4.5, 3], [4.5, 3], [0, -3], [0, 3]].map(([x, z]) => <B key={`${x}${z}`} s={[0.6, 2.7, 0.6]} p={[x, 0, z]} c="#A9AFB6" />)}
          </group>
        ))}
        {[[-4.5, -3], [4.5, -3], [-4.5, 3], [4.5, 3], [0, -3], [0, 3]].flatMap(([x, z]) => [-0.2, 0.2].map((d) => (
          <B key={`${x}${z}${d}`} s={[0.08, 1.6, 0.08]} p={[x + d, 13.3, z]} c="#A0522D" />
        )))}
      </>)}
      {/* 施工架: scaffolding on the front of the building: poles, ledgers and planks, a green net */}
      {s('scaffolding', <>
        {[-4.6, -1.6, 1.4, 4.4].map((x) => <B key={x} s={[0.12, 13, 0.12]} p={[x, 0, 0]} c="#9AA5B1" />)}
        {[0, 1, 2, 3, 4].map((k) => (
          <group key={k}>
            <B s={[9.2, 0.12, 0.12]} p={[-0.1, k * 3.2, 0]} c="#9AA5B1" />
            <B s={[9.2, 0.12, 1.2]} p={[-0.1, k * 3.2 + 0.12, -0.6]} c="#C58B4F" />
          </group>
        ))}
        <mesh position={[-0.1, 6.5, 0.1]}><planeGeometry args={[9.2, 13]} /><meshStandardMaterial color="#3F9A4E" transparent opacity={0.25} side={2} /></mesh>
      </>)}
      {/* 起重機: a tower crane beside the building, its jib turning slowly */}
      {s('crane', <>
        <B s={[3, 0.8, 3]} c="#9AA5B1" />
        <B s={[1.2, 15, 1.2]} p={[0, 0.8, 0]} c={YELLOW} />
        <group ref={parts.slew} position={[0, 16, 0]}>
          <B s={[2, 1.6, 1.6]} c="#F2F4F7" />
          <B s={[16, 0.6, 0.6]} p={[8, 1.4, 0]} c={YELLOW} />
          <B s={[5, 0.6, 0.6]} p={[-2.5, 1.4, 0]} c={YELLOW} />
          <B s={[1.4, 1.4, 1.2]} p={[-4.2, 0, 0]} c="#7D858F" />
          <B s={[0.05, 5, 0.05]} p={[11, -3.6, 0]} c={DARK} />
          <B s={[2, 0.5, 0.8]} p={[11, -4.2, 0]} c="#A0522D" />
        </group>
      </>)}
      {/* 打樁機: a tall mast, a heavy hammer going up and down on a pile */}
      {s('pile-driver', <>
        <Track p={[0, 0, -1]} /><Track p={[0, 0, 1]} />
        <B s={[3.6, 1.6, 2.4]} p={[0, 0.8, 0]} c={YELLOW} />
        <B s={[0.5, 12, 0.5]} p={[1.6, 0.8, 0]} c="#D7261E" />
        <group ref={parts.hammer} position={[2.2, 7, 0]}><B s={[0.9, 1.6, 0.9]} c={DARK} /></group>
        <B s={[0.5, 4, 0.5]} p={[2.2, 0, 0]} c="#B9BEC4" />
      </>)}
      {/* 挖土機: tracks, a turning body with its cab, and an arm that digs */}
      {s('excavator', <>
        <Track p={[0, 0, -1.1]} /><Track p={[0, 0, 1.1]} />
        <B s={[3.4, 1.4, 2.6]} p={[0, 0.8, 0]} c={YELLOW} />
        <B s={[1.4, 1.6, 1.4]} p={[-0.6, 2.2, 0.5]} c={YELLOW} />
        <B s={[0.05, 1, 1.2]} p={[0.11, 2.6, 0.5]} c="#9FD3FF" />
        <group ref={parts.arm} position={[1.2, 2.2, -0.4]}>
          <B s={[4.2, 0.5, 0.5]} p={[2, 0, 0]} c={YELLOW} />
          <group position={[4, 0.2, 0]} rotation-z={-1.4}>
            <B s={[3, 0.4, 0.4]} p={[1.4, 0, 0]} c={YELLOW} />
            <B s={[0.9, 0.9, 1.2]} p={[2.9, -0.4, 0]} c={DARK} />
          </group>
        </group>
      </>)}
      {/* 砂石車: a truck whose bed tips up, pouring out gravel */}
      {s('dump-truck', <>
        {[-1.6, 0.4, 2.2].flatMap((x) => [-1.1, 1.1].map((z) => <Wheel key={`${x}${z}`} p={[x, 0.6, z]} />))}
        <B s={[5.4, 0.4, 2.2]} p={[0, 0.6, 0]} c={DARK} />
        <Cab p={[2.2, 1, 0]} />
        <group ref={parts.bed} position={[-2.6, 1, 0]}>
          <B s={[4, 1.4, 2.4]} p={[2, 0, 0]} c="#D7261E" />
          <mesh position={[2, 1.4, 0]} scale={[1, 0.4, 1]}><sphereGeometry args={[1.4, 16, 10]} /><meshStandardMaterial color="#8C8C8C" /></mesh>
        </group>
      </>)}
      {/* 水泥攪拌車: a truck with a big striped drum that keeps turning */}
      {s('concrete-mixer', <>
        {[-1.8, 0, 2.2].flatMap((x) => [-1.1, 1.1].map((z) => <Wheel key={`${x}${z}`} p={[x, 0.6, z]} />))}
        <B s={[5.8, 0.4, 2.2]} p={[0, 0.6, 0]} c={DARK} />
        <Cab p={[2.3, 1, 0]} c="#F2F4F7" />
        <group position={[-0.6, 2.6, 0]} rotation-z={0.25}>
          <group ref={parts.drum} rotation-z={Math.PI / 2}>
            <mesh><cylinderGeometry args={[1.1, 1.3, 3.6, 24]} /><meshStandardMaterial color="#F2F4F7" /></mesh>
            {[-1, 0, 1].map((y) => <mesh key={y} position={[0, y, 0]} rotation-x={0.4}><torusGeometry args={[1.25, 0.08, 6, 30]} /><meshStandardMaterial color="#D7261E" /></mesh>)}
          </group>
        </group>
      </>)}
      {/* 推土機: tracks and a wide blade in front, pushing dirt back and forth */}
      {s('bulldozer', <group ref={parts.dozer}>
        <Track p={[0, 0, -1.1]} /><Track p={[0, 0, 1.1]} />
        <B s={[3.4, 1.4, 2.6]} p={[0, 0.8, 0]} c={YELLOW} />
        <B s={[1.4, 1.4, 1.8]} p={[-0.8, 2.2, 0]} c={YELLOW} />
        <B s={[0.3, 1.6, 3.6]} p={[2.6, 0, 0]} c={DARK} />
        <mesh position={[3.6, 0.3, 0]} scale={[0.6, 0.35, 1.2]}><sphereGeometry args={[1.2, 14, 10]} /><meshStandardMaterial color="#8E6A44" /></mesh>
      </group>)}
      {/* 壓路機: a big steel drum in front and wheels behind, rolling the new road flat */}
      {s('road-roller', <group ref={parts.roller}>
        <Wheel p={[1.6, 1, 0]} r={1} w={2.4} c="#9AA5B1" />
        <Wheel p={[-1.6, 0.7, -1]} r={0.7} w={0.5} /><Wheel p={[-1.6, 0.7, 1]} r={0.7} w={0.5} />
        <B s={[3, 1.2, 2]} p={[-0.6, 0.9, 0]} c={YELLOW} />
        <B s={[1.4, 1.4, 1.6]} p={[-1, 2.1, 0]} c="#9FD3FF" />
      </group>)}
      {/* 安全帽: the site office (a container) with a giant yellow hard hat on its roof */}
      {s('hard-hat', <>
        <B s={[5, 2.6, 2.6]} c="#3F7FD9" />
        <B s={[1.2, 1.2, 0.05]} p={[-1.2, 0.9, 1.31]} c="#9FD3FF" />
        <mesh position={[0.6, 2.6, 0]} scale={[1, 0.8, 1]}><sphereGeometry args={[1.2, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={YELLOW} /></mesh>
        <mesh position={[0.6, 2.62, 0]}><cylinderGeometry args={[1.6, 1.6, 0.1, 28]} /><meshStandardMaterial color={YELLOW} /></mesh>
      </>)}
      <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} anchor={ANCHOR} />
    </>
  )
}

/** Keeps the whole site in view from the sidewalk; a tall phone shows the middle, and two fingers slide. */
function Fit() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360) * (size.width / size.height)
    const d = (size.width < size.height ? 16 : 38) / tan
    camera.position.copy(new Vector3(0, 5, -2).add(new Vector3(0, 0.42, 1).normalize().multiplyScalar(d)))
  }, [camera, size.width, size.height])
  return null
}

/** ids: the shelf's topics that exist. */
export default function Site3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const { held, props } = useHold()
  const live = new Set(ids.filter((id) => id in names))
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className="street3d world-construction" role="group" aria-label="3D 工地，從圍籬外的人行道看：點機器打開主題 A 3D building site, seen from the sidewalk outside its fence: tap a machine to open its topic" {...props}>
      <Canvas camera={{ position: [0, 14, 60], fov: 42 }} dpr={[1, 2]}>
        <Fit />
        <Glints world="construction" still={still}>
          <World live={live} pins={pins} still={still} held={held} />
        </Glints>
        <OrbitControls target={[0, 5, -2]} enableDamping minDistance={12} maxDistance={110} screenSpacePanning
          onChange={(e) => {
            // Sliding stays along the sidewalk, outside the fence.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-34, Math.min(34, t.x)), Math.max(1, Math.min(14, t.y)), Math.max(-8, Math.min(4, t.z)))
          }}
          minPolarAngle={0.8} maxPolarAngle={1.5} minAzimuthAngle={-0.8} maxAzimuthAngle={0.8} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <WorldHint text="一指轉，兩指滑或縮放，點機器或泡泡；手放上去，會動的東西會停 One finger turns, two slide or zoom. Touch it and moving things stop" />
    </div>
  )
}

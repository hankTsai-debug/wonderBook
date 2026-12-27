import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useRef } from 'react'
import { type Group, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { BubbleLinks, Bubbles, Glints, type Pins, Spot, useHold, type V3 } from '../world3d.tsx'
import WorldHint from '../WorldHint.tsx'
import { Bulldozer, ConcreteMixer, DumpTruck, Excavator, PileDriver, RoadRoller } from './models/machines.tsx'
import { Building, Crane, Fence, Gate, Office, Props, Scaffolding } from './models/site.tsx'

// 蓋房子 shelf page (Hank, 2026-12-27): a building site seen from the sidewalk, outside its fence,
// because that is where a child watches one from (the safety message of the shelf). Behind a
// yellow-and-black fence with a gate: a building going up (concrete floors, rebar sticking out of
// the top, scaffolding on its face) with a tower crane beside it, and on the dirt the machines: an
// excavator digging, a dump truck tipping its load, a concrete mixer turning its drum, a bulldozer
// pushing, a pile driver hammering and a road roller on a new road. A hard hat sits on the site
// office. Things move gently; a finger on the picture stops them.
// Each machine is built from its real parts (tracks with rollers and pads, cabs with glass, hydraulic
// cylinders, wheels with hubs) in ./models/, where all parts of one colour are joined into one mesh.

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
      <Props />
      {/* 工地圍籬: the gate in the fence, shut, with its signs: a hand that says stop, and wear a hard hat */}
      {s('site-fence', <Gate />)}
      {/* 混凝土和鋼筋: the building going up: concrete floors on columns, a fresh pour, rebar sticking up */}
      {s('concrete', <Building />)}
      {/* 施工架: scaffolding on the front of the building: poles, planks, guard rails, a green net */}
      {s('scaffolding', <Scaffolding />)}
      {/* 起重機: a tower crane beside the building, its jib turning slowly */}
      {s('crane', <Crane slew={parts.slew} />)}
      {/* 打樁機: a tall mast, a heavy hammer going up and down on a pile */}
      {s('pile-driver', <PileDriver hammer={parts.hammer} />)}
      {/* 挖土機: tracks, a turning body with its cab, and an arm that digs */}
      {s('excavator', <Excavator arm={parts.arm} />)}
      {/* 砂石車: a truck whose box tips up, pouring out gravel */}
      {s('dump-truck', <DumpTruck bed={parts.bed} />)}
      {/* 水泥攪拌車: a truck with a big striped drum that keeps turning */}
      {s('concrete-mixer', <ConcreteMixer drum={parts.drum} />)}
      {/* 推土機: tracks and a wide blade in front, pushing dirt back and forth */}
      {s('bulldozer', <Bulldozer dozer={parts.dozer} />)}
      {/* 壓路機: a big steel drum in front and tyres behind, rolling the new road flat */}
      {s('road-roller', <RoadRoller roll={parts.roller} />)}
      {/* 安全帽: the site office (a container) with a giant yellow hard hat on its roof */}
      {s('hard-hat', <Office />)}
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

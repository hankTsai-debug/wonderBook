import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { type ReactNode, type RefObject, useEffect, useRef } from 'react'
import { AdditiveBlending, type Group, type Mesh, type MeshStandardMaterial, Vector3 } from 'three'
import { NAMES } from '../worldNames.ts'
import { BubbleLinks, Bubbles, Egg, Glints, type Pins, Point, Rod, Spot, useHold, type V3 } from '../world3d.tsx'
import WorldHint from '../WorldHint.tsx'

// 物理 shelf page: a bright science room. A long lab bench runs across it, and on the bench stands
// one small experiment for each topic: a magnet lifting nails, a battery lighting a bulb, a torch
// throwing a ball's shadow on the wall, a drum sending out rings of sound, a rover on a patch of
// Mars, an apple falling from a little tree, a seesaw, a tank where a boat floats and a stone
// sinks, a bottle whose lowest hole squirts furthest, a balloon, and a pot on a hot plate beside a
// melting ice cube. Everything moves gently; while a finger or the mouse is on the picture it stops,
// so a small child can tap a bubble.

const names = NAMES.physics
/** Where each experiment stands along the bench, left to right. */
const ORDER = ['magnets', 'electricity', 'light-shadow', 'sound', 'sound-on-mars', 'gravity', 'simple-machines', 'float-sink', 'water-pressure', 'air-pressure', 'heat'] as const
const X = Object.fromEntries(ORDER.map((id, i) => [id, -28 + i * 5.6])) as Record<(typeof ORDER)[number], number>
const LIFT: Record<string, number> = { gravity: 0.6, 'light-shadow': 0.6, 'water-pressure': 0.6 }
/** The top of the bench, the back wall and the floor. */
const TOP = 0
const WALL = -6
const FLOOR = -4.6

/** A see-through glass part, for the tank, the bottle and the bulb. */
function Glass({ children, p = [0, 0, 0], tint = '#DDF3FF' }: { children: ReactNode; p?: V3; tint?: string }) {
  return (
    <mesh position={p}>
      {children}
      <meshStandardMaterial color={tint} transparent opacity={0.28} roughness={0.1} depthWrite={false} />
    </mesh>
  )
}

/** The room: a cream wall with a chalkboard, a wooden floor and a long bench with legs. */
function Room() {
  return (
    <>
      <mesh position={[0, 6, WALL]}><planeGeometry args={[80, 30]} /><meshStandardMaterial color="#FFF3DC" /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, FLOOR, 4]}><planeGeometry args={[80, 24]} /><meshStandardMaterial color="#E2B97F" /></mesh>
      {/* floor boards */}
      {Array.from({ length: 13 }, (_, i) => (
        <mesh key={i} rotation-x={-Math.PI / 2} position={[-36 + i * 6, FLOOR + 0.01, 4]}><planeGeometry args={[0.08, 24]} /><meshBasicMaterial color="#C9995E" /></mesh>
      ))}
      {/* the bench top and its legs */}
      <mesh position={[0, TOP - 0.3, -1.5]}><boxGeometry args={[66, 0.6, 7]} /><meshStandardMaterial color="#F2F4F7" /></mesh>
      <mesh position={[0, TOP - 0.62, 2]}><boxGeometry args={[66, 0.08, 0.2]} /><meshStandardMaterial color="#3F7FD9" /></mesh>
      {[-32, -16, 0, 16, 32].map((x) => (
        <mesh key={x} position={[x, (TOP - 0.6 + FLOOR) / 2, -1.5]}><boxGeometry args={[0.6, TOP - 0.6 - FLOOR, 6]} /><meshStandardMaterial color="#B9C4D2" /></mesh>
      ))}
      {/* a chalkboard high on the wall, with chalk drawings: an atom, a wave and an arrow */}
      <group position={[0, 11.5, WALL + 0.05]}>
        <mesh><boxGeometry args={[30, 6, 0.2]} /><meshStandardMaterial color="#8A5A2B" /></mesh>
        <mesh position={[0, 0, 0.12]}><planeGeometry args={[29, 5.2]} /><meshStandardMaterial color="#2F5D4A" /></mesh>
        {[0, 1.05, 2.1].map((a) => (
          <mesh key={a} position={[-9, 0, 0.15]} rotation-z={a} scale={[1, 0.38, 1]}><torusGeometry args={[1.8, 0.05, 6, 40]} /><meshBasicMaterial color="#F2F2E8" /></mesh>
        ))}
        <mesh position={[-9, 0, 0.15]}><circleGeometry args={[0.3, 20]} /><meshBasicMaterial color="#FFD86B" /></mesh>
        {Array.from({ length: 16 }, (_, i) => (
          <mesh key={i} position={[-2.6 + i * 0.4, Math.sin(i * 0.8) * 0.9, 0.15]} rotation-z={Math.cos(i * 0.8) * 0.9}><planeGeometry args={[0.45, 0.08]} /><meshBasicMaterial color="#F2F2E8" /></mesh>
        ))}
        <mesh position={[8, 0, 0.15]}><planeGeometry args={[4, 0.12]} /><meshBasicMaterial color="#F2F2E8" /></mesh>
        <mesh position={[10.2, 0, 0.15]} rotation-z={-Math.PI / 2}><circleGeometry args={[0.45, 3]} /><meshBasicMaterial color="#F2F2E8" /></mesh>
      </group>
      {/* a shelf with flasks, at each end of the wall */}
      {[-26, 26].map((x) => (
        <group key={x} position={[x, 9, WALL + 0.6]}>
          <mesh><boxGeometry args={[9, 0.3, 1.2]} /><meshStandardMaterial color="#C58B4F" /></mesh>
          {([[-3, '#7FD1A8'], [-0.5, '#FF9AA8'], [2.4, '#8FB8FF']] as const).map(([dx, c]) => (
            <group key={dx} position={[dx, 0.15, 0]}>
              <mesh position={[0, 0.7, 0]}><sphereGeometry args={[0.7, 20, 14]} /><meshStandardMaterial color={c} transparent opacity={0.75} /></mesh>
              <Rod p={[0, 1.6, 0]} h={0.8} r={0.2} c="#DDEFFF" />
            </group>
          ))}
        </group>
      ))}
    </>
  )
}

type Parts = {
  nails: RefObject<(Group | null)[]>; bulb: RefObject<MeshStandardMaterial | null>; ball: RefObject<Group | null>; shadow: RefObject<Mesh | null>
  rings: RefObject<(Mesh | null)[]>; rover: RefObject<Group | null>; apple: RefObject<Group | null>; plank: RefObject<Group | null>
  boat: RefObject<Group | null>; drops: RefObject<(Mesh | null)[]>; balloon: RefObject<Group | null>; steam: RefObject<(Mesh | null)[]>; ice: RefObject<Group | null>
}

/** 磁鐵: a red horseshoe magnet on a stand, holding up a little chain of nails that sway. */
function Magnet({ nails }: Pick<Parts, 'nails'>) {
  return (
    <group>
      <mesh position={[-1.6, 0.15, 0]}><boxGeometry args={[1.6, 0.3, 1.6]} /><meshStandardMaterial color="#6B7A8F" /></mesh>
      <Rod p={[-1.9, 2.6, 0]} h={4.8} r={0.12} c="#8C99AA" />
      <Rod p={[-1, 4.9, 0]} h={1.9} r={0.1} c="#8C99AA" rz={Math.PI / 2} />
      <group position={[0, 4.1, 0]}>
        {/* the U, opening down, with grey tips */}
        <mesh rotation-z={0}><torusGeometry args={[0.7, 0.28, 12, 28, Math.PI]} /><meshStandardMaterial color="#E03B3B" /></mesh>
        {[-0.7, 0.7].map((x) => <mesh key={x} position={[x, -0.35, 0]}><cylinderGeometry args={[0.28, 0.28, 0.7, 16]} /><meshStandardMaterial color="#C7CED8" /></mesh>)}
        {/* nails hang from the tips, one under the other */}
        {[-0.7, 0.7].map((x, side) => (
          <group key={x} ref={(g) => { nails.current[side] = g }} position={[x, -0.7, 0]}>
            {[0, 1].map((k) => (
              <group key={k} position={[0, -k * 1.05, 0]}>
                <mesh position={[0, -0.05, 0]}><cylinderGeometry args={[0.16, 0.16, 0.08, 12]} /><meshStandardMaterial color="#9AA3AE" /></mesh>
                <Rod p={[0, -0.5, 0]} h={0.9} r={0.06} c="#9AA3AE" />
                <Point p={[0, -1.02, 0]} h={0.16} r={0.06} c="#9AA3AE" rz={Math.PI} />
              </group>
            ))}
          </group>
        ))}
      </group>
    </group>
  )
}

/** 電: a battery, wires in a full loop, and a bulb that glows while the loop is closed. */
function Circuit({ bulb }: Pick<Parts, 'bulb'>) {
  const wire = '#E8590C'
  return (
    <group>
      {/* the battery lies on its side */}
      <group position={[-1, 0.55, 0]} rotation-z={Math.PI / 2}>
        <Rod p={[0, 0, 0]} h={2} r={0.55} c="#2F3B4C" />
        <Rod p={[0, 0.55, 0]} h={0.9} r={0.56} c="#F2B705" />
        <Rod p={[0, 1.08, 0]} h={0.16} r={0.2} c="#C7CED8" />
      </group>
      {/* the wires: from each end of the battery up to the bulb */}
      <Rod p={[-2.2, 0.55, 0]} h={0.4} r={0.06} c={wire} rz={Math.PI / 2} />
      <Rod p={[-2.4, 1.6, 0]} h={2.1} r={0.06} c={wire} />
      <Rod p={[-1.65, 2.65, 0]} h={1.5} r={0.06} c={wire} rz={Math.PI / 2} />
      <Rod p={[0.2, 0.55, 0]} h={0.4} r={0.06} c={wire} rz={Math.PI / 2} />
      <Rod p={[0.4, 1.6, 0]} h={2.1} r={0.06} c={wire} />
      <Rod p={[-0.15, 2.65, 0]} h={0.7} r={0.06} c={wire} rz={Math.PI / 2} />
      {/* the bulb on its holder */}
      <mesh position={[-0.9, 2.65, 0]}><boxGeometry args={[1, 0.3, 0.8]} /><meshStandardMaterial color="#5B6778" /></mesh>
      <Rod p={[-0.9, 3.05, 0]} h={0.5} r={0.28} c="#C7CED8" />
      <mesh position={[-0.9, 3.85, 0]}>
        <sphereGeometry args={[0.7, 24, 18]} />
        <meshStandardMaterial ref={bulb} color="#FFF4B0" emissive="#FFD23F" emissiveIntensity={1} transparent opacity={0.9} />
      </mesh>
      <mesh position={[-0.9, 3.85, 0]}><sphereGeometry args={[1.2, 20, 14]} /><meshBasicMaterial color="#FFE680" transparent opacity={0.18} blending={AdditiveBlending} depthWrite={false} /></mesh>
    </group>
  )
}

/** 光和影子: a torch shines on a ball on a stick, and the ball's shadow moves on a white board beyond it. */
function Torch({ ball, shadow }: Pick<Parts, 'ball' | 'shadow'>) {
  return (
    <group>
      {/* the torch on the left, pointing right */}
      <group position={[-1.9, 1.3, 0]} rotation-z={-Math.PI / 2}>
        <Rod p={[0, -0.6, 0]} h={1.4} r={0.3} c="#3F7FD9" />
        <Rod p={[0, 0.3, 0]} h={0.45} r={0.42} r2={0.3} c="#3F7FD9" />
        <mesh position={[0, 0.53, 0]} rotation-x={-Math.PI / 2}><circleGeometry args={[0.4, 24]} /><meshBasicMaterial color="#FFF6C8" /></mesh>
      </group>
      <mesh position={[-1.75, 0.55, 0]}><boxGeometry args={[1.2, 0.3, 0.8]} /><meshStandardMaterial color="#6B7A8F" /></mesh>
      {/* the light beam: a soft yellow cone from the torch to the board */}
      <mesh position={[0.15, 1.3, 0]} rotation-z={Math.PI / 2}>
        <coneGeometry args={[1.5, 3.7, 24, 1, true]} />
        <meshBasicMaterial color="#FFE27A" transparent opacity={0.28} blending={AdditiveBlending} depthWrite={false} side={2} />
      </mesh>
      {/* the white board, turned a little towards us */}
      <group position={[2.2, 0, 0]} rotation-y={-0.5}>
        <mesh position={[0, 1.4, 0]}><boxGeometry args={[0.12, 2.8, 2.8]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        <mesh position={[-0.07, 1.3, 0]} rotation-y={-Math.PI / 2}><circleGeometry args={[1.3, 32]} /><meshBasicMaterial color="#FFF0A0" /></mesh>
        <mesh ref={shadow} position={[-0.08, 1.3, 0]} rotation-y={-Math.PI / 2}><circleGeometry args={[0.55, 28]} /><meshBasicMaterial color="#3B3020" transparent opacity={0.75} /></mesh>
      </group>
      {/* the ball on its stick bobs up and down */}
      <group ref={ball} position={[0.1, 0, 0]}>
        <mesh position={[0, 0.08, 0]}><cylinderGeometry args={[0.4, 0.4, 0.16, 16]} /><meshStandardMaterial color="#6B7A8F" /></mesh>
        <Rod p={[0, 0.65, 0]} h={1.1} r={0.05} c="#6B7A8F" />
        <mesh position={[0, 1.3, 0]}><sphereGeometry args={[0.32, 24, 18]} /><meshStandardMaterial color="#FF7A3D" /></mesh>
      </group>
    </group>
  )
}

/** 聲音: a drum; when it is hit it shakes, and rings of sound spread out from it. */
function Drum({ rings }: Pick<Parts, 'rings'>) {
  return (
    <group>
      <Rod p={[0, 0.9, 0]} h={1.8} r={1.3} c="#D9363E" />
      <mesh position={[0, 1.81, 0]} rotation-x={-Math.PI / 2}><circleGeometry args={[1.3, 32]} /><meshStandardMaterial color="#FFF8EC" /></mesh>
      {[0.1, 1.7].map((y) => <mesh key={y} position={[0, y, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[1.32, 0.08, 8, 36]} /><meshStandardMaterial color="#F2B705" /></mesh>)}
      {/* two sticks lean on the drum */}
      <Rod p={[1.6, 1.4, 0.6]} h={2.2} r={0.06} c="#C58B4F" rz={0.7} />
      <Rod p={[1.8, 1.3, -0.3]} h={2.2} r={0.06} c="#C58B4F" rz={0.9} />
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => { rings.current[i] = m }} position={[0, 2.6, 0]}>
          <torusGeometry args={[1, 0.07, 8, 40]} />
          <meshBasicMaterial color="#5B4BB0" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  )
}

/** 在火星上說話: a patch of red Mars ground with a little rover that has a microphone on its mast. */
function MarsRover({ rover }: Pick<Parts, 'rover'>) {
  return (
    <group>
      <mesh position={[0, 0.1, 0]}><cylinderGeometry args={[2.5, 2.6, 0.2, 28]} /><meshStandardMaterial color="#C1502E" roughness={1} /></mesh>
      {[[-1.5, 0.8], [1.6, -0.9], [0.4, 1.6]].map(([x, z]) => <mesh key={x} position={[x, 0.3, z]} scale={[1, 0.6, 1]}><dodecahedronGeometry args={[0.25]} /><meshStandardMaterial color="#8E3B22" /></mesh>)}
      <group ref={rover} position={[0, 0.2, 0]}>
        <mesh position={[0, 0.75, 0]}><boxGeometry args={[1.6, 0.45, 1]} /><meshStandardMaterial color="#F2F4F7" /></mesh>
        <mesh position={[0, 1.02, 0]}><boxGeometry args={[1.8, 0.08, 1.2]} /><meshStandardMaterial color="#2F4A7A" /></mesh>
        {[-0.6, 0, 0.6].flatMap((x) => [0.6, -0.6].map((z) => (
          <mesh key={`${x}${z}`} position={[x, 0.3, z]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.28, 0.28, 0.22, 16]} /><meshStandardMaterial color="#3A3A3A" /></mesh>
        )))}
        <Rod p={[0.55, 1.6, 0]} h={1.2} r={0.06} c="#C7CED8" />
        <mesh position={[0.55, 2.25, 0]}><boxGeometry args={[0.5, 0.3, 0.35]} /><meshStandardMaterial color="#F2F4F7" /></mesh>
        {/* the microphone: a small round head on the mast */}
        <mesh position={[0.9, 2.25, 0]}><sphereGeometry args={[0.13, 14, 10]} /><meshStandardMaterial color="#2F3B4C" /></mesh>
      </group>
    </group>
  )
}

/** 重力: a little apple tree; an apple falls to the bench again and again. */
function AppleTree({ apple }: Pick<Parts, 'apple'>) {
  return (
    <group>
      <mesh position={[-0.6, 0.15, 0]}><cylinderGeometry args={[1.1, 1.2, 0.3, 20]} /><meshStandardMaterial color="#8A5A3C" /></mesh>
      <Rod p={[-0.6, 1.6, 0]} h={3} r={0.22} r2={0.3} c="#8A5A3C" />
      <mesh position={[-0.6, 4, 0]} scale={[1.6, 1.3, 1.3]}><icosahedronGeometry args={[1.2, 1]} /><meshStandardMaterial color="#4FAE5C" flatShading /></mesh>
      {[[-1.5, 4.4, 0.9], [0.2, 4.8, 0.8], [-0.4, 3.6, 1.3]].map(([x, y, z]) => <mesh key={x} position={[x, y, z]}><sphereGeometry args={[0.22, 14, 10]} /><meshStandardMaterial color="#E03B3B" /></mesh>)}
      <group ref={apple} position={[1, 3.4, 0.6]}>
        <mesh><sphereGeometry args={[0.32, 18, 14]} /><meshStandardMaterial color="#E03B3B" /></mesh>
        <Rod p={[0, 0.36, 0]} h={0.2} r={0.03} c="#6B4A2A" />
      </group>
    </group>
  )
}

/** 槓桿和滑輪: a seesaw on a triangle, with a big block and a small block, rocking slowly. */
function Seesaw({ plank }: Pick<Parts, 'plank'>) {
  return (
    <group>
      <mesh position={[0, 0.6, 0]} rotation-y={Math.PI / 4}><coneGeometry args={[0.85, 1.2, 3]} /><meshStandardMaterial color="#F2B705" /></mesh>
      <group ref={plank} position={[0, 1.25, 0]}>
        <mesh><boxGeometry args={[4.6, 0.18, 1]} /><meshStandardMaterial color="#C58B4F" /></mesh>
        <mesh position={[-1.9, 0.5, 0]}><boxGeometry args={[0.8, 0.8, 0.8]} /><meshStandardMaterial color="#3F7FD9" /></mesh>
        <mesh position={[1.9, 0.35, 0]}><boxGeometry args={[0.5, 0.5, 0.5]} /><meshStandardMaterial color="#4FAE5C" /></mesh>
      </group>
    </group>
  )
}

/** 浮和沉: a glass tank of water; a toy boat bobs on top and a stone lies on the bottom. */
function Tank({ boat }: Pick<Parts, 'boat'>) {
  return (
    <group>
      <Glass p={[0, 1.5, 0]}><boxGeometry args={[4, 3, 2.4]} /></Glass>
      <mesh position={[0, 1.2, 0]}><boxGeometry args={[3.85, 2.3, 2.25]} /><meshStandardMaterial color="#5FB4FF" transparent opacity={0.45} depthWrite={false} /></mesh>
      <mesh position={[0.8, 0.35, 0.2]} scale={[1, 0.6, 0.8]}><dodecahedronGeometry args={[0.45]} /><meshStandardMaterial color="#7D8590" flatShading /></mesh>
      <group ref={boat} position={[-0.6, 2.4, 0]}>
        <mesh scale={[1, 0.45, 0.6]}><sphereGeometry args={[0.8, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /><meshStandardMaterial color="#FF9F1C" side={2} /></mesh>
        <Rod p={[0, 0.55, 0]} h={1.1} r={0.04} c="#6B4A2A" />
        <mesh position={[0.25, 0.7, 0]}><circleGeometry args={[0.4, 3]} /><meshStandardMaterial color="#FFFFFF" side={2} /></mesh>
      </group>
    </group>
  )
}

/**
 * 水壓: a tall bottle of water with three holes, on a stand. The deeper a hole, the faster its water
 * comes out. How far a jet lands also depends on how high the hole is, so on a bottle standing on the
 * tray the middle jet would land furthest (Torricelli: reach = 2·√(depth · height)). On a stand
 * 1.6 high, the lowest jet lands furthest, as the picture should teach: the reaches below are those
 * of Torricelli's law (5.4 : 5.1 : 3.5), scaled to fit the tray.
 */
const STAND = 1.6
const JETS = [{ y: 3.4 + STAND, reach: 1.5 }, { y: 2.3 + STAND, reach: 2.15 }, { y: 1.2 + STAND, reach: 2.3 }]
const DROPS_PER_JET = 6
function Bottle({ drops }: Pick<Parts, 'drops'>) {
  return (
    <group>
      <mesh position={[-0.9, STAND / 2, 0]}><boxGeometry args={[1.4, STAND, 1.4]} /><meshStandardMaterial color="#56708F" /></mesh>
      <group position={[-0.9, STAND, 0]}>
        <Glass p={[0, 2.3, 0]}><cylinderGeometry args={[0.8, 0.8, 4.4, 24]} /></Glass>
        <mesh position={[0, 2.1, 0]}><cylinderGeometry args={[0.75, 0.75, 3.9, 24]} /><meshStandardMaterial color="#2F8CEB" transparent opacity={0.75} depthWrite={false} /></mesh>
        {JETS.map(({ y }) => <mesh key={y} position={[0.79, y - STAND, 0]} rotation-z={Math.PI / 2}><circleGeometry args={[0.1, 12]} /><meshBasicMaterial color="#1B4F8C" /></mesh>)}
      </group>
      {/* a tray catches the water */}
      <mesh position={[1, 0.12, 0]}><boxGeometry args={[3, 0.24, 1.6]} /><meshStandardMaterial color="#B9C4D2" /></mesh>
      {JETS.flatMap((_, j) => Array.from({ length: DROPS_PER_JET }, (_, i) => (
        <mesh key={`${j}${i}`} ref={(m) => { drops.current[j * DROPS_PER_JET + i] = m }}>
          <sphereGeometry args={[0.13, 10, 8]} />
          <meshStandardMaterial color="#1E6FE0" />
        </mesh>
      )))}
    </group>
  )
}

/** 氣壓: a round balloon on a string, tied to a weight, that slowly swells and shrinks. */
function Balloon({ balloon }: Pick<Parts, 'balloon'>) {
  return (
    <group>
      <mesh position={[0, 0.25, 0]}><boxGeometry args={[0.7, 0.5, 0.7]} /><meshStandardMaterial color="#5B6778" /></mesh>
      <Rod p={[0, 1.7, 0]} h={2.6} r={0.025} c="#FFFFFF" />
      <group ref={balloon} position={[0, 4, 0]}>
        <Egg s={[1.2, 1.4, 1.2]} c="#8E6BFF" />
        <Point p={[0, -1.45, 0]} h={0.3} r={0.15} c="#7A5AE6" />
        <mesh position={[-0.4, 0.5, 0.95]}><sphereGeometry args={[0.2, 12, 8]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.6} /></mesh>
      </group>
    </group>
  )
}

/** 熱: a pot on a glowing hot plate, with steam rising, and an ice cube beside it that melts and comes back. */
function Stove({ steam, ice }: Pick<Parts, 'steam' | 'ice'>) {
  return (
    <group>
      <mesh position={[-0.5, 0.25, 0]}><boxGeometry args={[2.6, 0.5, 2.2]} /><meshStandardMaterial color="#F2F4F7" /></mesh>
      <mesh position={[-0.5, 0.52, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.7, 0.1, 8, 32]} /><meshStandardMaterial color="#FF4A1C" emissive="#FF3300" emissiveIntensity={1.2} /></mesh>
      <Rod p={[-0.5, 1.25, 0]} h={1.3} r={1} r2={0.9} c="#9AA3AE" />
      {[1, -1].map((side) => <Rod key={side} p={[-0.5 + side * 1.2, 1.6, 0]} h={0.15} r={0.08} c="#2F3B4C" rz={Math.PI / 2} />)}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} ref={(m) => { steam.current[i] = m }} position={[-0.5, 2.2, 0]}>
          <sphereGeometry args={[0.35, 14, 10]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.6} depthWrite={false} />
        </mesh>
      ))}
      {/* the ice cube on a dish, and its little puddle */}
      <mesh position={[1.7, 0.06, 0.6]}><cylinderGeometry args={[0.8, 0.8, 0.12, 24]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
      <mesh position={[1.7, 0.13, 0.6]}><cylinderGeometry args={[0.6, 0.6, 0.02, 24]} /><meshStandardMaterial color="#9FD3FF" transparent opacity={0.7} /></mesh>
      <group ref={ice} position={[1.7, 0.14, 0.6]}>
        <mesh position={[0, 0.3, 0]}><boxGeometry args={[0.6, 0.6, 0.6]} /><meshStandardMaterial color="#CFEFFF" transparent opacity={0.85} roughness={0.1} /></mesh>
      </group>
    </group>
  )
}

function World({ live, pins, still, held }: { live: Set<string>; pins: Pins; still: boolean; held: RefObject<boolean> }) {
  const spots = useRef<Record<string, Group | null>>({})
  const parts: Parts = {
    nails: useRef([]), bulb: useRef(null), ball: useRef(null), shadow: useRef(null), rings: useRef([]), rover: useRef(null),
    apple: useRef(null), plank: useRef(null), boat: useRef(null), drops: useRef([]), balloon: useRef(null), steam: useRef([]), ice: useRef(null),
  }
  const time = useRef(3)

  useFrame((_, dt) => {
    if (!still && !held.current) time.current += Math.min(dt, 0.1)
    const t = time.current
    // With reduced motion, everything holds a calm pose: the apple on its branch, the rings still.
    const m = still ? 0 : 1
    parts.nails.current.forEach((g, i) => { if (g) g.rotation.z = m * Math.sin(t * 1.5 + i * 1.3) * 0.12 })
    if (parts.bulb.current) parts.bulb.current.emissiveIntensity = 0.9 + m * Math.sin(t * 2) * 0.25
    // The shadow on the board moves with the ball, but further, because the board is further from the torch.
    const by = m * Math.sin(t * 0.7) * 0.35
    if (parts.ball.current) parts.ball.current.position.y = by
    if (parts.shadow.current) parts.shadow.current.position.y = 1.3 + by * 2
    parts.rings.current.forEach((r, i) => {
      if (!r) return
      const k = still ? 0.4 + i * 0.2 : (t * 0.5 + i / 3) % 1
      r.position.y = 2.2 + k * 2.2
      r.scale.setScalar(0.5 + k * 1.6)
      r.rotation.x = Math.PI / 2
      ;(r.material as MeshStandardMaterial).opacity = 0.7 * (1 - k)
    })
    if (parts.rover.current) {
      parts.rover.current.position.x = m * Math.sin(t * 0.35) * 0.9
      parts.rover.current.rotation.y = m * Math.cos(t * 0.35) * 0.25
    }
    // The apple falls faster and faster, like anything dropped, then waits on the bench and is back.
    if (parts.apple.current) {
      const k = still ? 0 : (t * 0.45) % 1
      const fall = Math.min(1, Math.max(0, (k - 0.2) / 0.35))
      parts.apple.current.position.y = 3.4 - (3.4 - 0.32) * fall * fall
      parts.apple.current.visible = k < 0.92
    }
    if (parts.plank.current) parts.plank.current.rotation.z = m * Math.sin(t * 0.8) * 0.22
    if (parts.boat.current) {
      parts.boat.current.position.y = 2.4 + m * Math.sin(t * 1.4) * 0.07
      parts.boat.current.rotation.z = m * Math.sin(t * 1.1) * 0.08
    }
    // Each jet is a curve of drops: water from a deeper hole leaves faster and lands further away.
    JETS.forEach(({ y, reach }, j) => {
      for (let i = 0; i < DROPS_PER_JET; i++) {
        const d = parts.drops.current[j * DROPS_PER_JET + i]
        if (!d) continue
        const k = ((still ? 0 : t * 0.8) + i / DROPS_PER_JET) % 1
        d.position.set(-0.1 + reach * k, y - (y - 0.3) * k * k, 0)
      }
    })
    if (parts.balloon.current) {
      const b = 1 + m * Math.sin(t * 0.6) * 0.1
      parts.balloon.current.scale.set(b, b, b)
      parts.balloon.current.rotation.z = m * Math.sin(t * 0.9) * 0.06
    }
    parts.steam.current.forEach((s, i) => {
      if (!s) return
      const k = still ? 0.3 + i * 0.15 : (t * 0.4 + i / 4) % 1
      s.position.set(-0.5 + Math.sin(k * 6 + i) * 0.25, 2.1 + k * 2.4, 0)
      s.scale.setScalar(0.6 + k * 0.9)
      ;(s.material as MeshStandardMaterial).opacity = 0.65 * (1 - k)
    })
    // The ice cube shrinks as it melts, then a new one is there.
    if (parts.ice.current) {
      const k = still ? 0 : (t * 0.08) % 1
      const s = 1 - k * 0.6
      parts.ice.current.scale.set(s, s, s)
    }
  })

  // Each experiment is drawn a size bigger than its parts, so it reads well from across the room.
  const s = (id: (typeof ORDER)[number], children: ReactNode) => (
    <Spot id={id} live={live.has(id)} at={[X[id], TOP, 0]} spots={spots}><group scale={1.35}>{children}</group></Spot>
  )

  return (
    <>
      <color attach="background" args={['#FFF3DC']} />
      <hemisphereLight args={['#FFFFFF', '#C9A97A', 1.7]} />
      <directionalLight position={[-12, 26, 20]} intensity={1.5} />
      <Room />
      {s('magnets', <Magnet nails={parts.nails} />)}
      {s('electricity', <Circuit bulb={parts.bulb} />)}
      {s('light-shadow', <Torch ball={parts.ball} shadow={parts.shadow} />)}
      {s('sound', <Drum rings={parts.rings} />)}
      {s('sound-on-mars', <MarsRover rover={parts.rover} />)}
      {s('gravity', <AppleTree apple={parts.apple} />)}
      {s('simple-machines', <Seesaw plank={parts.plank} />)}
      {s('float-sink', <Tank boat={parts.boat} />)}
      {s('water-pressure', <Bottle drops={parts.drops} />)}
      {s('air-pressure', <Balloon balloon={parts.balloon} />)}
      {s('heat', <Stove steam={parts.steam} ice={parts.ice} />)}
      <Bubbles spots={spots} live={live} pins={pins} lift={LIFT} />
    </>
  )
}

/** Keeps the whole bench in view; a tall phone shows the middle, and two fingers slide. */
function Fit() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as typeof camera & { fov: number }
    const tan = Math.tan((cam.fov * Math.PI) / 360) * (size.width / size.height)
    const d = (size.width < size.height ? 13 : 33.5) / tan
    camera.position.copy(new Vector3(0, 6.5, 0).add(new Vector3(0, 0.22, 1).normalize().multiplyScalar(d)))
  }, [camera, size.width, size.height])
  return null
}

/** ids: the shelf's topics that exist. */
export default function Physics3D({ ids }: { ids: string[] }) {
  const still = useReducedMotion() ?? false
  const pins = useRef<Record<string, HTMLAnchorElement | null>>({})
  const { held, props } = useHold()
  const live = new Set(ids.filter((id) => id in names))
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <div className="street3d world-physics" role="group" aria-label="3D 實驗室：點實驗打開主題 A 3D science room: tap an experiment to open its topic" {...props}>
      <Canvas camera={{ position: [0, 10, 60], fov: 42 }} dpr={[1, 2]}>
        <Fit />
        <Glints world="physics" still={still}>
          <World live={live} pins={pins} still={still} held={held} />
        </Glints>
        <OrbitControls target={[0, 6.5, 0]} enableDamping minDistance={10} maxDistance={100} screenSpacePanning
          onChange={(e) => {
            // Sliding stays along the bench.
            const t = (e?.target as unknown as { target: Vector3 } | undefined)?.target
            if (t) t.set(Math.max(-28, Math.min(28, t.x)), Math.max(1, Math.min(9, t.y)), Math.max(-3, Math.min(3, t.z)))
          }}
          minPolarAngle={0.9} maxPolarAngle={1.62} minAzimuthAngle={-0.8} maxAzimuthAngle={0.8} />
      </Canvas>
      <BubbleLinks live={live} pins={pins} names={names} />
      <WorldHint text="一指轉，兩指滑或縮放，點實驗或泡泡；手放上去，會動的東西會停 One finger turns, two slide or zoom. Touch it and moving things stop" />
    </div>
  )
}

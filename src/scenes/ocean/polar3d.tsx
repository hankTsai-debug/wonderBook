import type { RefObject } from 'react'
import type { Group } from 'three'
import { Egg, Point, Rod, Shine } from '../world3d.tsx'

// The Antarctic animals of the 海洋 world's cold corner (moved here from the 動物 park on 2026-12-29):
// an emperor penguin and its chick, a Weddell seal, and a krill drawn much bigger than life.

/** An emperor penguin: black back, white belly, yellow ear patches and an orange stripe on the beak. */
export function Penguin({ flippers, k = 1, egg = false }: { flippers?: RefObject<(Group | null)[]>; k?: number; egg?: boolean }) {
  return (
    <group scale={k}>
      <Egg s={[0.8, 1.45, 0.75]} p={[0, 1.55, 0]} c="#1E2433" />
      <Egg s={[0.7, 1.3, 0.55]} p={[0, 1.5, 0.28]} c="#FBFBF6" />
      <Egg s={[0.45, 0.35, 0.3]} p={[0, 2.55, 0.42]} c="#FFE7A3" />
      <mesh position={[0, 3.1, 0]}><sphereGeometry args={[0.5, 32, 24]} /><meshStandardMaterial color="#1E2433" /></mesh>
      {[1, -1].map((side) => (
        <group key={side}>
          <Egg s={[0.12, 0.22, 0.1]} p={[side * 0.42, 2.85, 0.15]} r={[0, 0, side * 0.3]} c="#FFB21A" />
          <mesh position={[side * 0.2, 3.2, 0.38]}><sphereGeometry args={[0.06, 16, 12]} /><meshStandardMaterial color="#111111" roughness={0.2} /></mesh>
          <Shine p={[side * 0.2 + 0.02, 3.23, 0.43]} r={0.016} />
          <group ref={(g) => { if (flippers) flippers.current[side > 0 ? 0 : 1] = g }} position={[side * 0.72, 2.2, 0]}>
            <Egg s={[0.12, 0.75, 0.3]} p={[side * 0.05, -0.6, 0]} r={[0, 0, side * 0.15]} c="#1E2433" />
          </group>
          {/* feet with three clawed toes */}
          <Egg s={[0.2, 0.07, 0.22]} p={[side * 0.25, 0.07, 0.25]} c="#2A2A2A" />
          {[-0.3, 0, 0.3].map((a) => <Egg key={a} s={[0.05, 0.045, 0.14]} p={[side * 0.25 + Math.sin(a) * 0.16, 0.05, 0.42]} r={[0, a, 0]} c="#2A2A2A" />)}
        </group>
      ))}
      <Point p={[0, 3.02, 0.66]} h={0.5} r={0.08} c="#1E2433" rx={Math.PI / 2 + 0.2} />
      <Egg s={[0.04, 0.03, 0.2]} p={[0, 2.97, 0.6]} r={[0.2, 0, 0]} c="#FF8A3D" />
      {egg && <>
        {/* the egg sits on his feet, under a warm fold of skin */}
        <Egg s={[0.28, 0.36, 0.28]} p={[0, 0.42, 0.45]} c="#F4EFE4" />
        <Egg s={[0.5, 0.25, 0.4]} p={[0, 0.72, 0.42]} c="#E9E6DC" />
      </>}
    </group>
  )
}

/** A fluffy grey chick with a white face and a black cap. */
export function Chick() {
  return (
    <group>
      <Egg s={[0.55, 0.75, 0.5]} p={[0, 0.75, 0]} c="#A9AFB8" />
      <mesh position={[0, 1.65, 0]}><sphereGeometry args={[0.38, 24, 18]} /><meshStandardMaterial color="#1E2433" /></mesh>
      <Egg s={[0.28, 0.22, 0.2]} p={[0, 1.6, 0.24]} c="#FFFFFF" />
      {[1, -1].map((side) => <mesh key={side} position={[side * 0.12, 1.66, 0.4]}><sphereGeometry args={[0.045, 14, 10]} /><meshStandardMaterial color="#111111" roughness={0.2} /></mesh>)}
      {[1, -1].map((side) => <Shine key={`s${side}`} p={[side * 0.12 + 0.015, 1.68, 0.44]} r={0.012} />)}
      {[1, -1].map((side) => <Egg key={`f${side}`} s={[0.14, 0.05, 0.2]} p={[side * 0.16, 0.05, 0.2]} c="#2A2A2A" />)}
      <Point p={[0, 1.55, 0.48]} h={0.18} r={0.04} c="#1E2433" rx={Math.PI / 2} />
    </group>
  )
}

/** A Weddell seal lying on the ice: grey with pale spots, a small round head and a short muzzle. */
export function Seal() {
  return (
    <group>
      <Egg s={[1.15, 0.4, 0.48]} p={[0, 0.38, 0]} c="#5E6773" />
      <Egg s={[1, 0.26, 0.4]} p={[0, 0.24, 0]} c="#B9C2CC" />
      {[[-0.6, 0.15], [-0.2, -0.2], [0.25, 0.18], [0.55, -0.1], [-0.85, -0.1], [0, 0.05], [-0.4, 0.3], [0.4, -0.3], [-1, 0.2], [0.8, 0.2], [-0.15, 0.36], [0.15, -0.38]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.7, z]} scale={[1, 0.3, 0.8]}><sphereGeometry args={[0.09, 10, 8]} /><meshStandardMaterial color="#C7CDD4" /></mesh>
      ))}
      <mesh position={[1.2, 0.52, 0]} castShadow><sphereGeometry args={[0.34, 24, 18]} /><meshStandardMaterial color="#5E6773" /></mesh>
      <Egg s={[0.16, 0.12, 0.17]} p={[1.48, 0.46, 0]} c="#8A929C" />
      <mesh position={[1.63, 0.48, 0]}><sphereGeometry args={[0.035, 8, 6]} /><meshStandardMaterial color="#111111" /></mesh>
      {[1, -1].map((side) => (
        <group key={side}>
          <mesh position={[1.4, 0.64, side * 0.17]}><sphereGeometry args={[0.065, 16, 12]} /><meshStandardMaterial color="#111111" roughness={0.15} /></mesh>
          <Shine p={[1.45, 0.67, side * 0.2]} r={0.016} />
          <mesh position={[1.62, 0.5, side * 0.04]}><sphereGeometry args={[0.018, 8, 6]} /><meshStandardMaterial color="#2A2E33" /></mesh>
          {/* small claws on the front flippers */}
          {[-0.04, 0.04].map((d) => <Point key={`c${d}`} p={[0.68 + d, 0.12, side * 0.55]} h={0.06} r={0.012} c="#2A2E33" rz={-Math.PI / 2} />)}
          <Egg s={[0.3, 0.05, 0.12]} p={[0.5, 0.15, side * 0.45]} r={[0, side * 0.5, 0]} c="#4B535E" />
          <Egg s={[0.32, 0.06, 0.13]} p={[-1.3, 0.25, side * 0.15]} r={[0, side * 0.35, 0]} c="#4B535E" />
          {[-0.04, 0.04].map((d) => <Rod key={d} p={[1.58, 0.44 + d, side * 0.14]} h={0.22} r={0.006} c="#E6E9ED" rz={Math.PI / 2} ry={side * 0.5} />)}
        </group>
      ))}
    </group>
  )
}

/** An Antarctic krill, drawn much bigger than life: see-through pink, with a green belly and black eyes. */
export function Krill() {
  return (
    <group>
      <mesh scale={[0.2, 0.06, 0.06]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#F39A8A" transparent opacity={0.85} /></mesh>
      <mesh position={[-0.02, -0.005, 0]} scale={[0.09, 0.03, 0.035]}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#5DBB4A" /></mesh>
      <mesh position={[0.18, 0.02, 0]}><sphereGeometry args={[0.03, 8, 6]} /><meshStandardMaterial color="#111111" /></mesh>
    </group>
  )
}

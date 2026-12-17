import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import type { Group, Mesh } from 'three'
import type { SceneProps } from '../types.ts'

// The same Sun, Mercury and Earth in 3D. A child can drag to turn the view. Loaded only when
// asked for, so the flat pages stay small.

const PLANETS = [
  { id: 'mercury', name: '水星 Mercury', r: 3, size: 0.3, color: '#C9B8A8', speed: 1.2 },
  { id: 'earth', name: '地球 Earth', r: 5.5, size: 0.55, color: '#3FA0FF', speed: 0.5 },
]

function Planet({ p, on, still }: { p: (typeof PLANETS)[number]; on: boolean; still: boolean }) {
  const orbit = useRef<Group>(null)
  const ball = useRef<Mesh>(null)
  useFrame((_, dt) => {
    if (orbit.current && !still) orbit.current.rotation.y += dt * p.speed
    if (ball.current) {
      const target = on ? 1.8 : 1
      const s = ball.current.scale.x + (target - ball.current.scale.x) * Math.min(1, dt * 6)
      ball.current.scale.setScalar(s)
    }
  })
  return (
    <>
      <mesh rotation-x={-Math.PI / 2}>
        <ringGeometry args={[p.r - 0.02, p.r + 0.02, 96]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={on ? 0.7 : 0.2} />
      </mesh>
      <group ref={orbit}>
        <mesh ref={ball} position={[p.r, 0, 0]}>
          <sphereGeometry args={[p.size, 32, 32]} />
          <meshStandardMaterial color={p.color} />
        </mesh>
      </group>
    </>
  )
}

function Sun({ on, still }: { on: boolean; still: boolean }) {
  const ref = useRef<Mesh>(null)
  useFrame((state) => {
    if (!ref.current) return
    const pulse = on && !still ? 1.15 + Math.sin(state.clock.elapsedTime * 3) * 0.05 : on ? 1.15 : 1
    ref.current.scale.setScalar(pulse)
  })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.4, 48, 48]} />
      <meshBasicMaterial color="#FFB020" />
    </mesh>
  )
}

export default function SolarSystem3D({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const named = focus === 'sun' ? '太陽 Sun' : PLANETS.find((p) => p.id === focus)?.name
  return (
    <div className="scene scene3d" role="img" aria-label="3D 太陽、水星和地球 The Sun, Mercury and Earth in 3D">
      <Canvas camera={{ position: [0, 6, 10], fov: 50 }} dpr={[1, 2]}>
        <color attach="background" args={['#14204A']} />
        <ambientLight intensity={0.25} />
        <pointLight position={[0, 0, 0]} intensity={60} decay={1.6} />
        <Sun on={focus === 'sun'} still={still} />
        {PLANETS.map((p) => <Planet key={p.id} p={p} on={focus === p.id} still={still} />)}
        <OrbitControls enablePan={false} minDistance={6} maxDistance={18} />
      </Canvas>
      {named && <p className="scene-name">{named}</p>}
      <p className="scene-hint">用手指轉一轉 Drag to turn</p>
    </div>
  )
}

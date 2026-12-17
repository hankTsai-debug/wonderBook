import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from './Label.tsx'

// Three water tanks. `float` drops in a wooden block that floats and a stone that sinks, `shape`
// shows a clay ball on the bottom and a clay boat on top, and `salt` lifts the same little boat
// higher in salt water than in fresh water. With reduced motion everything rests where it ends up.

const CARDS: Record<string, number> = { float: 20, shape: 225, salt: 430 }
const SURFACE = 150
const LABELS: Record<string, string> = {
  float: '浮和沉 Float and sink',
  shape: '黏土船 A clay boat',
  salt: '鹽水 Salt water',
}

function Boat({ x, y, fill }: { x: number; y: number; fill: string }) {
  return <path d={`M${x} ${y}h60l-10 20h-40z`} fill={fill} />
}

export default function FloatSink({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const drop = (on: boolean, to: number, from = -120) => ({
    initial: { y: still || !on ? to : from },
    animate: { y: to },
    transition: still || !on ? { duration: 0 } : { duration: 1.4, ease: 'easeOut' as const },
  })
  const bob = (on: boolean) => ({
    animate: on && !still ? { y: [0, -4, 0] } : { y: 0 },
    transition: on && !still ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' as const } : { duration: 0 },
  })
  const salt = focus === 'salt'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="三個水箱：浮起來的木塊、沉下去的石頭、黏土球和黏土船、淡水和鹽水裡的小船 Three water tanks: a floating block and a sinking stone, a clay ball and a clay boat, and a boat in fresh and salt water">
      <rect width="640" height="420" fill="#FCEFD6" />
      {Object.entries(CARDS).map(([key, x]) => (
        <motion.rect key={key} x={x} y={30} width={190} height={330} rx={22} fill="#FFFFFF"
          stroke="#E8A33A" animate={{ strokeWidth: focus === key ? 6 : 0 }} transition={{ duration: still ? 0 : 0.5 }} />
      ))}
      {/* The water in each tank. */}
      <rect x={35} y={SURFACE} width={160} height={190} rx={10} fill="#7CC4F0" />
      <rect x={240} y={SURFACE} width={160} height={190} rx={10} fill="#7CC4F0" />
      <rect x={442} y={SURFACE} width={78} height={190} rx={10} fill="#7CC4F0" />
      <rect x={530} y={SURFACE} width={78} height={190} rx={10} fill="#9AD8E8" />
      {[[548, 220], [590, 250], [560, 300], [596, 320], [542, 270], [575, 190]].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={6} height={6} fill="#FFFFFF" opacity={0.9} transform={`rotate(45 ${x + 3} ${y + 3})`} />
      ))}

      {/* Tank 1: a wooden block floats, a stone sinks. */}
      <motion.g key={`block-${focus === 'float'}`} {...drop(focus === 'float', 0)}>
        <motion.g {...bob(focus === 'float')}>
          <rect x={52} y={SURFACE - 18} width={56} height={36} rx={5} fill="#C98A4B" />
          <path d="M58 142h44M58 154h36" stroke="#A86F37" strokeWidth="3" strokeLinecap="round" />
        </motion.g>
      </motion.g>
      <motion.g key={`stone-${focus === 'float'}`} {...drop(focus === 'float', 0, -200)}>
        <ellipse cx={152} cy={322} rx={26} ry={16} fill="#7D7A76" />
        <ellipse cx={146} cy={316} rx={8} ry={4} fill="#9C9993" />
      </motion.g>

      {/* Tank 2: the same clay sinks as a ball and floats as a boat. */}
      <motion.g key={`ball-${focus === 'shape'}`} {...drop(focus === 'shape', 0, -200)}>
        <circle cx={282} cy={320} r={18} fill="#D9663A" />
      </motion.g>
      <motion.g key={`boat-${focus === 'shape'}`} {...drop(focus === 'shape', 0)}>
        <motion.g {...bob(focus === 'shape')}>
          <Boat x={322} y={SURFACE - 10} fill="#D9663A" />
        </motion.g>
      </motion.g>

      {/* Tank 3: the same boat rides higher in salt water (right) than in fresh water (left). */}
      <Boat x={451} y={SURFACE - 4} fill="#E8A33A" />
      <motion.g animate={{ y: salt ? -10 : -6 }} transition={salt && !still ? { type: 'spring', stiffness: 120, damping: 10 } : { duration: 0 }}>
        <Boat x={539} y={SURFACE - 2} fill="#E8A33A" />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}

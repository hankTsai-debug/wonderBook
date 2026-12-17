import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from './Label.tsx'

// A child stands on the grass in the sunshine. `straight` sends straight rays from the Sun to the
// child, `block` darkens the shadow behind the child, and `length` moves the Sun from low (morning)
// to high (noon) while the shadow shrinks. With reduced motion the Sun stays at noon.

const FEET = { x: 330, y: 300 }
// Where the Sun is and how long the shadow is: in the morning, at mid-morning, and at noon.
const MORNING = { sx: 70, sy: 240, rx: 150 }
const MID = { sx: 140, sy: 120, rx: 70 }
const NOON = { sx: 320, sy: 62, rx: 22 }
const RAYS = [[300, 196], [318, 236], [306, 280]]
const LABELS: Record<string, string> = {
  straight: '光走直線 Light goes straight',
  block: '影子 Shadow',
  length: '早上影子長，中午影子短 Long in the morning, short at noon',
}

export default function LightShadow({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const length = focus === 'length'
  const day = length ? (still ? NOON : undefined) : MID
  const move = length && !still
    ? { duration: 4, repeat: Infinity, repeatType: 'reverse' as const, repeatDelay: 1.2, ease: 'easeInOut' as const }
    : { duration: still ? 0 : 0.8 }
  const sun = day ? { cx: day.sx, cy: day.sy } : { cx: [MORNING.sx, NOON.sx], cy: [MORNING.sy, NOON.sy] }
  const shadow = day
    ? { cx: FEET.x + day.rx - 10, rx: day.rx }
    : { cx: [FEET.x + MORNING.rx - 10, FEET.x + NOON.rx - 10], rx: [MORNING.rx, NOON.rx] }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太陽、草地上的小孩和他的影子 The Sun, a child on the grass and the child's shadow">
      <rect width="640" height="420" fill="#BFE6FF" />
      <rect y="290" width="640" height="84" fill="#8CCB6A" />
      <motion.ellipse cy={FEET.y + 4} ry={11} fill="#2E4A22" initial={false} animate={{ ...shadow, opacity: focus === 'block' ? 0.75 : 0.4 }}
        transition={move} />
      {focus === 'block' && (
        <motion.ellipse cx={FEET.x + MID.rx - 10} cy={FEET.y + 4} rx={MID.rx + 12} ry={20} fill="none" stroke="#FFD76A" strokeWidth="5"
          initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }} />
      )}
      <motion.circle r={34} fill="#FFC93C" initial={false} animate={{ ...sun, scale: focus === 'straight' ? 1.15 : 1 }} transition={move} />
      {focus === 'straight' && RAYS.map(([x, y]) => (
        <motion.line key={`${x}-${y}`} x1={MID.sx + 24} y1={MID.sy + 14} x2={x} y2={y}
          stroke="#FFB020" strokeWidth="5" strokeLinecap="round" strokeDasharray="14 12"
          initial={{ opacity: 0 }}
          animate={still ? { opacity: 1 } : { opacity: 1, strokeDashoffset: [0, -52] }}
          transition={still ? { duration: 0 } : { duration: 1, repeat: Infinity, ease: 'linear' }} />
      ))}
      {/* The child. */}
      <g>
        <rect x={FEET.x - 11} y={262} width={9} height={38} rx={4} fill="#33291F" />
        <rect x={FEET.x + 2} y={262} width={9} height={38} rx={4} fill="#33291F" />
        <rect x={FEET.x - 16} y={214} width={32} height={54} rx={12} fill="#E8503A" />
        <rect x={FEET.x - 26} y={220} width={10} height={36} rx={5} fill="#F2C9A0" />
        <rect x={FEET.x + 16} y={220} width={10} height={36} rx={5} fill="#F2C9A0" />
        <circle cx={FEET.x} cy={194} r={20} fill="#F2C9A0" />
        <path d={`M${FEET.x - 20} 190a20 20 0 0 1 40 0z`} fill="#4A2F1A" />
      </g>
      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// An octopus resting on the sea floor. `arms` makes its eight arms wave and shows their suckers,
// `hearts` shows three beating hearts inside its body, and `color` changes its colour to match a rock.

const ARMS = Array.from({ length: 8 }, (_, i) => {
  const k = i - 3.5
  const sx = 320 + k * 12
  const ex = 320 + k * 46
  const side = k < 0 ? -1 : 1
  return {
    d: `M${sx} 222 Q${320 + k * 30} 320 ${ex} 344 q${side * 22} 8 ${side * 16} -16`,
    suckers: [0.35, 0.55, 0.75].map((t) => [sx + (ex - sx) * t, 222 + (344 - 222) * t + 6] as const),
  }
})
const HEARTS = [[296, 196], [344, 196], [320, 214]]
const BODY = '#D9534F'
const ROCK = '#8C7A63'

export default function Octopus({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const waving = focus === 'arms' && !still
  const hiding = focus === 'color'
  const fill = hiding ? (still ? ROCK : [BODY, '#F2B6A0', ROCK]) : BODY
  const paint = { duration: still ? 0 : 2.4 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="章魚在海底 An octopus on the sea floor">
      <rect width="640" height="420" fill="#16708F" />
      <rect width="640" height="140" fill="#2A8DB0" />
      <path d="M0 370c80-18 160 10 240-2s160-16 240 0s120 8 160-4v56H0z" fill="#E3CF9C" />
      <path d="M40 372c10-60 60-90 110-84s70 40 76 84z" fill={ROCK} />
      <path d="M470 370c6-40 40-62 80-58s56 30 60 58z" fill="#7A6A55" />
      {ARMS.map((a, i) => (
        <motion.g key={i}
          animate={waving ? { rotate: [0, i % 2 ? 5 : -5, 0] } : { rotate: 0 }}
          transition={waving ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 } : { duration: 0.4 }}>
          <motion.path d={a.d} stroke={BODY} strokeWidth="20" strokeLinecap="round" fill="none"
            animate={{ stroke: fill }} transition={paint} />
          {focus === 'arms' && a.suckers.map(([x, y], j) => (
            <motion.circle key={j} cx={x} cy={y} r="5" fill="#FBE3D6"
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: still ? 0 : 0.3, delay: still ? 0 : j * 0.1 }} />
          ))}
        </motion.g>
      ))}
      <motion.ellipse cx="320" cy="170" rx="74" ry="82" fill={BODY} animate={{ fill }} transition={paint} />
      <ellipse cx="300" cy="134" rx="22" ry="14" fill="#FFFFFF" opacity="0.2" />
      <circle cx="292" cy="208" r="10" fill="#FFFFFF" />
      <circle cx="348" cy="208" r="10" fill="#FFFFFF" />
      <circle cx="294" cy="210" r="5" fill="#1B1B2F" />
      <circle cx="350" cy="210" r="5" fill="#1B1B2F" />
      {focus === 'hearts' && HEARTS.map(([x, y], i) => (
        <motion.path key={i} d={`M${x} ${y + 8}c-12-8-14-18-6-22c4-2 6 0 6 4c0-4 2-6 6-4c8 4 6 14-6 22z`}
          fill="#FF2D55" stroke="#FFFFFF" strokeWidth="2"
          initial={{ scale: 0 }}
          animate={still ? { scale: 1.4 } : { scale: [1.2, 1.6, 1.2] }}
          transition={still ? { duration: 0 } : { duration: 0.9, repeat: Infinity, delay: i * 0.2 }} />
      ))}
      {focus === 'arms' && <text x="320" y="44" textAnchor="middle" className="label">八隻手臂 Eight arms</text>}
      {focus === 'hearts' && <text x="320" y="44" textAnchor="middle" className="label">三顆心臟 Three hearts</text>}
      {focus === 'color' && <text x="320" y="44" textAnchor="middle" className="label">變換顏色 Changing colour</text>}
    </svg>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A monarch butterfly's life cycle in a ring: egg, caterpillar, chrysalis, butterfly. `focus`
// makes the stage a fact is about grow and glow, and shows its name. `chrysalis` also lights the
// butterfly that comes out of it.

const STAGES = [
  { id: 'egg', name: '卵 Egg', x: 320, y: 118 },
  { id: 'caterpillar', name: '毛毛蟲 Caterpillar', x: 470, y: 238 },
  { id: 'chrysalis', name: '蛹 Chrysalis', x: 320, y: 330 },
  { id: 'butterfly', name: '蝴蝶 Butterfly', x: 170, y: 238 },
] as const
const STRIPES = ['#F5D63D', '#1E1E1E', '#FFFFFF']

function Leaf() {
  return (
    <g>
      <path d="M-58 12c20-40 90-44 116-12c-30 34-96 36-116 12z" fill="#7BC86C" />
      <path d="M-56 12c40-6 80-8 112-12" stroke="#4E9A45" strokeWidth="3" fill="none" />
    </g>
  )
}

export default function Butterfly({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const lit = (id: string) => focus === id || (focus === 'chrysalis' && id === 'butterfly')
  const named = STAGES.find((s) => s.id === focus)
  const wiggle = (on: boolean, duration: number) =>
    still || !on ? { duration: 0.4 } : { duration, repeat: Infinity, ease: 'easeInOut' as const }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="帝王斑蝶的一生 The life cycle of a monarch butterfly">
      <rect width="640" height="420" fill="#2F7A4E" />
      <path d="M0 360c80-20 160 10 240-4s160-24 240-4s120 10 160 0v68H0z" fill="#245F3C" />
      <circle cx="320" cy="228" r="128" fill="none" stroke="#DFF3D8" strokeOpacity="0.45" strokeWidth="4" strokeDasharray="6 12" />
      {[[410, 150, 40], [410, 318, 130], [230, 318, 220], [230, 150, 310]].map(([x, y, r]) => (
        <path key={r} d="M-9 -8L9 0L-9 8z" fill="#DFF3D8" opacity="0.7" transform={`translate(${x} ${y}) rotate(${r})`} />
      ))}
      {STAGES.map((s) => {
        const on = lit(s.id)
        return (
          <g key={s.id} transform={`translate(${s.x} ${s.y})`}>
            <motion.circle r="62" fill="#FFFFFF" initial={false}
              animate={{ opacity: on ? 0.22 : 0, scale: on ? 1 : 0.6 }} transition={{ duration: 0.5 }} />
            <motion.g initial={false} animate={{ scale: on ? 1.3 : 0.9, opacity: on ? 1 : 0.6 }}
              transition={{ type: 'spring', stiffness: 160, damping: 14 }}>
              {s.id === 'egg' && (
                <g>
                  <Leaf />
                  <ellipse cx="0" cy="-2" rx="9" ry="11" fill="#F6F0D8" stroke="#C9BE97" strokeWidth="1.5" />
                  <path d="M-4 -10v16M0 -12v20M4 -10v16" stroke="#C9BE97" strokeWidth="1" />
                </g>
              )}
              {s.id === 'caterpillar' && (
                <g>
                  <Leaf />
                  <motion.g initial={false} animate={still || !on ? { y: 0 } : { y: [0, -4, 0] }}
                    transition={wiggle(on, 0.9)}>
                    {[-30, -18, -6, 6, 18, 30].map((cx, i) => (
                      <circle key={cx} cx={cx} cy={-8} r="9" fill={STRIPES[i % 3]} stroke="#1E1E1E" strokeWidth="1.5" />
                    ))}
                    <circle cx="40" cy="-10" r="9" fill="#1E1E1E" />
                    <path d="M42 -18l6 -12M36 -18l-2 -12" stroke="#1E1E1E" strokeWidth="3" strokeLinecap="round" />
                  </motion.g>
                </g>
              )}
              {s.id === 'chrysalis' && (
                <g>
                  <path d="M-50 -42h100" stroke="#7A5230" strokeWidth="8" strokeLinecap="round" />
                  <path d="M0 -42v10" stroke="#F0E6C8" strokeWidth="3" />
                  <path d="M0 -32c18 4 22 22 18 40c-4 16-12 26-18 28c-6-2-14-12-18-28c-4-18 0-36 18-40z" fill="#5CC27A" />
                  {[[-8, -14], [6, -16], [0, 18], [-6, 4]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.5" fill="#F2C94C" />)}
                </g>
              )}
              {s.id === 'butterfly' && (
                <motion.g initial={false} animate={still || !on ? { scaleX: 1 } : { scaleX: [1, 0.55, 1] }}
                  transition={wiggle(on, 0.7)}>
                  <path d="M-4 -6c-20-30-56-34-52-6c2 16 22 22 50 14z" fill="#F08A24" stroke="#1E1E1E" strokeWidth="3" />
                  <path d="M-4 4c-30 4-44 20-30 34c12 10 26-6 30-30z" fill="#E0741A" stroke="#1E1E1E" strokeWidth="3" />
                  <path d="M4 -6c20-30 56-34 52-6c-2 16-22 22-50 14z" fill="#F08A24" stroke="#1E1E1E" strokeWidth="3" />
                  <path d="M4 4c30 4 44 20 30 34c-12 10-26-6-30-30z" fill="#E0741A" stroke="#1E1E1E" strokeWidth="3" />
                  {[[-44, -14], [44, -14], [-26, 30], [26, 30]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.5" fill="#FFFFFF" />)}
                  <ellipse cx="0" cy="2" rx="5" ry="22" fill="#1E1E1E" />
                </motion.g>
              )}
            </motion.g>
          </g>
        )
      })}
      {named && <text x="320" y="40" textAnchor="middle" className="label">{named.name}</text>}
      {focus === 'chrysalis' && <text x="170" y="320" textAnchor="middle" className="label">蝴蝶 Butterfly</text>}
    </svg>
  )
}

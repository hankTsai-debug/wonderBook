import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A frog's life cycle across a pond: eggs in the water, a tadpole, then a frog on a lily pad.
// `focus` makes that stage grow and glow and shows its name; the others fade back.

const STAGES = [
  { id: 'eggs', name: '卵 Eggs', x: 120, y: 300 },
  { id: 'tadpole', name: '蝌蚪 Tadpole', x: 320, y: 300 },
  { id: 'frog', name: '青蛙 Frog', x: 520, y: 262 },
] as const
const EGGS = [[-24, -10], [-8, -16], [8, -14], [24, -8], [-30, 6], [-14, 2], [2, 0], [18, 4], [-20, 18], [-4, 16], [12, 18], [28, 14]]

export default function Frog({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const named = STAGES.find((s) => s.id === focus)
  const loop = (on: boolean, duration: number) =>
    still || !on ? { duration: 0.4 } : { duration, repeat: Infinity, ease: 'easeInOut' as const }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="青蛙的一生 The life cycle of a frog">
      <rect width="640" height="420" fill="#2E5E58" />
      <rect y="210" width="640" height="210" fill="#2F7FA6" />
      <path d="M0 210c40 8 80-6 120 0s80 8 120 0s80-8 120 0s80 8 120 0s80-6 160 0" stroke="#8FD0F5" strokeWidth="4" fill="none" opacity="0.6" />
      <path d="M440 300c40-10 120-12 200-4v124H440z" fill="#3E6B2E" opacity="0.5" />
      <ellipse cx="520" cy="300" rx="80" ry="20" fill="#4E9A45" />
      <path d="M520 300l60-14" stroke="#2F7FA6" strokeWidth="6" />
      {[[205, 300], [420, 292]].map(([x, y]) => (
        <path key={x} d="M-22 0h34M4 -10l10 10l-10 10" stroke="#DFF3F8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
          fill="none" opacity="0.8" transform={`translate(${x} ${y})`} />
      ))}
      {STAGES.map((s) => {
        const on = focus === s.id
        return (
          <g key={s.id} transform={`translate(${s.x} ${s.y})`}>
            <motion.circle r="64" fill="#FFFFFF" initial={false}
              animate={{ opacity: on ? 0.2 : 0, scale: on ? 1 : 0.6 }} transition={{ duration: 0.5 }} />
            <motion.g initial={false} animate={{ scale: on ? 1.35 : 0.9, opacity: on ? 1 : 0.55 }}
              transition={{ type: 'spring', stiffness: 160, damping: 14 }}>
              {s.id === 'eggs' && EGGS.map(([x, y]) => (
                <g key={`${x}${y}`}>
                  <circle cx={x} cy={y} r="9" fill="#DDEFF5" opacity="0.85" />
                  <circle cx={x} cy={y} r="3.5" fill="#1E2A22" />
                </g>
              ))}
              {s.id === 'tadpole' && (
                <g>
                  <motion.path d="M-12 0c-20-14-40-10-52 0c12 10 32 14 52 0z" fill="#5A4A30" initial={false}
                    style={{ originX: 1, originY: 0.5 }}
                    animate={still || !on ? { scaleY: 1 } : { scaleY: [1, -0.6, 1] }} transition={loop(on, 0.6)} />
                  <ellipse cx="6" cy="0" rx="22" ry="16" fill="#4A3A22" />
                  <circle cx="16" cy="-6" r="3" fill="#FFFFFF" />
                  <motion.path d="M-2 14l-4 8M4 15l-1 9M10 14l2 8" stroke="#E7A6A0" strokeWidth="3" strokeLinecap="round"
                    initial={false} animate={{ opacity: on ? 1 : 0 }} />
                </g>
              )}
              {s.id === 'frog' && (
                <motion.g initial={false} animate={still || !on ? { y: 0 } : { y: [0, -14, 0] }} transition={loop(on, 1.2)}>
                  <ellipse cx="-30" cy="24" rx="20" ry="9" fill="#3F8F3A" />
                  <ellipse cx="30" cy="24" rx="20" ry="9" fill="#3F8F3A" />
                  <ellipse cx="0" cy="4" rx="40" ry="26" fill="#5FBF4E" />
                  <ellipse cx="0" cy="12" rx="26" ry="14" fill="#CDEB9A" />
                  <circle cx="-18" cy="-20" r="11" fill="#5FBF4E" />
                  <circle cx="18" cy="-20" r="11" fill="#5FBF4E" />
                  <circle cx="-18" cy="-21" r="5" fill="#1E2A22" />
                  <circle cx="18" cy="-21" r="5" fill="#1E2A22" />
                  <path d="M-14 -4c8 6 20 6 28 0" stroke="#2F6B2A" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d="M-12 26l-6 8M12 26l6 8" stroke="#3F8F3A" strokeWidth="6" strokeLinecap="round" />
                </motion.g>
              )}
            </motion.g>
          </g>
        )
      })}
      {named && <text x="320" y="44" textAnchor="middle" className="label">{named.name}</text>}
    </svg>
  )
}

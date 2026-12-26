import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Dolphins at the sea's surface. `blowhole` lifts one dolphin to breathe with a puff from its blowhole,
// `sound` sends clicks out to a fish and echoes back, and `pod` shows three dolphins swimming together.

function Body({ shade = '#6F8FAF' }: { shade?: string }) {
  return (
    <g>
      <path d="M-120 10q40-50 140-46q70 4 100 30q20 4 34 14q-14 8-36 6q-40 24-120 22q-80-2-118-26z" fill={shade} />
      <path d="M-100 20q80 26 190 10q-30 20-100 20q-60-2-90-30z" fill="#DCE6EF" />
      <path d="M-20-34q10-30 30-36q-6 20 0 34z" fill={shade} />
      <path d="M-118 12l-34-28q-4 18 10 30q-14 12-10 30z" fill={shade} />
      <path d="M10 30q-6 26-30 34q8-22 4-34z" fill="#5A7896" />
      <circle cx="96" cy="-2" r="5" fill="#111" />
      <path d="M118 16q10 2 16 0" stroke="#3E5670" strokeWidth="3" fill="none" />
    </g>
  )
}

export default function Dolphin({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const loop = (d: number, delay = 0) => (still ? { duration: 0 } : { duration: d, repeat: Infinity, ease: 'easeInOut' as const, delay })
  const breathing = focus === 'blowhole'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="海豚在海面游 Dolphins swimming at the surface">
      <rect width="640" height="140" fill="#9ED6F5" />
      <rect y="140" width="640" height="280" fill="#2275B8" />
      <path d="M0 140q20-8 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#FFFFFF" strokeWidth="4" fill="none" />
      <motion.g initial={{ x: 300, y: 230 }} animate={{ x: 300, y: breathing ? 150 : 230 }} transition={{ duration: still ? 0 : 1 }}>
        <Body />
        {breathing && (
          <motion.g animate={still ? { opacity: 1 } : { opacity: [0, 1, 0], y: [0, -30, -50] }} transition={loop(2.2)}>
            <ellipse cx="55" cy="-60" rx="20" ry="12" fill="#FFFFFF" opacity="0.9" />
            <ellipse cx="66" cy="-80" rx="14" ry="9" fill="#FFFFFF" opacity="0.8" />
          </motion.g>
        )}
        {breathing && <circle cx="55" cy="-32" r="6" fill="#FFE066" />}
      </motion.g>
      {breathing && <text x="320" y="390" textAnchor="middle" className="label">噴氣孔：用肺呼吸 Blowhole: it breathes air</text>}
      {focus === 'sound' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.4 }}>
          {[0, 1, 2].map((i) => (
            <motion.path key={i} d="M440 220q14 10 0 20" stroke="#FFE066" strokeWidth="5" fill="none"
              animate={still ? { x: i * 30 } : { x: [0, 110], opacity: [1, 0] }} transition={loop(1.6, i * 0.5)} />
          ))}
          <path d="M572 232q16-14 34-6q8 6 0 12q-18 8-34-6zM572 232l-12-8v16z" fill="#C9D3DA" />
          <text x="430" y="320" textAnchor="middle" className="label">喀喀聲彈回來 Clicks bounce back</text>
        </motion.g>
      )}
      {focus === 'pod' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }}>
          <motion.g animate={still ? { x: 150, y: 320 } : { x: [140, 160, 140], y: [320, 312, 320] }} transition={loop(3, 0.3)}><g transform="scale(0.6)"><Body shade="#7C9AB8" /></g></motion.g>
          <motion.g animate={still ? { x: 500, y: 330 } : { x: [490, 510, 490], y: [330, 322, 330] }} transition={loop(3.4, 0.8)}><g transform="scale(0.7)"><Body shade="#6A88A6" /></g></motion.g>
          <text x="320" y="60" textAnchor="middle" className="label">成群生活 Living in a group</text>
        </motion.g>
      )}
    </svg>
  )
}

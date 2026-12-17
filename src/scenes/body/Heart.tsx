import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A child with a beating heart in the chest. `beat` sends blood dots round the body, `chambers`
// makes the heart big and shows its four parts, and `exercise` makes the child run and the heart
// beat faster.

// Paths the blood dots follow: out from the heart and back again.
const ROUTES = [
  { x: [335, 320, 320, 335], y: [230, 140, 80, 230] },
  { x: [335, 230, 190, 335], y: [230, 200, 300, 230] },
  { x: [335, 410, 450, 335], y: [230, 200, 300, 230] },
  { x: [335, 290, 290, 335], y: [230, 330, 400, 230] },
  { x: [335, 350, 350, 335], y: [230, 330, 400, 230] },
]

export default function Heart({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const fast = focus === 'exercise'
  const big = focus === 'chambers'
  const beat = still ? { duration: 0 } : { duration: fast ? 0.45 : 0.9, repeat: Infinity, ease: 'easeInOut' as const }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="身體裡跳動的心臟 A heart beating inside the body">
      <rect width="640" height="420" fill="#7A2440" />
      <motion.g animate={fast && !still ? { y: [0, -10, 0] } : { y: 0 }}
        transition={fast && !still ? { duration: 0.45, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}>
        <circle cx="320" cy="85" r="50" fill="#F6C9A8" />
        <circle cx="303" cy="80" r="5" fill="#4A2F00" />
        <circle cx="337" cy="80" r="5" fill="#4A2F00" />
        <path d="M304 102q16 12 32 0" stroke="#4A2F00" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M245 160q-40 60-60 150" stroke="#F6C9A8" strokeWidth="34" strokeLinecap="round" fill="none" />
        <path d="M395 160q40 60 60 150" stroke="#F6C9A8" strokeWidth="34" strokeLinecap="round" fill="none" />
        <rect x="290" y="330" width="34" height="100" rx="17" fill="#F6C9A8" />
        <rect x="336" y="330" width="34" height="100" rx="17" fill="#F6C9A8" />
        <rect x="235" y="135" width="170" height="215" rx="70" fill="#FFB07A" />
        {focus === 'beat' && ROUTES.map((r, i) => (
          <motion.circle key={i} r="7" fill="#E8223A" stroke="#FFFFFF" strokeWidth="2"
            initial={{ cx: r.x[1], cy: r.y[1] }}
            animate={still ? { cx: r.x[1], cy: r.y[1] } : { cx: r.x, cy: r.y }}
            transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, ease: 'linear', delay: i * 0.3 }} />
        ))}
        <g transform="translate(335 230)">
          <motion.g animate={{ scale: big ? 1.7 : 1 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
            <motion.g animate={still ? { scale: 1 } : { scale: [1, 1.15, 1] }} transition={beat}>
              <path d="M0 34C-62 -6 -44 -62 0 -32C44 -62 62 -6 0 34Z" fill="#E8223A" stroke="#FFFFFF" strokeWidth="3" />
              {big && (
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
                  stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round">
                  <path d="M0 -30V30" />
                  <path d="M-42 -8H42" />
                  <circle cx="-20" cy="-20" r="4" fill="#FFD1D8" stroke="none" />
                  <circle cx="20" cy="-20" r="4" fill="#FFD1D8" stroke="none" />
                  <circle cx="-14" cy="8" r="4" fill="#FFD1D8" stroke="none" />
                  <circle cx="14" cy="8" r="4" fill="#FFD1D8" stroke="none" />
                </motion.g>
              )}
            </motion.g>
          </motion.g>
        </g>
      </motion.g>
      {fast && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
          stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round">
          <path d="M150 170h-50" />
          <path d="M160 210h-70" />
          <path d="M150 250h-50" />
        </motion.g>
      )}
      {focus === 'beat' && <text x="515" y="60" textAnchor="middle" className="label">心跳 Heartbeat</text>}
      {big && <text x="515" y="60" textAnchor="middle" className="label">四個腔室 Four chambers</text>}
      {fast && <text x="140" y="300" textAnchor="middle" className="label">運動 Exercise</text>}
    </svg>
  )
}

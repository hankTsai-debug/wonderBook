import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A green sea turtle. `breath` sends it up to the surface for air, `food` takes it down to
// seagrass, and `nest` shows a sandy beach with eggs.

const GRASS = [40, 70, 100, 130, 160, 190]
const EGGS = [[548, 46], [566, 44], [584, 46], [556, 36], [576, 36]]
const PLACES: Record<string, { x: number; y: number }> = {
  breath: { x: 0, y: -120 },
  food: { x: -150, y: 80 },
}

export default function SeaTurtle({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const to = PLACES[focus] ?? { x: 0, y: 0 }
  const flap = still ? { rotate: 0 } : { rotate: [-12, 12, -12] }
  const flapTime = still ? { duration: 0 } : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' as const }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="綠蠵龜在海裡游 A green sea turtle swimming">
      <rect width="640" height="420" fill="#1F86A8" />
      <rect width="640" height="70" fill="#9EDCF2" />
      <path d="M0 70c40-8 80 8 120 0s80-8 120 0s80 8 120 0s80-8 120 0s80 8 160 0v10H0z" fill="#E6F7FD" />
      <path d="M0 400c80-14 160 8 240 0s160-10 240 0s120 6 160-2v22H0z" fill="#E0CC98" />
      {GRASS.map((x, i) => (
        <motion.path key={x} d={`M${x} 404q-10-50 6-110`} stroke={focus === 'food' ? '#6BD66B' : '#3E9B4F'}
          strokeWidth="9" strokeLinecap="round" fill="none" style={{ originY: 1 }}
          animate={still ? { rotate: 0 } : { rotate: [-5, 5, -5] }}
          transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, delay: i * 0.2 }} />
      ))}
      {focus === 'nest' && (
        <motion.g initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: still ? 0 : 0.6 }}>
          <path d="M430 72c50-34 130-52 210-56v56z" fill="#F2DFA8" />
          <ellipse cx="566" cy="50" rx="36" ry="10" fill="#CBB57A" />
          {EGGS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="8" fill="#FFFDF4" />)}
          <text x="520" y="112" textAnchor="middle" className="label">沙灘上的蛋 Eggs</text>
        </motion.g>
      )}
      <motion.g animate={to} transition={still ? { duration: 0 } : { type: 'spring', stiffness: 40, damping: 12 }}>
        <motion.g animate={still ? { y: 0 } : { y: [0, -8, 0] }}
          transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
          <motion.path d="M290 236l-60 34q-10 8 4 10l66-20z" fill="#5E8C4A" animate={flap} transition={flapTime} />
          <motion.path d="M290 204l-60 -34q-10 -8 4 -10l66 20z" fill="#5E8C4A" animate={flap} transition={flapTime} />
          <path d="M360 236l26 26q6 8-4 8l-30-20z" fill="#5E8C4A" />
          <path d="M360 204l26 -26q6 -8-4 -8l-30 20z" fill="#5E8C4A" />
          <ellipse cx="410" cy="220" rx="18" ry="5" fill="#5E8C4A" />
          <ellipse cx="320" cy="220" rx="80" ry="54" fill="#6B4F2A" />
          <path d="M280 220h80M300 186v68M340 186v68" stroke="#8E6B3A" strokeWidth="5" />
          <ellipse cx="226" cy="216" rx="28" ry="20" fill="#7FA35F" />
          <circle cx="214" cy="210" r="4" fill="#1B1B2F" />
        </motion.g>
      </motion.g>
      {focus === 'breath' && <text x="320" y="260" textAnchor="middle" className="label">浮上水面呼吸 Up for air</text>}
      {focus === 'food' && <text x="430" y="330" textAnchor="middle" className="label">海草 Seagrass</text>}
    </svg>
  )
}

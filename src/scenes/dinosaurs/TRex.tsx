import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A friendly Tyrannosaurus standing on a plain. `size` lays a measuring line from tail to nose,
// `teeth` opens the mouth a little to show the teeth, and `arms` makes the small arm grow and glow.

const UPPER_TEETH = [452, 466, 480, 494, 508, 522]
const LOWER_TEETH = [458, 472, 486, 500, 514]

export default function TRex({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const move = still ? { duration: 0 } : { type: 'spring' as const, stiffness: 120, damping: 14 }
  const open = focus === 'teeth'
  const arms = focus === 'arms'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一隻暴龍站在草原上 A Tyrannosaurus standing on a plain">
      <rect width="640" height="420" fill="#BFE6F2" />
      <path d="M0 250c80-40 160-50 240-30s160 10 240-20s120-10 160 10v210H0z" fill="#A8CF8A" />
      <path d="M0 330c120-20 240-10 360 0s200 0 280-10v100H0z" fill="#7DB34F" />
      <motion.g animate={still ? { y: 0 } : { y: [0, -4, 0] }}
        transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
        {/* far leg */}
        <path d="M350 250c8 40 8 70 2 104h34c2-36 2-70-6-108z" fill="#3F7A33" />
        <rect x="346" y="350" width="46" height="12" rx="6" fill="#3F7A33" />
        {/* tail and body */}
        <path d="M100 222c60-6 120-20 170-30l20 60c-60 6-130-6-190-30z" fill="#5E9E4A" />
        <ellipse cx="320" cy="230" rx="98" ry="60" fill="#5E9E4A" />
        <path d="M250 262c40 24 100 28 150 6c-20 30-120 30-150-6z" fill="#CDE6A8" />
        <circle cx="290" cy="200" r="8" fill="#4C8A3B" />
        <circle cx="320" cy="190" r="6" fill="#4C8A3B" />
        <circle cx="262" cy="214" r="6" fill="#4C8A3B" />
        {/* neck */}
        <path d="M372 196c16-24 30-44 44-58l40 52c-20 22-40 40-66 52z" fill="#5E9E4A" />
        {/* near leg */}
        <path d="M282 244c14 44 14 76 6 112h40c6-40 6-76-6-118z" fill="#5E9E4A" />
        <rect x="280" y="350" width="52" height="12" rx="6" fill="#4C8A3B" />
        {/* small arm */}
        <motion.path d="M404 222c14 6 24 14 28 26l-8 4c-6-8-14-14-26-18z"
          animate={{ scale: arms ? 1.7 : 1, fill: arms ? '#FFB020' : '#4C8A3B' }} transition={move} />
        {/* mouth inside, seen when the jaw opens */}
        <path d="M432 158L538 148L536 168L434 178z" fill="#B5475A" />
        {/* lower jaw */}
        <motion.g animate={{ y: open ? 14 : 0 }} transition={move}>
          <path d="M430 162l106-8c-4 18-36 26-82 26c-18 0-26-8-24-18z" fill="#4C8A3B" />
          {open && LOWER_TEETH.map((x) => <path key={x} d={`M${x} 160l5-10l5 10z`} fill="#FFFFFF" />)}
        </motion.g>
        {/* skull */}
        {open && UPPER_TEETH.map((x) => <path key={x} d={`M${x} 150l6 12l6-12z`} fill="#FFFFFF" />)}
        <path d="M404 124c20-24 96-26 132-8c12 6 12 26 2 32l-104 10c-22 0-34-18-30-34z" fill="#5E9E4A" />
        <circle cx="526" cy="124" r="3" fill="#2E4F24" />
        <circle cx="466" cy="124" r="8" fill="#1E2B18" />
        <circle cx="469" cy="121" r="2.5" fill="#FFFFFF" />
        <path d="M452 112c8-6 20-6 28 0" stroke="#3F7A33" strokeWidth="4" strokeLinecap="round" fill="none" />
      </motion.g>
      {focus === 'size' && (
        <motion.g initial={{ opacity: 0, scaleX: still ? 1 : 0.2 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ duration: still ? 0 : 0.7 }}>
          <path d="M100 392H546M100 380v24M546 380v24" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        </motion.g>
      )}
      {focus === 'size' && <text x="320" y="40" textAnchor="middle" className="label dark">大約 12 公尺 About 12 m</text>}
      {open && <text x="320" y="40" textAnchor="middle" className="label dark">牙齒 Teeth</text>}
      {arms && <text x="320" y="40" textAnchor="middle" className="label dark">手臂 Arms</text>}
    </svg>
  )
}

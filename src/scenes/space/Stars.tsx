import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A night sky full of stars, with our Sun close by. `sun` makes the Sun glow, `far` sends a dot of
// light on the long trip to the nearest star, and `sizes` puts a giant star and a tiny star beside
// the Sun. The small stars twinkle unless the device asks for reduced motion.

const SUN = { x: 150, y: 270, r: 46 }
const NEAR = { x: 560, y: 80 }
const STARS = [[40, 40], [210, 60], [330, 30], [420, 110], [610, 190], [70, 160], [300, 170], [480, 40], [250, 380], [600, 380], [380, 330], [40, 390]]
const LABELS: Record<string, string> = {
  sun: '太陽是一顆星星 The Sun is a star',
  far: '比鄰星 Proxima Centauri',
  sizes: '有大有小 Big and small',
}

export default function Stars({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太陽和夜空裡的星星 The Sun and the stars in the night sky">
      <rect width="640" height="420" fill="#0B1233" />
      {STARS.map(([x, y], i) => (
        <motion.circle key={`${x}-${y}`} cx={x} cy={y} r={2.5} fill="#FFFFFF"
          animate={still ? { opacity: 0.8 } : { opacity: [0.3, 1, 0.3] }}
          transition={still ? { duration: 0 } : { duration: 2, repeat: Infinity, delay: (i % 5) * 0.4 }} />
      ))}
      {focus === 'sizes' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <circle cx="720" cy="360" r="230" fill="#E0503A" />
          <circle cx="300" cy="300" r="6" fill="#FF8A5C" />
        </motion.g>
      )}
      <motion.circle cx={NEAR.x} cy={NEAR.y} r={6} fill="#FFE9B0"
        animate={{ scale: focus === 'far' ? 2 : 1 }} transition={{ type: 'spring', stiffness: 200, damping: 12 }} />
      {focus === 'far' && (
        <>
          <line x1={SUN.x + SUN.r} y1={SUN.y - 20} x2={NEAR.x - 12} y2={NEAR.y + 8}
            stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="3" strokeDasharray="6 10" />
          <motion.circle r="7" fill="#FFF6A0"
            initial={{ cx: SUN.x + SUN.r, cy: SUN.y - 20 }}
            animate={still
              ? { cx: NEAR.x - 12, cy: NEAR.y + 8 }
              : { cx: [SUN.x + SUN.r, NEAR.x - 12], cy: [SUN.y - 20, NEAR.y + 8] }}
            transition={still ? { duration: 0 } : { duration: 4, repeat: Infinity, ease: 'linear' }} />
        </>
      )}
      <motion.circle cx={SUN.x} cy={SUN.y} r={SUN.r + 22} fill="#FFB020"
        animate={{ opacity: focus === 'sun' ? 0.35 : 0, scale: focus === 'sun' && !still ? [1, 1.15, 1] : 1 }}
        transition={focus === 'sun' && !still ? { duration: 1.6, repeat: Infinity } : { duration: 0.6 }} />
      <motion.circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="#FFB020"
        animate={{ scale: focus === 'sun' ? 1.2 : 1 }} transition={{ type: 'spring', stiffness: 200, damping: 12 }} />
      {label && <text x="320" y="408" textAnchor="middle" className="label">{label}</text>}
    </svg>
  )
}

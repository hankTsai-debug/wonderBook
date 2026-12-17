import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A friendly skeleton inside a body outline. `count` lights the bones one after another,
// `protect` shows the brain, heart and lungs safe inside the skull and ribs, and `marrow` opens a
// leg bone to show the soft marrow making blood cells.

const SPINE = [140, 158, 176, 194, 212, 230, 248, 266, 284, 302].map((y) => `M320 ${y}v6`)
const RIBS = [168, 188, 208, 228].flatMap((y) => [`M314 ${y}q-62-4-58 34`, `M326 ${y}q62-4 58 34`])
const LIMBS = [
  'M318 138L254 150', 'M322 138L386 150', // collarbones
  'M250 156L222 240', 'M222 240L206 318', // left arm
  'M390 156L418 240', 'M418 240L434 318', // right arm
  'M296 340L292 410', 'M344 340L348 410', // thigh bones
]
const FEMURS = new Set([LIMBS.length - 2, LIMBS.length - 1])
const CELLS = [[480, '#E8223A'], [505, '#FFFFFF'], [530, '#E8223A'], [555, '#E8223A'], [575, '#FFFFFF']] as const

export default function Skeleton({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const count = focus === 'count'
  const protect = focus === 'protect'
  const marrow = focus === 'marrow'
  const bone = '#F4EEDC'
  const glow = '#FFD23F'
  const all = [...SPINE.map((d) => ({ d, w: 12, guard: protect })), ...RIBS.map((d) => ({ d, w: 7, guard: protect })),
    ...LIMBS.map((d, i) => ({ d, w: 12, guard: marrow && FEMURS.has(i) }))]
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="身體裡的骨頭 The bones inside a body">
      <rect width="640" height="420" fill="#2E3A59" />
      <g fill="#4A5A86" stroke="#4A5A86" strokeLinecap="round">
        <circle cx="320" cy="80" r="54" />
        <rect x="244" y="128" width="152" height="222" rx="56" />
        <path d="M250 156L222 240L206 318M390 156L418 240L434 318" strokeWidth="40" fill="none" />
        <path d="M296 340L292 430M344 340L348 430" strokeWidth="46" fill="none" />
      </g>
      {protect && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <ellipse cx="292" cy="205" rx="24" ry="38" fill="#FF9DB5" />
          <ellipse cx="348" cy="205" rx="24" ry="38" fill="#FF9DB5" />
          <path d="M330 232C300 212 310 190 330 204C350 190 360 212 330 232Z" fill="#E8223A" />
        </motion.g>
      )}
      <motion.circle cx="320" cy="78" r="42" fill={protect ? '#4A5A86' : bone} strokeWidth="10"
        initial={{ stroke: bone }} animate={{ stroke: protect || count ? glow : bone }} transition={{ duration: 0.4 }} />
      {protect && (
        <motion.path d="M290 82c-10-26 14-40 30-30c16-10 40 4 30 30c-6 16-54 16-60 0z" fill="#FF9DB5"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} />
      )}
      <ellipse cx="320" cy="320" rx="36" ry="18" fill="none" strokeWidth="10" stroke={bone} />
      {all.map(({ d, w, guard }, i) => (
        <motion.path key={d} d={d} strokeWidth={w} strokeLinecap="round" fill="none"
          initial={{ stroke: bone }}
          animate={{ stroke: count || guard ? glow : bone }}
          transition={{ duration: 0.3, delay: count && !still ? i * 0.06 : 0 }} />
      ))}
      {marrow && (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
          <path d="M362 380L448 262" stroke={glow} strokeWidth="3" strokeDasharray="6 6" />
          <circle cx="450" cy="230" r="22" fill={bone} />
          <circle cx="450" cy="262" r="22" fill={bone} />
          <circle cx="600" cy="230" r="22" fill={bone} />
          <circle cx="600" cy="262" r="22" fill={bone} />
          <rect x="450" y="222" width="150" height="48" rx="12" fill={bone} />
          <rect x="468" y="234" width="114" height="24" rx="10" fill="#C2185B" />
          {CELLS.map(([x, color], i) => (
            <motion.circle key={x} cx={x} r="6" fill={color} stroke="#7A0F2E" strokeWidth="1.5"
              initial={{ cy: 246, opacity: 0 }}
              animate={still ? { cy: 205 - (i % 2) * 14, opacity: 1 } : { cy: [246, 180], opacity: [0, 1, 1, 0] }}
              transition={still ? { duration: 0 } : { duration: 2.2, repeat: Infinity, delay: i * 0.4, ease: 'easeOut' }} />
          ))}
        </motion.g>
      )}
      {count && <text x="515" y="60" textAnchor="middle" className="label">206 塊骨頭 206 bones</text>}
      {protect && <text x="500" y="60" textAnchor="middle" className="label">保護器官 Protects organs</text>}
      {marrow && <text x="525" y="320" textAnchor="middle" className="label">骨髓 Marrow</text>}
    </svg>
  )
}

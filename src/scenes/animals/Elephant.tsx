import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// An Asian elephant standing by a pond. `trunk` curls the trunk up and drips water into its mouth,
// `ears` brings out a hot sun and makes the ear flap and show its blood vessels, and `food` lowers
// the trunk to a patch of grass.

// The three trunk shapes use the same path commands, so Motion can morph between them.
const TRUNK: Record<string, string> = {
  rest: 'M452 198C490 228 496 290 486 330L470 330C478 290 470 242 438 222Z',
  trunk: 'M452 198C512 190 544 128 522 96L506 104C522 134 496 176 438 222Z',
  food: 'M452 198C500 230 532 300 528 348L512 348C512 302 486 248 438 222Z',
}
const DROPS = [[506, 120], [492, 146], [478, 172], [464, 196]]
const GRASS = [490, 520, 550]

export default function Elephant({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const ears = focus === 'ears'
  const label = focus === 'trunk' ? '象鼻 Trunk' : ears ? '耳朵 Ears' : focus === 'food' ? '草 Grass' : null
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一隻亞洲象 An Asian elephant">
      <rect width="640" height="420" fill="#3E7C74" />
      <motion.circle cx="572" cy="70" r="38" fill="#FFB020" initial={false}
        animate={{ opacity: ears ? 1 : 0, scale: ears ? 1 : 0.4 }} transition={{ duration: 0.6 }} />
      <path d="M0 250c80-20 160-10 240-16s200-14 400 6v180H0z" fill="#557A35" />
      <rect y="330" width="640" height="90" fill="#6B8F3A" />
      <ellipse cx="560" cy="376" rx="70" ry="18" fill="#4FA3D1" />
      <rect x="178" y="260" width="42" height="96" rx="12" fill="#6A7380" />
      <rect x="318" y="260" width="42" height="96" rx="12" fill="#6A7380" />
      <path d="M150 220c-14 20-18 50-14 70" stroke="#6A7380" strokeWidth="6" strokeLinecap="round" fill="none" />
      <ellipse cx="280" cy="228" rx="132" ry="88" fill="#7E8794" />
      <rect x="226" y="270" width="42" height="92" rx="12" fill="#7E8794" />
      <rect x="364" y="262" width="42" height="100" rx="12" fill="#7E8794" />
      <circle cx="418" cy="188" r="64" fill="#7E8794" />
      <motion.path d={TRUNK.rest} fill="#7E8794" initial={false}
        animate={{ d: TRUNK[focus] ?? TRUNK.rest }} transition={{ duration: still ? 0 : 0.9, ease: 'easeInOut' }} />
      <path d="M440 226c8 6 18 6 24 0" stroke="#4A515C" strokeWidth="4" strokeLinecap="round" fill="none" />
      <motion.g initial={false} style={{ originX: 1, originY: 0.4 }}
        animate={ears && !still ? { scaleX: [1, 1.3, 1] } : { scaleX: ears ? 1.15 : 1 }}
        transition={ears && !still ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}>
        <path d="M404 146c-46-8-70 22-66 60c4 34 34 50 64 32c10-26 12-62 2-92z" fill={ears ? '#8C8494' : '#6A7380'} />
        <motion.path d="M396 160c-20 4-34 20-36 40M398 186c-14 2-24 10-28 24M400 212c-10 4-18 10-20 18"
          stroke="#C0505A" strokeWidth="3" strokeLinecap="round" fill="none" initial={false}
          animate={{ opacity: ears ? 1 : 0 }} transition={{ duration: 0.4 }} />
      </motion.g>
      <circle cx="446" cy="172" r="6" fill="#1E2228" />
      <circle cx="448" cy="170" r="2" fill="#FFFFFF" />
      {focus === 'trunk' && DROPS.map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r="5" fill="#9FD8F5"
          initial={{ opacity: 0 }} animate={still ? { opacity: 1 } : { opacity: [0, 1, 0] }}
          transition={still ? { duration: 0 } : { duration: 1.2, repeat: Infinity, delay: 0.9 + i * 0.2 }} />
      ))}
      {GRASS.map((x, i) => (
        <motion.path key={x} d={`M${x - 14} 352l6-30l8 26l6-34l6 34l8-26l6 30z`} fill="#3E7A22"
          initial={false} animate={{ opacity: focus === 'food' ? 1 : 0, y: focus === 'food' ? 0 : 20 }}
          transition={{ duration: 0.5, delay: still ? 0 : i * 0.1 }} />
      ))}
      {label && <text x="300" y="44" textAnchor="middle" className="label">{label}</text>}
    </svg>
  )
}

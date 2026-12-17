import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A slice through the ground: layers of rock with a dinosaur skeleton deep down. `bones` makes the
// skeleton glow, `layers` lights the layers and drips water with minerals into the bones, and
// `footprints` shows a trail of three-toed footprints in a rock layer.

const SPINE = [250, 272, 294, 316, 338, 360, 382, 404]
const RIBS = [290, 310, 330, 350]
const PRINTS = [[110, 232], [170, 222], [230, 232], [290, 222], [350, 232]]
const DROPS = [[260, 130], [330, 150], [400, 125]]
const LAYER_TOPS = [110, 190, 270]

export default function Fossils({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const bones = focus === 'bones'
  const layers = focus === 'layers'
  const prints = focus === 'footprints'
  const bone = bones ? '#FFFFFF' : '#F1E4C8'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="地底的岩層裡有恐龍化石 Dinosaur fossils in layers of rock underground">
      <rect width="640" height="420" fill="#BFE6F2" />
      <motion.g animate={still ? { x: 0 } : { x: [0, 60, 0] }}
        transition={still ? { duration: 0 } : { duration: 16, repeat: Infinity, ease: 'easeInOut' }}>
        <ellipse cx="460" cy="62" rx="44" ry="14" fill="#FFFFFF" opacity="0.85" />
        <ellipse cx="486" cy="52" rx="26" ry="12" fill="#FFFFFF" opacity="0.85" />
      </motion.g>
      <rect y="96" width="640" height="18" fill="#7DB34F" />
      <path d="M560 98c-4-16-2-30 6-44M560 98c-14-8-22-18-26-30M560 98c14-6 24-16 28-28" stroke="#3E7D2C" strokeWidth="5" strokeLinecap="round" fill="none" />
      <rect y="110" width="640" height="80" fill="#D9B27C" />
      <rect y="190" width="640" height="80" fill="#C4935A" />
      <rect y="270" width="640" height="150" fill="#A97142" />
      {LAYER_TOPS.map((y) => (
        <motion.rect key={y} y={y - 2} width="640" height="4" fill="#FFFFFF"
          animate={{ opacity: layers ? 0.9 : 0.15 }} transition={{ duration: still ? 0 : 0.5 }} />
      ))}
      {/* trace fossils: footprints */}
      {PRINTS.map(([x, y], i) => (
        <motion.g key={x} initial={false}
          animate={{ opacity: prints ? 1 : 0.25 }}
          transition={still ? { duration: 0 } : { duration: 0.4, delay: prints ? i * 0.25 : 0 }}>
          <ellipse cx={x} cy={y} rx="10" ry="8" fill="#7A4E26" />
          <path d={`M${x - 6} ${y - 4}l-10-14M${x} ${y - 6}v-18M${x + 6} ${y - 4}l10-14`} stroke="#7A4E26" strokeWidth="7" strokeLinecap="round" />
        </motion.g>
      ))}
      {/* body fossils: the skeleton */}
      <motion.g animate={{ scale: bones ? 1.08 : 1 }} transition={still ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 14 }}>
        {bones && <ellipse cx="330" cy="340" rx="190" ry="62" fill="#FFE08A" opacity="0.45" />}
        <path d="M160 326c30 4 60 2 90-6" stroke={bone} strokeWidth="8" strokeLinecap="round" fill="none" />
        {SPINE.map((x) => <ellipse key={x} cx={x} cy={318} rx="10" ry="7" fill={bone} />)}
        {RIBS.map((x) => <path key={x} d={`M${x} 324c-4 14-4 26 2 36`} stroke={bone} strokeWidth="6" strokeLinecap="round" fill="none" />)}
        <path d="M290 330l-10 40l12 22M370 330l10 40l-8 22" stroke={bone} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M410 300c20-20 70-20 90 0c6 8 0 22-10 24l-70 4c-14-4-18-18-10-28z" fill={bone} />
        <circle cx="448" cy="306" r="8" fill="#A97142" />
      </motion.g>
      {layers && DROPS.map(([x, y], i) => (
        <motion.path key={x} d={`M${x} ${y}c-6 10-8 14-8 18a8 8 0 0 0 16 0c0-4-2-8-8-18z`} fill="#5DB7F0"
          initial={{ y: 0, opacity: still ? 1 : 0 }}
          animate={still ? { y: 160, opacity: 1 } : { y: [0, 170], opacity: [0, 1, 1, 0] }}
          transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, delay: i * 0.6, ease: 'easeIn' }} />
      ))}
      {bones && <text x="320" y="40" textAnchor="middle" className="label dark">骨頭化石 Fossil bones</text>}
      {layers && <text x="320" y="40" textAnchor="middle" className="label dark">一層層的岩石 Layers of rock</text>}
      {prints && <text x="320" y="40" textAnchor="middle" className="label dark">腳印化石 Fossil footprints</text>}
    </svg>
  )
}

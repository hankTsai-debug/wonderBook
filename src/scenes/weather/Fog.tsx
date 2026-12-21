import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A harbour town in fog: hills, the sea with a lighthouse, and a road with a car. Banks of fog drift
// across. `droplets` opens a magnifying glass on the fog and shows it is made of tiny drops, `forms`
// turns it to night: the ground cools (blue) and fog grows up from it, while fog also rolls in off the
// cold sea, and `safety` shows the car slowly driving with low beams and red tail lights on. With
// reduced motion nothing drifts.

// Fog banks: centre y, half width, start delay (s).
const BANKS: [number, number, number][] = [[300, 220, 0], [250, 260, 2.5], [200, 200, 5], [340, 240, 7.5], [160, 180, 10]]
const DROPS = Array.from({ length: 14 }, (_, i) => i)

export default function Fog({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const drops = focus === 'droplets'
  const forms = focus === 'forms'
  const safe = focus === 'safety'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="起霧的港口、燈塔和開著近光燈的車 A foggy harbour with a lighthouse, and a car with low beams on">
      <defs>
        <filter id="fog-soft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <motion.rect width="640" height="420" animate={{ fill: forms ? '#2A3558' : '#C9D6DE' }} transition={{ duration: 0.6 }} />
      <motion.circle cx="560" cy="60" r="22" fill="#FFF4C0" animate={{ opacity: forms ? 1 : 0 }} transition={{ duration: 0.6 }} />
      {/* Hills, the sea and the lighthouse on the left, the land and road on the right. */}
      <path d="M260 250c60-70 140-90 220-60s120 20 160 0v70H260z" fill="#8FA89A" />
      <path d="M0 260h260v160H0z" fill="#4E7F9E" />
      <rect x="70" y="160" width="26" height="100" fill="#F4F4F4" />
      <rect x="70" y="186" width="26" height="14" fill="#E8503A" />
      <rect x="70" y="220" width="26" height="14" fill="#E8503A" />
      <path d="M64 160h38l-6-18H70z" fill="#3F5873" />
      <motion.path d="M96 150l150-26v40z" fill="#FFF4A8"
        animate={still ? { opacity: 0.5 } : { opacity: [0.15, 0.6, 0.15] }}
        transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, ease: 'easeInOut' }} />
      <path d="M260 260h380v160H260z" fill="#7DA55A" />
      <motion.path d="M260 260h380v160H260z" fill="#6FA8E8" animate={{ opacity: forms ? 0.55 : 0 }} transition={{ duration: 0.6 }} />
      <path d="M260 340h380v46H260z" fill="#5A6470" />
      <path d="M270 363h40M350 363h40M430 363h40M510 363h40M590 363h40" stroke="#F4F4F4" strokeWidth="4" />
      {/* The car: low beams in front, red tail lights behind. */}
      <motion.g animate={still ? { x: 0 } : { x: safe ? [0, 60, 0] : 0 }}
        transition={still || !safe ? { duration: 0.4 } : { duration: 8, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M400 350h90l-14-22h-50z" fill="#2457C5" />
        <rect x="390" y="348" width="110" height="24" rx="8" fill="#2457C5" />
        <circle cx="414" cy="374" r="10" fill="#222222" />
        <circle cx="476" cy="374" r="10" fill="#222222" />
        <rect x="386" y="354" width="8" height="8" fill="#E8503A" />
        <motion.rect x="386" y="354" width="8" height="8" fill="#FF6B5A" animate={{ opacity: safe ? 1 : 0 }} />
        <motion.path d="M500 358l70 10v8l-70-6z" fill="#FFF4A8" animate={{ opacity: safe ? 0.9 : 0 }} transition={{ duration: 0.4 }} />
      </motion.g>
      {/* Fog growing up from the cold ground at night. */}
      <motion.rect x="250" y="250" width="400" fill="#EEF3F6" filter="url(#fog-soft)"
        animate={{ height: forms ? 90 : 0, opacity: forms ? 0.85 : 0 }} transition={{ duration: 1 }} />
      {/* Banks of fog drifting in off the sea. */}
      {BANKS.map(([y, w, delay]) => (
        <motion.ellipse key={y} cy={y} rx={w} ry={42} fill="#F4F7F9" filter="url(#fog-soft)"
          animate={still ? { cx: 120 + (y % 5) * 100, opacity: 0.7 } : { cx: [-w, 640 + w], opacity: [0, 0.85, 0.85, 0] }}
          transition={still ? { duration: 0 } : { duration: 13, delay, repeat: Infinity, ease: 'linear' }} />
      ))}
      {/* A magnifying glass: the fog is made of tiny water drops. */}
      <motion.g animate={{ opacity: drops ? 1 : 0, scale: drops ? 1 : 0.6 }} style={{ originX: 0.4, originY: 0.4 }} transition={{ duration: 0.4 }}>
        <circle cx="440" cy="150" r="70" fill="#FFFFFF" stroke="#3F5873" strokeWidth="8" />
        {DROPS.map((i) => (
          <motion.circle key={i} r={6} fill="#6FB8EE"
            animate={still
              ? { cx: 400 + (i % 5) * 20, cy: 115 + Math.floor(i / 5) * 32 }
              : { cx: 400 + (i % 5) * 20, cy: [115 + Math.floor(i / 5) * 32, 109 + Math.floor(i / 5) * 32, 115 + Math.floor(i / 5) * 32] }}
            transition={still ? { duration: 0 } : { duration: 2, delay: i * 0.15, repeat: Infinity, ease: 'easeInOut' }} />
        ))}
        <path d="M490 200l50 50" stroke="#3F5873" strokeWidth="14" strokeLinecap="round" />
      </motion.g>
      {drops && <text x={440} y={290} textAnchor="middle" className="label">很小的水滴 Tiny water drops</text>}
      {forms && <text x={450} y={236} textAnchor="middle" className="label">地面變冷 The ground cools</text>}
      {safe && <text x={440} y={318} textAnchor="middle" className="label">開近光燈 Low beams on</text>}
    </svg>
  )
}

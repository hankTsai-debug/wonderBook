import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A coral reef with fish. `polyps` opens a close-up of one tiny coral animal, `algae` fills that
// polyp with algae, and `reef` grows the limestone reef up from the sea floor.

const TENTACLES = [-50, -25, 0, 25, 50]
const ALGAE = [[476, 204], [494, 200], [506, 214], [482, 226], [500, 236], [474, 246], [492, 256], [506, 250]]
const FISH = [
  { y: 90, color: '#FFB020', dur: 9 },
  { y: 140, color: '#FF7A59', dur: 12 },
]

export default function CoralReef({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const zoom = focus === 'polyps' || focus === 'algae'
  const reef = focus === 'reef'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="珊瑚礁和魚 A coral reef with fish">
      <rect width="640" height="420" fill="#1E9DB8" />
      <rect width="640" height="60" fill="#7FD3E8" />
      {FISH.map((f, i) => (
        <motion.g key={i}
          animate={still ? { x: 0 } : { x: [0, 120, 0] }}
          transition={still ? { duration: 0 } : { duration: f.dur, repeat: Infinity, ease: 'easeInOut' }}>
          <ellipse cx={90 + i * 60} cy={f.y} rx="22" ry="12" fill={f.color} />
          <path d={`M${68 + i * 60} ${f.y}l-14-10v20z`} fill={f.color} />
          <circle cx={104 + i * 60} cy={f.y - 3} r="3" fill="#1B1B2F" />
        </motion.g>
      ))}
      <path d="M0 380c80-14 160 10 240 0s160-12 240 0s120 6 160-2v42H0z" fill="#EAD9A6" />
      <motion.path d="M30 390c10-50 60-70 130-64c60-30 140-26 190 4c60-20 140-16 200 10c40 4 60 20 60 50z"
        fill="#C9B79A" style={{ originY: 1 }}
        animate={{ scaleY: reef ? 1.6 : 1, fill: reef ? '#E8DCC4' : '#C9B79A' }}
        transition={{ duration: still ? 0 : 1.2 }} />
      <path d="M120 330c-10-50-40-70-30-110M120 330c0-60 10-90 30-120M120 330c14-40 40-50 56-80"
        stroke="#FF6F91" strokeWidth="16" strokeLinecap="round" fill="none" />
      <ellipse cx="300" cy="320" rx="60" ry="40" fill="#F4A259" />
      <path d="M260 318c20-14 60-14 80 0M266 300c20-10 50-10 68 0" stroke="#C97B2E" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M430 330c-6-40-30-56-20-96M430 330c4-50 20-70 40-90M430 330c18-30 40-40 60-60"
        stroke="#9B5DE5" strokeWidth="14" strokeLinecap="round" fill="none" />
      {zoom && (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: still ? 0 : 0.5 }}>
          <line x1="440" y1="250" x2="470" y2="290" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="6 6" />
          <circle cx="490" cy="190" r="96" fill="#0E5A6B" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M466 270v-80q24-12 48 0v80z" fill="#FFC2D1" />
          {TENTACLES.map((a, i) => (
            <motion.path key={i} d={`M490 186l${a * 0.6} -40`} stroke="#FFC2D1" strokeWidth="7" strokeLinecap="round"
              style={{ originX: 0.5, originY: 1 }}
              animate={still ? { rotate: 0 } : { rotate: [-8, 8, -8] }}
              transition={still ? { duration: 0 } : { duration: 2, repeat: Infinity, delay: i * 0.15 }} />
          ))}
          {focus === 'algae' && ALGAE.map(([x, y], i) => (
            <motion.circle key={i} cx={x} cy={y} r="5" fill="#8A6D1E"
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: still ? 0 : 0.3, delay: still ? 0 : i * 0.08 }} />
          ))}
        </motion.g>
      )}
      {focus === 'polyps' && <text x="490" y="322" textAnchor="middle" className="label">珊瑚蟲 Polyp</text>}
      {focus === 'algae' && <text x="490" y="322" textAnchor="middle" className="label">藻類 Algae</text>}
      {reef && <text x="320" y="200" textAnchor="middle" className="label">珊瑚礁 Coral reef</text>}
    </svg>
  )
}

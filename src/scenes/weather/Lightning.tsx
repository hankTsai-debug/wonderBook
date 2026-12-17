import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A storm cloud over a field and a house. `spark` shows charges in the cloud and a bolt, `thunder`
// sends sound waves out from the bolt, and `safety` walks a child into the house. The bolt flashes
// briefly once every 3 seconds, never faster; with reduced motion it stays lit and nothing moves.

const BOLT = 'M250 150l-26 70h24l-34 82h22l-40 98l86-120h-26l34-72h-24l22-58z'
const PLUS = [[180, 64], [250, 52], [320, 60], [390, 56]]
const MINUS = [[200, 128], [270, 136], [340, 130], [410, 124]]
const WAVES = [0, 1, 2]

export default function Lightning({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const flash = still
    ? { duration: 0 }
    : { duration: 3, repeat: Infinity, ease: 'linear' as const, times: [0, 0.03, 0.12, 1] }
  const safe = focus === 'safety'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="雷雨雲、閃電和房子 A storm cloud, lightning and a house">
      <rect width="640" height="420" fill="#232A4A" />
      {!still && (
        <motion.rect width="640" height="420" fill="#FFFFFF" initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.18, 0, 0] }} transition={flash} />
      )}
      <path d="M0 360c120-20 240-10 360-4s200 4 280-6v70H0z" fill="#2F4A2E" />
      {/* The house. */}
      <rect x="470" y="300" width="120" height="80" fill="#C98A4B" />
      <path d="M456 304l74-56l74 56z" fill="#8A3B2B" />
      <rect x="490" y="320" width="30" height="26" fill="#FFD76A" />
      <motion.rect x="540" y="330" width="30" height="50" rx="3"
        animate={{ fill: safe ? '#FFD76A' : '#5A3A22' }} transition={{ duration: 0.6 }} />
      {/* The storm cloud. */}
      <g fill="#5A6382">
        <ellipse cx="290" cy="110" rx="200" ry="50" />
        <circle cx="200" cy="80" r="50" />
        <circle cx="290" cy="64" r="62" />
        <circle cx="380" cy="84" r="50" />
      </g>
      {focus === 'spark' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }}>
          {PLUS.map(([x, y]) => (
            <g key={`p${x}`} fill="#FFD76A">
              <rect x={x - 9} y={y - 3} width="18" height="6" rx="2" />
              <rect x={x - 3} y={y - 9} width="6" height="18" rx="2" />
            </g>
          ))}
          {MINUS.map(([x, y]) => <rect key={`m${x}`} x={x - 9} y={y - 3} width="18" height="6" rx="2" fill="#8FD0F5" />)}
        </motion.g>
      )}
      {/* The bolt: bright for a moment, then dim, once every 3 seconds. */}
      <motion.path d={BOLT} fill="#FFF3A8" stroke="#FFD76A" strokeWidth="3" strokeLinejoin="round"
        initial={{ opacity: 0.3 }}
        animate={still ? { opacity: 1 } : { opacity: [0.3, 1, 0.3, 0.3] }} transition={flash} />
      {focus === 'thunder' && WAVES.map((i) => (
        <motion.circle key={i} cx={220} cy={300} r={40} fill="none" stroke="#FFFFFF" strokeWidth="4"
          initial={{ opacity: 0, scale: 1 }}
          animate={still ? { opacity: 0.5, scale: 1 + i } : { opacity: [0.8, 0], scale: [1, 4] }}
          transition={still ? { duration: 0 } : { duration: 2.4, delay: i * 0.8, repeat: Infinity, ease: 'easeOut' }} />
      ))}
      {/* A child runs into the house. */}
      {safe && (
        <motion.g initial={{ x: still ? 0 : -260 }} animate={{ x: 0 }}
          transition={still ? { duration: 0 } : { duration: 2, ease: 'easeInOut' }}>
          <circle cx="555" cy="322" r="10" fill="#F2C9A0" />
          <rect x="547" y="334" width="16" height="26" rx="5" fill="#E8503A" />
          <rect x="548" y="358" width="6" height="18" rx="3" fill="#33291F" />
          <rect x="556" y="358" width="6" height="18" rx="3" fill="#33291F" />
        </motion.g>
      )}
      {focus === 'spark' && <text x={470} y={210} textAnchor="middle" className="label">閃電 Lightning</text>}
      {focus === 'thunder' && <text x={470} y={210} textAnchor="middle" className="label">打雷 Thunder</text>}
      {safe && <text x={530} y={230} textAnchor="middle" className="label">進到屋裡 Go indoors</text>}
    </svg>
  )
}

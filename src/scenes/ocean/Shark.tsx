import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A white shark swimming. `belly` lights up its white underside, `size` shows a ruler for an adult
// and a newborn, and `teeth` opens a close-up of one triangle tooth with saw-like edges.

export default function Shark({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const glow = focus === 'belly'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="大白鯊在海裡游 A white shark swimming">
      <rect width="640" height="420" fill="#1A6E9E" />
      <rect width="640" height="60" fill="#7CC4EA" />
      <path d="M0 400c80-12 160 8 240 0s160-10 240 0s120 6 160-2v22H0z" fill="#D9C796" />
      <motion.g animate={still ? { x: 0 } : { x: [-30, 30, -30] }}
        transition={still ? { duration: 0 } : { duration: 9, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M470 200l70-70q10 0 4 14l-30 70z" fill="#4E5D6C" />
        <path d="M470 220l60 50q6 10-6 8l-60-34z" fill="#4E5D6C" />
        <path d="M300 160l20-70q6-6 10 2l10 70z" fill="#4E5D6C" />
        <path d="M110 210c40-50 160-70 260-56s100 30 110 46c-10 30-60 50-150 54s-190-10-220-44z" fill="#5F7080" />
        <motion.path d="M118 220c60 24 200 34 300 14c30-6 50-14 62-28c-10 30-60 50-150 54s-180-8-212-40z"
          animate={{ fill: glow ? '#FFFFFF' : '#E8EEF2' }} transition={{ duration: still ? 0 : 0.6 }}
          stroke={glow ? '#FFE066' : 'none'} strokeWidth="4" />
        <path d="M250 240l-30 40q-4 8 6 6l40-40z" fill="#4E5D6C" />
        <path d="M196 196v18M208 194v20M220 194v20" stroke="#3F4C59" strokeWidth="3" strokeLinecap="round" />
        <circle cx="150" cy="200" r="6" fill="#0E1621" />
        <path d="M120 222q20 6 40 2" stroke="#3F4C59" strokeWidth="3" fill="none" strokeLinecap="round" />
      </motion.g>
      {glow && <text x="300" y="320" textAnchor="middle" className="label">白色肚子 White belly</text>}
      {focus === 'size' && (
        <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: still ? 0 : 0.6 }}>
          <path d="M90 300h460M90 290v20M550 290v20" stroke="#FFFFFF" strokeWidth="4" />
          <text x="320" y="334" textAnchor="middle" className="label">大約 6 公尺 About 6 m</text>
          <path d="M90 360h92M90 352v16M182 352v16" stroke="#FFE066" strokeWidth="4" />
          <path d="M200 362c8-10 30-14 46-10s20 6 22 10c-4 6-14 10-30 10s-32-2-38-10z" fill="#5F7080" />
          <path d="M268 360l14-12v26z" fill="#5F7080" />
          <text x="410" y="372" textAnchor="middle" className="label">寶寶 1.2 公尺 Newborn</text>
        </motion.g>
      )}
      {focus === 'teeth' && (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: still ? 0 : 0.5 }}>
          <line x1="140" y1="226" x2="96" y2="300" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="6 6" />
          <circle cx="96" cy="320" r="76" fill="#0E3F5C" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M56 300h80l-40 60z" fill="#FFFFFF" />
          <path d="M56 300l5 9l3-6l5 9l3-6l5 9l3-6l5 9l3-6l5 9l3-6" stroke="#C9D3DA" strokeWidth="2" fill="none" />
          <text x="300" y="352" textAnchor="middle" className="label">三角形牙齒 Triangle teeth</text>
        </motion.g>
      )}
    </svg>
  )
}

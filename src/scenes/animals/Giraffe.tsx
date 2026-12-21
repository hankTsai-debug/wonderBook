import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A giraffe on the African savanna by a thorny acacia tree. `neck` lights up the seven long neck
// bones, `tongue` stretches the dark tongue around the thorns to the leaves, and `calf` drops a
// newborn calf that stands up on wobbly legs.

const PATCHES = [[-30, 0], [0, -10], [30, 2], [-10, 18], [20, 22], [-44, 18]]
const BONES = [0, 1, 2, 3, 4, 5, 6]

function Patches({ k = 1 }: { k?: number }) {
  return <>{PATCHES.map(([x, y]) => <rect key={`${x}${y}`} x={x * k - 8 * k} y={y * k - 7 * k} width={16 * k} height={14 * k} rx={4 * k} fill="#B5651D" />)}</>
}

export default function Giraffe({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = focus === 'neck' ? '7 塊頸骨 Seven neck bones' : focus === 'tongue' ? '長舌頭 Long tongue' : focus === 'calf' ? '長頸鹿寶寶 Calf' : null
  const neck = focus === 'neck'
  const tongue = focus === 'tongue'
  const calf = focus === 'calf'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="非洲草原上的長頸鹿和金合歡樹 A giraffe by an acacia tree on the African savanna">
      <rect width="640" height="420" fill="#FCE3B0" />
      <circle cx="90" cy="80" r="34" fill="#F7B733" />
      <rect y="320" width="640" height="100" fill="#D9B45A" />
      {[40, 120, 520, 600].map((x) => <path key={x} d={`M${x} 336l6 -14l6 14M${x + 14} 340l5 -12l5 12`} stroke="#A88A3A" strokeWidth="3" fill="none" />)}
      <rect x="452" y="150" width="16" height="170" fill="#6B4A2E" />
      <path d="M460 200l-40-40M460 180l40-36" stroke="#6B4A2E" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="460" cy="120" rx="140" ry="34" fill="#6E9A3A" />
      {[360, 400, 440, 480, 520, 560].map((x) => <path key={x} d={`M${x} 150l-4 12M${x + 10} 150l4 12`} stroke="#F4F0E0" strokeWidth="2.5" />)}
      <g transform="translate(250 270)">
        {[-50, -26, 30, 54].map((x) => <rect key={x} x={x - 7} y="20" width="14" height="80" rx="6" fill="#F2C46B" />)}
        <ellipse cx="0" cy="10" rx="74" ry="40" fill="#F2C46B" />
        <Patches />
        <path d="M-70 0q-20 20 -14 60" stroke="#F2C46B" strokeWidth="6" fill="none" />
        <motion.g initial={false} animate={{ rotate: tongue ? 12 : 0 }} transition={{ duration: 0.8 }} style={{ originX: '50px', originY: '-10px' }}>
          <path d="M40 -10l40 -190l34 6l-34 200z" fill="#F2C46B" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={58 + i * 8 - 7} y={-40 - i * 44} width="14" height="12" rx="4" fill="#B5651D" />)}
          {BONES.map((i) => (
            <motion.rect key={i} x={67 + i * 5 - 9 - i * 0.9} y={-10 - (i + 1) * 26} width="18" height="20" rx="5" fill="#FFF7E6" stroke="#8C5A1E" strokeWidth="2"
              initial={false} animate={{ opacity: neck ? 1 : 0, scale: neck ? 1 : 0.4 }}
              transition={{ duration: still ? 0 : 0.4, delay: still || !neck ? 0 : i * 0.12 }} />
          ))}
          <ellipse cx="118" cy="-200" rx="40" ry="20" fill="#F2C46B" />
          <path d="M96 -220v-18M110 -222v-18" stroke="#8C5A1E" strokeWidth="5" strokeLinecap="round" />
          <circle cx="96" cy="-240" r="5" fill="#5A3A1B" />
          <circle cx="110" cy="-242" r="5" fill="#5A3A1B" />
          <circle cx="112" cy="-206" r="4" fill="#1C1C1E" />
          <ellipse cx="84" cy="-214" rx="12" ry="5" fill="#E2A84F" />
          <motion.path d="M156 -196q30 0 44 20" stroke="#4A3A6B" strokeWidth="8" strokeLinecap="round" fill="none"
            initial={{ pathLength: 0 }} animate={tongue ? (still ? { pathLength: 1 } : { pathLength: [0.1, 1, 1, 0.1] }) : { pathLength: 0 }}
            transition={tongue && !still ? { duration: 2.4, repeat: Infinity } : { duration: 0.3 }} />
        </motion.g>
      </g>
      <motion.g initial={{ opacity: 0, y: -50 }}
        animate={calf ? { opacity: 1, y: still ? 0 : [-50, 0, 0, 0], scaleY: still ? 1 : [1, 0.7, 0.7, 1] } : { opacity: 0, y: -50 }}
        transition={calf && !still ? { duration: 3, times: [0, 0.2, 0.6, 1], repeat: Infinity, repeatDelay: 1 } : { duration: 0.4 }}
        style={{ originX: '96px', originY: '320px' }}>
        <g transform="translate(96 280)">
          {[-20, -8, 12, 24].map((x) => <rect key={x} x={x - 4} y="8" width="8" height="34" rx="4" fill="#F5D08A" />)}
          <ellipse cx="0" cy="4" rx="32" ry="16" fill="#F5D08A" />
          <Patches k={0.45} />
          <path d="M18 -2l14 -60l14 4l-14 60z" fill="#F5D08A" />
          <ellipse cx="48" cy="-62" rx="16" ry="9" fill="#F5D08A" />
          <circle cx="50" cy="-66" r="2.5" fill="#1C1C1E" />
        </g>
      </motion.g>
      {label && <text x="190" y="44" textAnchor="middle" className="label dark">{label}</text>}
    </svg>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A jellyfish drifting in blue water. `water` fills a measuring bar to 95 per cent, `brain` shows its
// simple nerve net (and no brain or heart), and `tentacles` makes the tentacles sway and catch a tiny shrimp.

const TENTACLES = [250, 280, 310, 340, 370, 400].map((x, i) => `M${x} 200 q${i % 2 ? 18 : -18} 50 0 100 q${i % 2 ? -18 : 18} 50 0 100`)

export default function Jellyfish({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const loop = (d: number) => (still ? { duration: 0 } : { duration: d, repeat: Infinity, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="水母在海裡漂 A jellyfish drifting in the sea">
      <rect width="640" height="420" fill="#1C5D9C" />
      <rect width="640" height="90" fill="#3D86C6" />
      <motion.g animate={still ? { y: 0 } : { y: [0, -16, 0] }} transition={loop(4)}>
        <motion.g animate={focus === 'tentacles' && !still ? { skewX: [-4, 4, -4] } : { skewX: 0 }} transition={loop(3)} style={{ originX: '325px', originY: '200px' }}>
          {TENTACLES.map((d) => <path key={d} d={d} stroke="#F7B8D8" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.85" />)}
          {[290, 325, 360].map((x) => <path key={x} d={`M${x} 196 q-10 40 0 80 q10 30 0 60`} stroke="#F48FC1" strokeWidth="12" fill="none" strokeLinecap="round" opacity="0.7" />)}
        </motion.g>
        <path d="M220 200q0-110 105-110t105 110q-30 10-52 0q-26 10-53 0q-27 10-53 0q-22 10-52 0z" fill="#F7C8E2" opacity="0.92" />
        <path d="M250 180q0-70 75-70t75 70" stroke="#FFFFFF" strokeWidth="5" fill="none" opacity="0.5" />
        {focus === 'brain' && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }}>
            <path d="M250 175l35-30l40 20l40-25l30 35M285 145l5 40l35-20l0 30l40-25M260 185l30 0l35-20l40 22l25-5" stroke="#FFE066" strokeWidth="3" fill="none" />
            {[[285, 145], [325, 165], [365, 140], [290, 185], [325, 165], [365, 172]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#FFE066" />)}
          </motion.g>
        )}
      </motion.g>
      {focus === 'tentacles' && (
        <motion.g initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: still ? 0 : 0.8 }}>
          <path d="M420 350q14-12 30-6q10 4 6 10q-16 8-36-4z" fill="#FF9F68" />
          <circle cx="448" cy="346" r="2.5" fill="#222" />
          <text x="470" y="390" textAnchor="middle" className="label">刺細胞 Stinging cells</text>
        </motion.g>
      )}
      {focus === 'brain' && <text x="325" y="60" textAnchor="middle" className="label">沒有腦，只有神經網 No brain, just a nerve net</text>}
      {focus === 'water' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.5 }}>
          <rect x="520" y="120" width="44" height="220" rx="8" fill="#0E3A66" stroke="#FFFFFF" strokeWidth="4" />
          <motion.rect x="524" width="36" rx="5" fill="#7CD0FF" initial={{ y: 336, height: 0 }} animate={{ y: 135, height: 201 }} transition={{ duration: still ? 0 : 1.6 }} />
          <rect x="524" y="124" width="36" height="11" rx="4" fill="#F7C8E2" />
          <text x="540" y="372" textAnchor="middle" className="label">95% 是水 water</text>
        </motion.g>
      )}
    </svg>
  )
}

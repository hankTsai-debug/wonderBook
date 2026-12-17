import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A quiet valley long ago. `asteroid` sends a far-away rock across the sky to the horizon,
// `sky` dims the sunlight with a grey haze, and `survivors` clears the sky, grows new shoots
// and sends birds flying.

const TREES = [[90, 300], [180, 310], [470, 305], [560, 300]]
const SOOT = [[80, 90], [200, 140], [330, 80], [450, 130], [560, 100], [140, 200], [390, 190]]
const SHOOTS = [120, 250, 380, 520]
const BIRDS = [[0, 0], [40, 20], [-30, 26]]

export default function DinosaurExtinction({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const rock = focus === 'asteroid'
  const dim = focus === 'sky'
  const alive = focus === 'survivors'
  const fade = { duration: still ? 0 : 1.2 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="很久以前的山谷和天空 A valley and sky long ago">
      <rect width="640" height="420" fill="#9FD3F0" />
      <motion.circle cx="540" cy="80" r="40" fill="#FFD25A" animate={{ opacity: dim ? 0.35 : 1 }} transition={fade} />
      {rock && (
        <motion.g initial={{ x: still ? 300 : 0, y: still ? 150 : 0, opacity: still ? 1 : 0 }}
          animate={{ x: 300, y: 150, opacity: 1 }} transition={{ duration: still ? 0 : 3, ease: 'easeIn' }}>
          <path d="M60 60L20 30M64 54L30 18M56 66L18 48" stroke="#FFB020" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
          <circle cx="70" cy="66" r="14" fill="#7A5A3A" />
          <circle cx="66" cy="62" r="4" fill="#5E4329" />
        </motion.g>
      )}
      {rock && (
        <motion.ellipse cx="400" cy="250" rx="80" ry="24" fill="#FFC94D"
          initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} transition={{ duration: still ? 0 : 1, delay: still ? 0 : 2.8 }} />
      )}
      <path d="M0 260c80-40 160-50 240-20s140 20 220-10s140-10 180 10v180H0z" fill="#8DBF6A" />
      <path d="M0 330c160-20 320-20 640 0v90H0z" fill="#6FA64B" />
      {TREES.map(([x, y]) => (
        <motion.g key={x} style={{ originY: 1 }} animate={{ scaleY: dim ? 0.8 : 1 }} transition={fade}>
          <rect x={x - 5} y={y} width="10" height="40" fill="#7A5A3A" />
          <path d={`M${x} ${y - 50}c-30 20-34 46-20 56h40c14-10 10-36-20-56z`} fill={dim ? '#8A9A6A' : '#3E8A3A'} />
        </motion.g>
      ))}
      {alive && SHOOTS.map((x, i) => (
        <motion.path key={x} d={`M${x} 372v-26M${x} 356c-8-4-14-4-18 0M${x} 352c8-4 14-4 18 0`} stroke="#2F7A2C" strokeWidth="5" strokeLinecap="round" fill="none"
          initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: still ? 0 : 0.8, delay: still ? 0 : i * 0.2 }} />
      ))}
      <motion.rect width="640" height="420" fill="#6E6A66" pointerEvents="none"
        initial={false} animate={{ opacity: dim ? 0.45 : 0 }} transition={fade} />
      {dim && SOOT.map(([x, y], i) => (
        <motion.circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#4A4642"
          initial={{ opacity: still ? 0.7 : 0 }} animate={still ? { opacity: 0.7 } : { opacity: 0.7, x: [0, 20, 0] }}
          transition={still ? { duration: 0 } : { duration: 4, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }} />
      ))}
      {alive && (
        <motion.g initial={{ x: still ? 0 : -200 }} animate={still ? { x: 0 } : { x: [-200, 700] }}
          transition={still ? { duration: 0 } : { duration: 8, repeat: Infinity, ease: 'linear' }}>
          {BIRDS.map(([dx, dy]) => (
            <path key={`${dx}-${dy}`} d={`M${250 + dx} ${150 + dy}q12-14 24 0q12-14 24 0`} stroke="#2B3A4A" strokeWidth="5" strokeLinecap="round" fill="none" />
          ))}
        </motion.g>
      )}
      {rock && <text x="320" y="40" textAnchor="middle" className="label dark">小行星 Asteroid</text>}
      {dim && <text x="320" y="40" textAnchor="middle" className="label">陽光變少 Less sunlight</text>}
      {alive && <text x="320" y="40" textAnchor="middle" className="label dark">鳥類活了下來 Birds survived</text>}
    </svg>
  )
}

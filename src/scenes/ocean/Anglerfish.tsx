import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// An anglerfish in the dark deep sea. `lure` makes its glowing lure pulse and a small fish come close,
// `dark` shows a depth gauge down to the midnight zone, and `mouth` opens its big toothy mouth.

export default function Anglerfish({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const loop = (d: number) => (still ? { duration: 0 } : { duration: d, repeat: Infinity, ease: 'easeInOut' as const })
  const open = focus === 'mouth'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="鮟鱇魚在黑暗的深海 An anglerfish in the dark deep sea">
      <rect width="640" height="420" fill="#060E1F" />
      {[[60, 60], [140, 300], [560, 80], [600, 340], [90, 380], [470, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.5" fill="#7FF3FF" opacity="0.5" />)}
      <motion.g animate={still ? { y: 0 } : { y: [0, -10, 0] }} transition={loop(5)}>
        <g transform="translate(10 60)">
        <path d="M150 230l-60-50v110z" fill="#2B2F3A" />
        <ellipse cx="260" cy="230" rx="120" ry="96" fill="#343947" />
        <path d="M230 140q-20-80 90-110" stroke="#4A5062" strokeWidth="6" fill="none" />
        <motion.circle cx="322" cy="30" r={14} fill="#BFFFF7"
          animate={still ? { opacity: 1 } : { opacity: focus === 'lure' ? [0.6, 1, 0.6] : 0.9, scale: focus === 'lure' ? [1, 1.25, 1] : 1 }} transition={loop(1.6)} />
        <circle cx="322" cy="30" r={focus === 'lure' ? 48 : 30} fill="#BFFFF7" opacity="0.18" />
        <circle cx="320" cy="186" r="14" fill="#E8F0F2" /><circle cx="324" cy="186" r="7" fill="#111" />
        <motion.path fill="#11131A" initial={false}
          animate={{ d: open ? 'M300 236q60-30 92-18q-10 74-92 70z' : 'M300 246q60-6 92-10q-10 20-92 20z' }} transition={{ duration: still ? 0 : 0.6 }} />
        {Array.from({ length: 7 }, (_, i) => (
          <motion.path key={i} fill="#F4F7F8" initial={false}
            animate={{ d: open ? `M${306 + i * 12} ${232 - i * 2}l6 18l6-18z` : `M${306 + i * 12} 244l5 9l5-9z` }} transition={{ duration: still ? 0 : 0.6 }} />
        ))}
        </g>
      </motion.g>
      {focus === 'lure' && (
        <motion.g initial={{ x: 120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: still ? 0 : 1.8 }}>
          <path d="M430 96q20-14 40-6q8 6 0 12q-20 8-40-6zM430 96l-14-9v18z" fill="#8FA7B5" />
          <text x="490" y="50" textAnchor="middle" className="label">會發光的細菌 Glowing bacteria</text>
        </motion.g>
      )}
      {focus === 'dark' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.5 }}>
          <rect x="540" y="60" width="26" height="300" rx="6" fill="url(#ang-depth)" stroke="#FFFFFF" strokeWidth="3" />
          <defs><linearGradient id="ang-depth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5FB4FF" /><stop offset="0.3" stopColor="#1A3E7A" /><stop offset="1" stopColor="#000000" /></linearGradient></defs>
          <text x="530" y="80" textAnchor="end" className="label">海面 Surface</text>
          <text x="530" y="350" textAnchor="end" className="label">4,000 公尺 m</text>
        </motion.g>
      )}
      {open && <text x="320" y="404" textAnchor="middle" className="label">可以吞下大獵物 It can swallow big prey</text>}
    </svg>
  )
}

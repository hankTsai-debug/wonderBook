import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Mountains with Yushan in the middle, and two plates cut open underneath. `push` shows arrows
// pushing the plates together while the mountains rise once, `yushan` lights the main peak and puts
// a flag on it, and `cold` drops a thermometer and lets snow fall on the high peak.

const FLAKES = [[270, 70], [310, 50], [350, 80], [390, 60], [240, 110]]

export default function Mountains({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const push = focus === 'push'
  const yushan = focus === 'yushan'
  const cold = focus === 'cold'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="玉山和地底互相擠壓的板塊 Yushan and the plates pushing together under it">
      <rect width="640" height="420" fill="#BFE6F2" />
      {/* The mountains. They rise once when the plates push. */}
      <motion.g initial={false} animate={push && !still ? { y: [40, 0] } : { y: 0 }}
        transition={push && !still ? { duration: 2.4, ease: 'easeOut' } : { duration: 0 }}>
        <path d="M40 300L180 170L260 230L320 90L390 200L460 160L600 300z" fill="#5E8C4A" />
        <path d="M320 90L390 200L460 160L600 300H320z" fill="#4F7A3D" />
        {yushan && <path d="M260 230L320 90L390 200" stroke="#FFD76A" strokeWidth="8" strokeLinejoin="round" fill="none" />}
        {/* Snow on the main peak. */}
        <motion.path d="M320 90L296 146l12-6l12 10l12-10l14 6z" fill="#FFFFFF"
          animate={{ opacity: cold ? 1 : 0.7 }} transition={{ duration: still ? 0 : 0.6 }} />
        {yushan && (
          <motion.g initial={{ scaleY: still ? 1 : 0 }} animate={{ scaleY: 1 }} style={{ originY: 1 }}
            transition={{ duration: still ? 0 : 0.6 }}>
            <rect x="319" y="56" width="4" height="36" fill="#5A3A22" />
            <path d="M323 58h26l-6 9l6 9h-26z" fill="#E8503A" />
          </motion.g>
        )}
      </motion.g>
      {/* Ground and two plates, cut open. */}
      <rect y="292" width="640" height="14" fill="#7DB34F" />
      <rect y="306" width="320" height="114" fill="#8A6A4A" />
      <rect x="320" y="306" width="320" height="114" fill="#A9825C" />
      {push && [[90, 1], [550, -1]].map(([x, dir]) => (
        <motion.path key={x} d={`M${x} 350h${110 * dir}m${-16 * dir} -16l${16 * dir} 16l${-16 * dir} 16`}
          stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none"
          animate={still ? { x: 0 } : { x: [0, 12 * dir, 0] }}
          transition={still ? { duration: 0 } : { duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
      {/* A thermometer: the mercury drops when we talk about the cold. */}
      <rect x="578" y="60" width="24" height="170" rx="12" fill="#FFFFFF" stroke="#6D4C2F" strokeWidth="3" />
      <circle cx="590" cy="236" r="20" fill="#E8503A" stroke="#6D4C2F" strokeWidth="3" />
      <motion.rect x="584" width="12" fill="#E8503A" initial={false}
        animate={{ y: cold ? 190 : 100, height: cold ? 40 : 130 }} transition={{ duration: still ? 0 : 1.2 }} />
      {cold && FLAKES.map(([x, y], i) => (
        <motion.circle key={x} cx={x} r="5" fill="#FFFFFF" stroke="#9FC3D8" strokeWidth="1.5"
          initial={{ cy: y, opacity: 1 }}
          animate={still ? { cy: y + 30 } : { cy: [y, y + 70], opacity: [0, 1, 0] }}
          transition={still ? { duration: 0 } : { duration: 3, delay: i * 0.5, repeat: Infinity, ease: 'linear' }} />
      ))}
      {push && <text x={160} y={400} textAnchor="middle" className="label">板塊互相擠壓 Plates push</text>}
      {yushan && <text x={320} y={36} textAnchor="middle" className="label dark">玉山 3,952 公尺 Yushan 3,952 m</text>}
      {cold && <text x={150} y={40} textAnchor="middle" className="label dark">越高越冷 Higher is colder</text>}
    </svg>
  )
}

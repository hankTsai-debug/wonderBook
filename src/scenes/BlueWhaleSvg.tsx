import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from './types.ts'

// A blue whale swimming. `size` shows a bus beside it for scale, `mammal` makes it blow at the
// surface, as mammals breathe air, and `food` brings a cloud of krill.

const KRILL = [[40, 245], [58, 258], [74, 240], [50, 272], [88, 262], [30, 262], [68, 280]]

export default function BlueWhaleSvg({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const loop = (values: number[], duration: number) =>
    still ? { duration: 0 } : { duration, repeat: Infinity, ease: 'easeInOut' as const, times: values.map((_, i) => i / (values.length - 1)) }
  const up = focus === 'mammal'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="藍鯨在海裡游 A blue whale swimming">
      <rect width="640" height="420" fill="#1C7FB8" />
      <rect width="640" height="70" fill="#8FD0F5" />
      <path d="M0 395c60-14 120 14 180 0s120-14 180 0s120 14 180 0s80-6 100 0v25H0z" fill="#E9D7A8" />
      <motion.g animate={{ y: up ? -120 : 0 }} transition={{ type: 'spring', stiffness: 40, damping: 12 }}>
        <motion.g animate={still ? { x: 0 } : { x: [-40, 40, -40] }} transition={loop([0, 1, 2], 8)}>
          <path d="M120 230c20-60 140-80 240-40c40 16 60 30 80 20l40-30c-4 30-10 50-30 60c20 10 30 30 34 56l-44-22c-30 20-90 50-200 40c-80-6-140-30-120-84z" fill="#2E5E9E" />
          <path d="M140 266c60 30 180 34 260 0c-60 30-200 36-260 0z" fill="#CFE3F7" />
          <circle cx="180" cy="236" r="7" fill="#0E2140" />
          <circle cx="182" cy="233" r="2" fill="#FFFFFF" />
          {up && (
            <motion.path d="M210 188c-10-30-30-40-40-60M210 188c0-34 4-50 0-74M210 188c10-30 30-40 40-60"
              stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" fill="none"
              initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: [0, 1, 1, 0.6] }}
              transition={still ? { duration: 0 } : { duration: 1.2, repeat: Infinity, repeatDelay: 1 }} />
          )}
        </motion.g>
      </motion.g>
      {focus === 'size' && (
        <motion.g initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <rect x="420" y="330" width="150" height="46" rx="8" fill="#FFB020" />
          <rect x="432" y="338" width="26" height="16" rx="3" fill="#CFE3F7" />
          <rect x="466" y="338" width="26" height="16" rx="3" fill="#CFE3F7" />
          <rect x="500" y="338" width="26" height="16" rx="3" fill="#CFE3F7" />
          <circle cx="448" cy="378" r="9" fill="#33291F" />
          <circle cx="540" cy="378" r="9" fill="#33291F" />
          <text x="495" y="318" textAnchor="middle" className="label">公車 A bus</text>
        </motion.g>
      )}
      {focus === 'food' && KRILL.map(([x, y], i) => (
        <motion.ellipse key={i} cx={x} cy={y} rx="6" ry="3" fill="#FF8A7A"
          initial={{ opacity: 0 }} animate={still ? { opacity: 1 } : { opacity: 1, x: [0, -6, 0], y: [0, 4, 0] }}
          transition={still ? { duration: 0 } : { duration: 1.6, repeat: Infinity, delay: i * 0.15 }} />
      ))}
      {focus === 'food' && <text x="70" y="215" textAnchor="middle" className="label">磷蝦 Krill</text>}
    </svg>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// The Moon in a dark sky, with the Sun far off on the left. `light` sends sunlight across and
// shades the side that faces away, `craters` drops a space rock that leaves a new crater, and
// `astronaut` puts a hopping astronaut and a flag on top.

const M = { x: 350, y: 250, r: 130 }
const CRATERS = [[300, 200, 18], [390, 290, 24], [330, 320, 12], [420, 200, 14], [270, 280, 10], [370, 230, 8]]
const STARS = [[40, 230], [600, 40], [110, 380], [560, 390], [240, 30], [620, 250], [500, 130], [160, 150]]
const LABELS: Record<string, string> = {
  light: '太陽的光 Sunlight',
  craters: '坑洞 Craters',
  astronaut: '太空人 Astronaut',
}

export default function TheMoon({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="月亮和太陽 The Moon and the Sun">
      <rect width="640" height="420" fill="#0E1638" />
      {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.7} />)}
      <circle cx="575" cy="110" r="24" fill="#3FA0FF" />
      <path d="M560 100c8-8 20-6 22 4s-8 14-16 10s-10-8-6-14z" fill="#5BC06B" />
      <motion.circle cx="60" cy="80" r="36" fill="#FFB020"
        animate={{ scale: focus === 'light' ? 1.2 : 1 }} transition={{ duration: 0.8 }} />
      {focus === 'light' && [0, 1, 2].map((i) => (
        <motion.line key={i} x1="95" y1={90 + i * 14} x2={M.x - M.r + 10} y2={190 + i * 50}
          stroke="#FFE08A" strokeWidth="4" strokeLinecap="round" strokeDasharray="14 14"
          initial={{ opacity: 0 }}
          animate={still ? { opacity: 1 } : { opacity: 1, strokeDashoffset: [0, -56] }}
          transition={still ? { duration: 0 } : { duration: 1, repeat: Infinity, ease: 'linear' }} />
      ))}
      <motion.circle cx={M.x} cy={M.y} r={M.r + 18} fill="#FFFFFF"
        animate={{ opacity: focus === 'light' ? 0.14 : 0 }} transition={{ duration: 0.8 }} />
      <circle cx={M.x} cy={M.y} r={M.r} fill="#C9CBD3" />
      <path d="M260 230c20-30 60-36 80-14s-6 44-40 40s-50-6-40-26z" fill="#A7AAB5" />
      <path d="M370 300c20-16 54-12 60 6s-20 30-42 24s-30-18-18-30z" fill="#A7AAB5" />
      {CRATERS.map(([x, y, r]) => (
        <motion.circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#B3B6C0" stroke="#8E929E"
          animate={{ strokeWidth: focus === 'craters' ? 5 : 2, scale: focus === 'craters' ? 1.15 : 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }} />
      ))}
      {focus === 'craters' && (
        <>
          {!still && (
            <motion.g initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: -150, y: 150, opacity: [1, 1, 0] }}
              transition={{ duration: 1, ease: 'easeIn' }}>
              <path d="M600 60l40-30" stroke="#FFB020" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
              <circle cx="596" cy="64" r="9" fill="#8A6F5A" />
            </motion.g>
          )}
          <motion.circle cx="440" cy="218" r="16" fill="#9EA2AE" stroke="#6E7280" strokeWidth="4"
            initial={{ scale: still ? 1 : 0 }} animate={{ scale: 1 }}
            transition={still ? { duration: 0 } : { delay: 0.9, type: 'spring', stiffness: 260, damping: 10 }} />
        </>
      )}
      {/* The side that faces away from the Sun stays dark. */}
      <motion.path d={`M${M.x} ${M.y - M.r}a${M.r} ${M.r} 0 0 1 0 ${M.r * 2}z`} fill="#0E1638"
        animate={{ opacity: focus === 'light' ? 0.8 : 0 }} transition={{ duration: 0.8 }} />
      {focus === 'astronaut' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <line x1="398" y1="128" x2="398" y2="70" stroke="#E6E6E6" strokeWidth="4" />
          <rect x="400" y="70" width="40" height="26" fill="#FF6B5A" />
          <motion.g animate={still ? { y: 0 } : { y: [0, -30, 0] }}
            transition={still ? { duration: 0 } : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
            <rect x="330" y="92" width="10" height="22" rx="4" fill="#F2F2F2" />
            <rect x="346" y="92" width="10" height="22" rx="4" fill="#F2F2F2" />
            <rect x="326" y="66" width="34" height="32" rx="10" fill="#FFFFFF" />
            <rect x="318" y="70" width="10" height="20" rx="4" fill="#DADDE6" />
            <circle cx="343" cy="52" r="18" fill="#FFFFFF" />
            <ellipse cx="347" cy="52" rx="11" ry="9" fill="#2B3A67" />
            <ellipse cx="350" cy="49" rx="3" ry="2" fill="#9FB6FF" />
          </motion.g>
        </motion.g>
      )}
      {label && <text x="320" y="408" textAnchor="middle" className="label">{label}</text>}
    </svg>
  )
}

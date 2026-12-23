import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Two hands in the middle, a door with a handle at the top right and a sink with soap below it.
// `tiny` holds a magnifying glass over the hands, so the germs show only inside the lens. `spread` sends
// germs from a hand to the door handle and back. `wash` rubs the hands with bubbles while a 20-second ring fills.

const FINGERS = [0, 22, 44, 66]
const SPOTS = [[30, 70], [60, 95], [45, 120], [75, 60], [20, 105]]
const HOPS = [0, 1, 2]
const BUBBLES = [0, 1, 2, 3, 4, 5]

function Hand({ x, flip = false }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 150)${flip ? ' scale(-1 1) translate(-96 0)' : ''}`}>
      {FINGERS.map((f) => <rect key={f} x={f + 4} y="0" width="20" height="70" rx="10" fill="#F2B8A0" stroke="#D98C78" strokeWidth="2" />)}
      <rect x="0" y="45" width="96" height="105" rx="34" fill="#F2B8A0" stroke="#D98C78" strokeWidth="2" />
      <ellipse cx="104" cy="100" rx="14" ry="32" transform="rotate(-30 104 100)" fill="#F2B8A0" stroke="#D98C78" strokeWidth="2" />
    </g>
  )
}

function Germ({ x, y, r = 6 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#6BBF3A" stroke="#3E7F1C" strokeWidth={r / 4} />
      <circle cx={x - r / 3} cy={y - r / 4} r={r / 5} fill="#1E3A10" />
      <circle cx={x + r / 3} cy={y - r / 4} r={r / 5} fill="#1E3A10" />
    </g>
  )
}

export default function Germs({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const tiny = focus === 'tiny'
  const spread = focus === 'spread'
  const wash = focus === 'wash'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一雙沾了細菌的手和洗手台 A pair of hands with germs, and a sink">
      <rect width="640" height="420" fill="#2E4A6B" />
      {/* the door and its handle */}
      <rect x="470" y="20" width="150" height="200" rx="8" fill="#C98B4F" stroke="#8E5A2B" strokeWidth="4" />
      <circle cx="500" cy="130" r="12" fill={spread ? '#FFD23F' : '#E2C27A'} stroke="#8E5A2B" strokeWidth="3" />
      {/* the sink, the tap and the soap */}
      <path d="M440 300 H630 C630 360 590 390 535 390 C480 390 440 360 440 300z" fill="#E8F1F8" stroke="#A9C1D6" strokeWidth="4" />
      <path d="M520 300 V250 H560" stroke="#A9C1D6" strokeWidth="12" fill="none" strokeLinecap="round" />
      <rect x="590" y="272" width="34" height="26" rx="8" fill={wash ? '#FF9EC4' : '#F6C1D6'} />
      {wash && (
        <motion.rect x="555" y="258" width="8" height="40" rx="4" fill="#7FC8F8" initial={{ opacity: 0.4 }}
          animate={still ? { opacity: 1 } : { opacity: [0.4, 1, 0.4] }} transition={loop(1)} />
      )}

      {/* the two hands; they rub together while washing */}
      <motion.g initial={{ x: 0 }} animate={wash && !still ? { x: [0, 14, 0] } : { x: 0 }} transition={loop(0.7)}>
        <Hand x={60} />
      </motion.g>
      <motion.g initial={{ x: 0 }} animate={wash && !still ? { x: [0, -14, 0] } : { x: 0 }} transition={loop(0.7)}>
        <Hand x={250} flip />
      </motion.g>

      {spread && SPOTS.map(([gx, gy], i) => <Germ key={i} x={60 + gx} y={150 + gy} r={5} />)}
      {spread && HOPS.map((i) => (
        <motion.g key={i} initial={{ x: 0, y: 0 }} transition={loop(3, i * 0.9)}
          animate={still ? { x: 380, y: -100 } : { x: [0, 200, 380, 380], y: [0, -120, -100, -100], opacity: [1, 1, 1, 0] }}>
          <Germ x={120} y={230} r={6} />
        </motion.g>
      ))}

      {tiny && (
        <motion.g initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, 120, 0] }} transition={loop(5)}>
          <circle cx="140" cy="230" r="62" fill="#FFFFFF" fillOpacity="0.25" stroke="#FFD23F" strokeWidth="10" />
          <line x1="184" y1="274" x2="230" y2="330" stroke="#FFD23F" strokeWidth="16" strokeLinecap="round" />
          <Germ x={115} y={210} r={14} />
          <Germ x={160} y={240} r={12} />
          <Germ x={125} y={260} r={10} />
        </motion.g>
      )}

      {wash && BUBBLES.map((i) => (
        <motion.circle key={i} r={7 + (i % 3) * 4} fill="#FFFFFF" fillOpacity="0.35" stroke="#FFFFFF" strokeWidth="2"
          initial={{ cx: 110 + i * 38, cy: 300, opacity: 0 }}
          animate={still ? { cy: 130, opacity: 1 } : { cy: [300, 110], opacity: [0, 1, 0] }} transition={loop(2.4, i * 0.35)} />
      ))}
      {wash && (
        <g>
          <circle cx="400" cy="70" r="40" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="10" />
          <motion.circle cx="400" cy="70" r="40" fill="none" stroke="#FFD23F" strokeWidth="10" transform="rotate(-90 400 70)"
            initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={still ? { duration: 0 } : { duration: 20, repeat: Infinity, ease: 'linear' }} />
          <text x="400" y="78" textAnchor="middle" className="label">20 秒</text>
        </g>
      )}

      {tiny && <text x="30" y="395" className="label">細菌小到看不見 Germs are too small to see</text>}
      {spread && <text x="30" y="395" className="label">細菌跟著手跑 Germs ride on hands</text>}
      {wash && <text x="30" y="395" className="label">肥皂搓 20 秒 Scrub with soap for 20 s</text>}
    </svg>
  )
}

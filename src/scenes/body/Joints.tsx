import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Left: a knee from the side, where the thigh bone meets the shin bone. Right: a shoulder, where the
// round top of the arm bone sits in a cup. `meet` rings both places where bones meet, `kinds` bends
// the knee one way like a door and swings the arm up and down in its socket, and `cushion` shows the blue
// cartilage pads squeezing and the green ligament straps that hold the bones together.
// Each moving part has an unfilled circle centred on its joint, so its box centre is the pivot.

const BONE = '#F4EBD8'
const EDGE = '#D8C7A4'

export default function Joints({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const meet = focus === 'meet'
  const kinds = focus === 'kinds'
  const cushion = focus === 'cushion'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  const pivot = { originX: 0.5, originY: 0.5 }
  const pad = cushion ? '#7FD3FF' : '#CFEAF7'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="膝蓋和肩膀的關節 The joints in a knee and a shoulder">
      <rect width="640" height="420" fill="#2E4A6B" />

      {/* knee: thigh bone above, shin bone below, pivoting at (180,214) */}
      <rect x="160" y="40" width="40" height="160" rx="18" fill={BONE} stroke={EDGE} strokeWidth="3" />
      <rect x="150" y="186" width="60" height="12" rx="6" fill={pad} />
      <motion.g style={pivot} initial={{ rotate: 0 }} transition={loop(2.4)}
        animate={kinds ? (still ? { rotate: 50 } : { rotate: [0, 70, 70, 0] }) : { rotate: 0 }}>
        <circle cx="180" cy="214" r="180" fill="none" />
        <motion.rect x="150" y="204" width="60" height="12" rx="6" fill={pad} initial={{ scaleY: 1 }}
          animate={cushion && !still ? { scaleY: [1, 0.6, 1] } : { scaleY: 1 }} transition={loop(1.2)} />
        <rect x="162" y="218" width="36" height="170" rx="16" fill={BONE} stroke={EDGE} strokeWidth="3" />
      </motion.g>
      {cushion && [148, 206].map((x) => <rect key={x} x={x} y="176" width="8" height="56" rx="4" fill="#5FBF5A" />)}

      {/* shoulder: a cup on the shoulder blade, and the arm bone's ball turning in it at (450,200) */}
      <path d="M470 120 C420 130 404 170 410 200 C404 230 420 270 470 280 L520 280 L520 120z" fill={BONE} stroke={EDGE} strokeWidth="3" />
      <path d="M450 162 A38 38 0 0 1 450 238" stroke={pad} strokeWidth={cushion ? 10 : 6} fill="none" strokeLinecap="round" />
      <motion.g style={pivot} initial={{ rotate: 0 }} transition={loop(4)}
        animate={kinds ? (still ? { rotate: 40 } : { rotate: [0, 60, 0, -60, 0] }) : { rotate: 0 }}>
        <circle cx="450" cy="200" r="170" fill="none" />
        <rect x="300" y="184" width="150" height="32" rx="16" fill={BONE} stroke={EDGE} strokeWidth="3" />
        <circle cx="450" cy="200" r="30" fill={BONE} stroke={EDGE} strokeWidth="3" />
      </motion.g>
      {cushion && [150, 250].map((y) => <rect key={y} x="420" y={y} width="56" height="8" rx="4" fill="#5FBF5A" transform={`rotate(${y < 200 ? -30 : 30} 448 ${y + 4})`} />)}

      {meet && [[180, 208], [450, 200]].map(([cx, cy], i) => (
        <motion.circle key={i} cx={cx} cy={cy} r="44" fill="none" stroke="#FFD23F" strokeWidth="6"
          initial={{ opacity: 1, scale: 1 }} animate={still ? { opacity: 1 } : { opacity: [1, 0.3, 1], scale: [1, 1.2, 1] }} transition={loop(1.6, i * 0.4)} />
      ))}

      <text x="236" y="80" className="label">膝蓋 Knee</text>
      <text x="470" y="320" className="label">肩膀 Shoulder</text>
      {meet && <text x="40" y="404" className="label">骨頭相接的地方 Where bones meet</text>}
      {kinds && (
        <>
          <text x="236" y="250" className="label">像門 Hinge</text>
          <text x="330" y="370" className="label">球窩 Ball and socket</text>
        </>
      )}
      {cushion && (
        <>
          <text x="236" y="150" className="label">軟骨 Cartilage</text>
          <path d="M232 146 L212 186" stroke="#FFFFFF" strokeWidth="3" />
          <text x="236" y="250" className="label">韌帶 Ligament</text>
          <path d="M232 244 L214 232" stroke="#FFFFFF" strokeWidth="3" />
        </>
      )}
    </svg>
  )
}

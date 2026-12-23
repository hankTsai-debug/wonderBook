import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Left: a big fingertip with its ridges. `ridges` moves a magnifying glass over it and shows the three
// main patterns (loop, whorl, arch), `unique` puts a twin's fingertip beside it with a different
// pattern, and `before` shows a baby asleep in a soft bubble while the ridges draw themselves in.

const RINGS = [14, 28, 42, 56, 70]
const LINE = '#C9765F'

const whorl = (cx: number, cy: number, k: number) => RINGS.map((r) => (
  <ellipse key={r} cx={cx} cy={cy} rx={r * k} ry={r * k * 1.25} fill="none" stroke={LINE} strokeWidth="4" />
))
const loopPattern = (cx: number, cy: number, k: number) => [8, 18, 28, 38].map((d) => (
  <path key={d} d={`M${cx - d * k} ${cy + 40 * k} V${cy} A${d * k} ${d * k} 0 0 1 ${cx + d * k} ${cy} V${cy + 40 * k}`} fill="none" stroke={LINE} strokeWidth="4" />
))
const arch = (cx: number, cy: number, k: number) => [0, 12, 24, 36].map((d) => (
  <path key={d} d={`M${cx - 44 * k} ${cy + d * k} Q${cx} ${cy - 40 * k + d * k} ${cx + 44 * k} ${cy + d * k}`} fill="none" stroke={LINE} strokeWidth="4" />
))

const PATTERNS = [
  { draw: loopPattern, x: 360, zh: '箕形', en: 'Loop' },
  { draw: whorl, x: 460, zh: '斗形', en: 'Whorl' },
  { draw: arch, x: 560, zh: '弧形', en: 'Arch' },
]

export default function Fingerprints({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const ridges = focus === 'ridges'
  const unique = focus === 'unique'
  const before = focus === 'before'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="放大鏡下的指紋 Fingerprints under a magnifying glass">
      <rect width="640" height="420" fill="#2E4A6B" />

      {/* the big fingertip: a whorl, drawn in line by line while `before` */}
      <rect x="70" y="90" width="200" height="340" rx="100" fill="#F2B8A0" />
      {before ? RINGS.map((r, i) => (
        <motion.ellipse key={r} cx="170" cy="200" rx={r} ry={r * 1.25} fill="none" stroke={LINE} strokeWidth="4"
          initial={{ pathLength: 0 }} animate={still ? { pathLength: 1 } : { pathLength: [0, 1, 1] }} transition={loop(3, i * 0.3)} />
      )) : whorl(170, 200, 1)}

      {ridges && (
        <>
          <motion.g initial={{ x: 0, y: 0 }} animate={still ? { x: 0 } : { x: [0, 30, -20, 0], y: [0, 24, 30, 0] }} transition={loop(4)}>
            <circle cx="170" cy="190" r="62" fill="#FFFFFF" fillOpacity="0.25" stroke="#FFFFFF" strokeWidth="8" />
            <line x1="214" y1="234" x2="262" y2="282" stroke="#8A5A2B" strokeWidth="16" strokeLinecap="round" />
          </motion.g>
          {PATTERNS.map(({ draw, x, zh, en }, i) => (
            <motion.g key={en} initial={{ opacity: 1 }} animate={still ? { opacity: 1 } : { opacity: [0.5, 1, 0.5] }} transition={loop(3, i)}>
              <rect x={x - 46} y="90" width="92" height="120" rx="14" fill="#F2B8A0" />
              {draw(x, 140, 0.55)}
              <text x={x} y="240" textAnchor="middle" className="label">{zh}</text>
              <text x={x} y="266" textAnchor="middle" className="label">{en}</text>
            </motion.g>
          ))}
        </>
      )}

      {unique && (
        <>
          <rect x="370" y="90" width="200" height="340" rx="100" fill="#E8A486" />
          {loopPattern(470, 180, 1.4)}
          <motion.text x="296" y="230" fontSize="64" fontWeight="900" fill="#FFD23F" initial={{ scale: 1 }} style={{ originX: 0.5, originY: 0.5 }}
            animate={still ? { scale: 1 } : { scale: [1, 1.3, 1] }} transition={loop(1.4)}>≠</motion.text>
          <text x="300" y="60" className="label">雙胞胎也不一樣 Even twins differ</text>
        </>
      )}

      {before && (
        <>
          <motion.circle cx="470" cy="210" r="120" fill="#FBE0E7" stroke="#FFFFFF" strokeWidth="5" initial={{ scale: 1 }}
            style={{ originX: 0.5, originY: 0.5 }} animate={still ? { scale: 1 } : { scale: [1, 1.03, 1] }} transition={loop(3)} />
          <ellipse cx="490" cy="240" rx="58" ry="44" fill="#F2B8A0" />
          <circle cx="430" cy="190" r="38" fill="#F2B8A0" />
          <path d="M414 192 q6 6 12 0 M438 192 q6 6 12 0" stroke="#4a2f00" strokeWidth="3" fill="none" />
          <circle cx="450" cy="236" r="12" fill="#E8A486" />
          <text x="360" y="380" className="label">出生前就有 Before birth</text>
        </>
      )}
    </svg>
  )
}

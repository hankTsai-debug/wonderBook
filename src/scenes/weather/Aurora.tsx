import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Space on the left, the night sky near a pole on the right. `magnet` draws Earth's magnetic field
// lines, `particles` sends tiny particles from the Sun along those lines to the North and South
// Poles, and `glow` lights rings at both poles and a green, red and purple curtain in the night sky.
// With reduced motion every part sits still where it would end up.

const EX = 270
const EY = 200
const R = 56
const LABELS: Record<string, string> = {
  magnet: '磁場 Magnetic field',
  particles: '太陽來的粒子 Particles from the Sun',
  glow: '空氣在發光 The air glows',
}
const STARS = [[150, 40], [220, 70], [360, 40], [400, 110], [130, 330], [380, 330], [330, 360], [200, 360], [480, 60], [590, 80], [530, 46]]
// A field line leaves the North Pole, bulges out and comes back in at the South Pole.
const fieldLine = (w: number, side: 1 | -1) =>
  `M${EX} ${EY - R}C${EX + side * w} ${EY - R - w * 0.9} ${EX + side * w} ${EY + R + w * 0.9} ${EX} ${EY + R}`
const WIDTHS = [70, 110, 150]
// Each particle flies from the Sun to the field lines, then slides along them to a pole.
const PARTICLES = [
  { cx: [96, 150, 200, 252, EX], cy: [176, 160, 110, 120, EY - R] },
  { cx: [96, 150, 200, 252, EX], cy: [224, 240, 290, 280, EY + R] },
  { cx: [90, 140, 180, 240, EX], cy: [150, 120, 80, 104, EY - R] },
  { cx: [90, 140, 180, 240, EX], cy: [250, 280, 320, 296, EY + R] },
]

export default function Aurora({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const magnet = focus === 'magnet'
  const particles = focus === 'particles'
  const glow = focus === 'glow'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太陽、有磁場的地球、南北極的光圈，和夜空裡的極光 The Sun, Earth with its magnetic field, glowing rings at the poles, and an aurora in the night sky">
      <defs>
        <linearGradient id="aurora-curtain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E0526A" stopOpacity="0.2" />
          <stop offset="0.3" stopColor="#E0526A" />
          <stop offset="0.45" stopColor="#4BE08A" />
          <stop offset="0.85" stopColor="#4BE08A" />
          <stop offset="1" stopColor="#A066E0" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="#0E1640" />
      {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.75} />)}

      {/* The Sun, at the left edge. */}
      <circle cx={0} cy={EY} r={100} fill="#FFE9A8" />
      <circle cx={0} cy={EY} r={86} fill="#FFC23C" />

      {/* Earth's magnetic field lines. */}
      {WIDTHS.flatMap((w) => [1, -1].map((side) => (
        <motion.path key={`${w}${side}`} d={fieldLine(w, side as 1 | -1)} fill="none" stroke="#7FB2FF" strokeWidth="3"
          strokeDasharray={magnet ? undefined : '6 8'}
          initial={false}
          animate={magnet ? { opacity: 1, pathLength: still ? 1 : [0, 1] } : { opacity: 0.35, pathLength: 1 }}
          transition={magnet && !still ? { duration: 1.6, delay: w / 200 } : { duration: still ? 0 : 0.4 }} />
      )))}

      {/* Earth. */}
      <circle cx={EX} cy={EY} r={R} fill="#2F7BD8" />
      <path d={`M${EX - 30} ${EY - 30}c18-10 34-4 40 8s-6 22-20 20s-30-14-20-28z`} fill="#4CB050" />
      <path d={`M${EX + 4} ${EY + 12}c16-4 30 6 26 20s-20 16-30 6s-8-22 4-26z`} fill="#4CB050" />
      <ellipse cx={EX} cy={EY - R + 4} rx={22} ry={8} fill="#F2F6FF" />
      <ellipse cx={EX} cy={EY + R - 4} rx={22} ry={8} fill="#F2F6FF" />

      {/* Rings of light round both poles. */}
      {[EY - R, EY + R].map((y) => (
        <motion.ellipse key={y} cx={EX} cy={y} rx={30} ry={9} fill="none" stroke="#4BE08A" strokeWidth="5"
          animate={!glow ? { opacity: 0.25 } : still ? { opacity: 1 } : { opacity: [0.5, 1, 0.5] }}
          transition={glow && !still ? { duration: 1.6, repeat: Infinity } : { duration: still ? 0 : 0.4 }} />
      ))}

      {/* Tiny particles from the Sun. */}
      {PARTICLES.map((p, i) => (
        <motion.circle key={i} r={6} fill="#FFE27A"
          initial={false}
          animate={!particles ? { cx: p.cx[0], cy: p.cy[0], opacity: 0.4 } : still ? { cx: p.cx[3], cy: p.cy[3], opacity: 1 } : { cx: p.cx, cy: p.cy, opacity: [0, 1, 1, 1, 0] }}
          transition={particles && !still ? { duration: 2.6, delay: i * 0.5, repeat: Infinity, ease: 'linear' } : { duration: still ? 0 : 0.4 }} />
      ))}

      {/* The night sky near a pole, where the air glows. */}
      <motion.rect x={444} y={30} width={180} height={330} rx={20} fill="#081030"
        stroke="#FFD24A" animate={{ strokeWidth: glow ? 6 : 0 }} transition={{ duration: still ? 0 : 0.5 }} />
      <motion.path d="M466 100c26-22 44 16 70-6s44 14 62-8v150c-20 14-38-14-62 4s-44-18-70 0z" fill="url(#aurora-curtain)"
        style={{ transformOrigin: '534px 240px' }}
        animate={!glow ? { opacity: 0.35, skewX: 0 } : still ? { opacity: 1, skewX: 0 } : { opacity: [0.75, 1, 0.75], skewX: [-3, 3, -3] }}
        transition={glow && !still ? { duration: 4, repeat: Infinity, ease: 'easeInOut' } : { duration: still ? 0 : 0.4 }} />
      <path d="M444 300c40-16 90-20 180-8v48a20 20 0 0 1-20 20H464a20 20 0 0 1-20-20z" fill="#DCE6F2" />
      {[478, 504, 588].map((x) => (
        <path key={x} d={`M${x} 304l-12 26h24z M${x} 290l-10 22h20z`} fill="#1F4A3A" />
      ))}

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A comet and the Sun in a dark sky. `snowball` shows a close-up of the comet's lumpy core of ice,
// dust and rock, `tail` brings the comet near the Sun and grows two tails that point away from the
// Sun, and `halley` sends Halley's Comet around its long oval path. Nothing moves on its own when
// the device asks for reduced motion. Not to scale.

const SUN = { x: 110, y: 200, r: 38 }
const SKY = [[40, 40], [210, 30], [330, 60], [470, 30], [600, 50], [560, 160], [30, 300], [250, 330], [420, 350], [610, 320]]
// A lumpy ball: a radius for every 30 degrees.
const LUMPS = [1, 0.9, 1.05, 0.95, 1.08, 0.88, 1, 0.93, 1.06, 0.9, 1.02, 0.94]
const ORBIT = { cx: 350, cy: 200, rx: 250, ry: 80 }
const LABELS: Record<string, string> = {
  snowball: '冰、灰塵和岩石 Ice, dust and rock',
  tail: '尾巴背對太陽 The tail points away from the Sun',
  halley: '哈雷彗星：大約 76 年一圈 Halley’s Comet: about 76 years',
}

// Smooth: each point is a control point, and the curve passes through the middle of each side.
const lumpy = (cx: number, cy: number, r: number) => {
  const pts = LUMPS.map((k, i) => {
    const a = (i * 30 * Math.PI) / 180
    return [cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k * 0.85]
  })
  const mid = (i: number) => {
    const [a, b] = [pts[i % pts.length], pts[(i + 1) % pts.length]]
    return `${((a[0] + b[0]) / 2).toFixed(1)},${((a[1] + b[1]) / 2).toFixed(1)}`
  }
  return `M${mid(0)} ` + pts.map((_, i) => {
    const p = pts[(i + 1) % pts.length]
    return `Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${mid(i + 1)}`
  }).join(' ') + ' Z'
}

// Points round the oval, starting at the far right end, for Halley's trip.
const TRIP = Array.from({ length: 25 }, (_, i) => {
  const a = (i / 24) * 2 * Math.PI
  return [ORBIT.cx + Math.cos(a) * ORBIT.rx, ORBIT.cy - Math.sin(a) * ORBIT.ry]
})

export default function Comets({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  const near = focus === 'tail'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="彗星和太陽 A comet and the Sun">
      <defs>
        <radialGradient id="comet-glow">
          <stop offset="0.5" stopColor="#FFB020" stopOpacity="0.7" />
          <stop offset="1" stopColor="#FFB020" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="comet-ion" x1="0" x2="1">
          <stop offset="0" stopColor="#9FD6FF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#7FC8FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="comet-dust" x1="0" x2="1">
          <stop offset="0" stopColor="#FFF1B8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFF1B8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="#0B1233" />
      {SKY.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.7} />)}

      {focus === 'halley' && (
        <g>
          <ellipse cx={ORBIT.cx} cy={ORBIT.cy} rx={ORBIT.rx} ry={ORBIT.ry} fill="none"
            stroke="#9FB4FF" strokeWidth="2" strokeDasharray="6 8" />
          <circle cx={SUN.x} cy={SUN.y} r="70" fill="none" stroke="#4DB36A" strokeWidth="1.5" opacity="0.6" />
          <circle cx={SUN.x + 49} cy={SUN.y - 49} r="7" fill="#2F7FD8" />
          <text x={SUN.x + 49} y={SUN.y - 64} textAnchor="middle" fill="#FFFFFF" fontSize="14">地球 Earth</text>
          <text x="610" y="70" textAnchor="end" fill="#FFFFFF" fontSize="20">上次 Last: 1986</text>
          <text x="610" y="98" textAnchor="end" fill="#FFE08A" fontSize="20">下次 Next: 2061</text>
          <motion.g
            initial={{ x: TRIP[0][0], y: TRIP[0][1] }}
            animate={still ? { x: TRIP[3][0], y: TRIP[3][1] } : { x: TRIP.map((p) => p[0]), y: TRIP.map((p) => p[1]) }}
            transition={still ? { duration: 0 } : { duration: 10, repeat: Infinity, ease: 'linear' }}>
            <circle r="16" fill="#BFE3FF" opacity="0.35" />
            <circle r="8" fill="#E8F4FF" />
          </motion.g>
        </g>
      )}

      <motion.circle cx={SUN.x} cy={SUN.y} r={SUN.r + 30} fill="url(#comet-glow)"
        animate={{ opacity: near ? 1 : 0.6, scale: near && !still ? [1, 1.12, 1] : 1 }}
        transition={near && !still ? { duration: 1.6, repeat: Infinity } : { duration: 0.6 }} />
      <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="#FFB020" />
      <text x={SUN.x} y={SUN.y + 6} textAnchor="middle" fill="#5A3A00" fontSize="16">太陽 Sun</text>

      {near && (
        <g>
          {/* The ion tail points straight away from the Sun; the dust tail curves a little. */}
          <motion.path d="M300,200 L610,180 L610,220 Z" fill="url(#comet-ion)"
            style={{ transformOrigin: '300px 200px' }}
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: still ? 0 : 1.6 }} />
          <motion.path d="M300,200 Q470,215 600,280 L585,300 Q450,240 300,208 Z" fill="url(#comet-dust)"
            style={{ transformOrigin: '300px 200px' }}
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: still ? 0 : 1.8 }} />
          <motion.circle cx="300" cy="200" r="26" fill="#BFE3FF"
            animate={still ? { opacity: 0.45 } : { opacity: [0.3, 0.6, 0.3] }}
            transition={still ? { duration: 0 } : { duration: 1.4, repeat: Infinity }} />
          <circle cx="300" cy="200" r="10" fill="#E8F4FF" />
          <text x="470" y="160" textAnchor="middle" fill="#FFFFFF" fontSize="16">尾巴 Tail →</text>
        </g>
      )}

      {focus === 'snowball' && (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
          style={{ transformOrigin: '390px 190px' }} transition={{ duration: still ? 0 : 0.6 }}>
          <path d={lumpy(390, 190, 120)} fill="#6E6A66" />
          {[[340, 150, 26], [430, 220, 30], [405, 125, 18], [330, 235, 16]].map(([x, y, r]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#EAF6FF" />
          ))}
          {[[370, 180], [455, 160], [300, 200], [390, 260], [470, 250], [355, 110]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#3B3632" />
          ))}
          {[[455, 175, 14], [365, 230, 12]].map(([x, y, r]) => (
            <path key={`${x}-${y}`} d={lumpy(x, y, r)} fill="#4A4440" />
          ))}
          <text x="230" y="110" textAnchor="end" fill="#FFFFFF" fontSize="18">冰 Ice</text>
          <line x1="236" y1="106" x2="318" y2="142" stroke="#FFFFFF" strokeWidth="2" />
          <text x="532" y="120" fill="#FFFFFF" fontSize="18">岩石 Rock</text>
          <line x1="530" y1="126" x2="470" y2="168" stroke="#FFFFFF" strokeWidth="2" />
          <text x="532" y="300" fill="#FFFFFF" fontSize="18">灰塵 Dust</text>
          <line x1="530" y1="292" x2="476" y2="256" stroke="#FFFFFF" strokeWidth="2" />
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}

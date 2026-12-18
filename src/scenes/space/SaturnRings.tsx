import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Saturn and its rings in a dark sky. `ice` opens a magnifier on the rings that shows chunks of ice
// and rock next to a small house, `thin` tips the rings until they are seen edge-on, and `others`
// brings in Jupiter, Uranus and Neptune with their faint rings.

const S = { x: 320, y: 190, r: 70 }
const RINGS = [
  { rx: 118, ry: 30, w: 10, color: '#C9B48A' },
  { rx: 140, ry: 36, w: 16, color: '#E3D3AE' },
  { rx: 168, ry: 43, w: 14, color: '#D8C49A' },
]
const STARS = [[40, 40], [600, 60], [110, 320], [560, 340], [240, 30], [620, 220], [470, 40], [160, 140], [30, 250]]
// Chunks inside the magnifier: x, y, size.
const CHUNKS = [[488, 70, 5], [508, 104, 9], [536, 74, 4], [556, 116, 7], [522, 132, 3], [470, 112, 3], [548, 92, 3]]
const OTHERS = [
  { name: '木星 Jupiter', x: 80, y: 300, r: 32, fill: '#D9A877', ring: '#8A7C6A', tilt: 0 },
  { name: '天王星 Uranus', x: 560, y: 120, r: 24, fill: '#9FDCE0', ring: '#6E8B9A', tilt: 80 },
  { name: '海王星 Neptune', x: 560, y: 300, r: 24, fill: '#4A78E0', ring: '#6E7FA8', tilt: 0 },
]
const LABELS: Record<string, string> = {
  ice: '冰塊和石頭 Ice and rock',
  thin: '很寬、很薄 Wide but thin',
  others: '也有光環的行星 Other ringed planets',
}

function Rings() {
  return (
    <>
      {RINGS.map((r) => (
        <ellipse key={r.rx} cx={S.x} cy={S.y} rx={r.rx} ry={r.ry} fill="none" stroke={r.color} strokeWidth={r.w} />
      ))}
    </>
  )
}

export default function SaturnRings({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  const flat = focus === 'thin' ? 0.06 : 1
  const ringMotion = { animate: { scaleY: flat }, transition: still ? { duration: 0 } : { duration: 1.4, ease: 'easeInOut' as const } }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="土星和它的光環 Saturn and its rings">
      <defs>
        <clipPath id="saturn-front">
          <rect x="0" y={S.y} width="640" height="230" />
        </clipPath>
      </defs>
      <rect width="640" height="420" fill="#0E1638" />
      {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.7} />)}
      {/* The back half of the rings, then the planet, then the front half over it. */}
      <motion.g {...ringMotion}><Rings /></motion.g>
      <circle cx={S.x} cy={S.y} r={S.r} fill="#E8C77E" />
      <path d={`M${S.x - 66} ${S.y - 22}h132`} stroke="#D3A85E" strokeWidth="10" />
      <path d={`M${S.x - 68} ${S.y + 14}h136`} stroke="#D3A85E" strokeWidth="8" />
      <path d={`M${S.x - 50} ${S.y + 46}h100`} stroke="#C99A52" strokeWidth="8" />
      <g clipPath="url(#saturn-front)">
        <motion.g {...ringMotion}><Rings /></motion.g>
      </g>
      {focus === 'thin' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: still ? 0 : 1.2, duration: 0.6 }}>
          <path d={`M${S.x - 175} ${S.y + 100}h350`} stroke="#FFE08A" strokeWidth="4" />
          <path d={`M${S.x - 175} ${S.y + 90}v20M${S.x + 175} ${S.y + 90}v20`} stroke="#FFE08A" strokeWidth="4" />
          <text x={S.x} y={S.y + 132} textAnchor="middle" fill="#FFE08A" fontSize="18" fontWeight="800">很寬 Very wide</text>
          <path d={`M${S.x + 182} ${S.y - 30}l-10 24`} stroke="#FFE08A" strokeWidth="3" />
          <text x={S.x + 186} y={S.y - 38} fill="#FFE08A" fontSize="18" fontWeight="800">薄薄的 Thin</text>
        </motion.g>
      )}
      {focus === 'ice' && (
        <motion.g initial={{ opacity: 0, scale: still ? 1 : 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
          <path d={`M${S.x + 150} ${S.y + 20}L466 140`} stroke="#FFFFFF" strokeWidth="3" strokeDasharray="6 6" />
          <circle cx="515" cy="100" r="72" fill="#1B2550" stroke="#FFFFFF" strokeWidth="5" />
          {/* A small house, for size. */}
          <path d="M486 150v-22l14-12 14 12v22z" fill="#FF8A5B" />
          <rect x="496" y="138" width="8" height="12" fill="#7A3B22" />
          {CHUNKS.map(([x, y, s], i) => (
            <motion.circle key={i} cx={x} cy={y} r={s} fill={i % 3 === 2 ? '#B8A58A' : '#E8F4FF'}
              animate={still ? { x: 0 } : { x: [0, 6, 0] }}
              transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }} />
          ))}
          <motion.rect x="530" y="128" width="26" height="22" rx="6" fill="#E8F4FF"
            animate={still ? { x: 0 } : { x: [0, 5, 0] }}
            transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} />
        </motion.g>
      )}
      {focus === 'others' && OTHERS.map((p, i) => (
        <motion.g key={p.name} initial={{ opacity: 0, scale: still ? 1 : 0.4 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: still ? 0 : i * 0.4, duration: 0.6 }}>
          <circle cx={p.x} cy={p.y} r={p.r} fill={p.fill} />
          <ellipse cx={p.x} cy={p.y} rx={p.r * 1.7} ry={p.r * 0.35} fill="none" stroke={p.ring} strokeWidth="2"
            opacity={0.8} transform={`rotate(${p.tilt} ${p.x} ${p.y})`} />
          <text x={p.x} y={p.y + p.r + (p.tilt ? 40 : 24)} textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">{p.name}</text>
        </motion.g>
      ))}
      {label && <Label text={label} />}
    </svg>
  )
}

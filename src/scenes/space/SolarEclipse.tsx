import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// The Sun, the Moon and Earth in a row (not to scale). `line-up` slides the Moon into the line and
// lays its shadow on Earth, `same-size` opens a window on the sky seen from Earth, where the Moon
// just covers the Sun, and `safe` shows a child in eclipse glasses and a pinhole projector.

const SUN = { x: 100, y: 210, r: 70 }
const MOON = { x: 380, y: 210, r: 16 }
const EARTH = { x: 560, y: 210, r: 46 }
const STARS = [[40, 40], [600, 50], [250, 340], [460, 330], [230, 60], [620, 360], [480, 90], [170, 330]]
const LABELS: Record<string, string> = {
  'line-up': '排成一直線 Lined up',
  'same-size': '看起來一樣大 Same size in the sky',
  safe: '安全地看日食 Watch safely',
}

function Space({ focus, still }: { focus: string; still: boolean }) {
  const lined = focus !== 'line-up' || still
  return (
    <g>
      <motion.circle cx={SUN.x} cy={SUN.y} r={SUN.r + 12} fill="#FFE08A"
        animate={still ? { scale: 1 } : { scale: [1, 1.06, 1] }}
        transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="#FFB020" />
      <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r} fill="#3FA0FF" />
      <path d="M535 190c14-14 34-10 38 4s-12 22-28 16s-18-12-10-20zM560 232c10-6 24-2 24 8s-14 12-22 6z" fill="#5BC06B" />
      {/* The Moon's shadow: a soft cone that ends in a dark spot on Earth. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: focus === 'line-up' ? 1 : 0 }}
        transition={{ delay: lined ? 0 : 1.4, duration: 0.8 }}>
        <path d={`M${MOON.x} ${MOON.y - MOON.r}L${EARTH.x - EARTH.r + 6} ${EARTH.y - 6}V${EARTH.y + 6}L${MOON.x} ${MOON.y + MOON.r}Z`}
          fill="#000000" opacity={0.45} />
        <circle cx={EARTH.x - EARTH.r + 8} cy={EARTH.y} r="7" fill="#0B1024" opacity={0.85} />
      </motion.g>
      <motion.g key={focus} initial={{ y: lined ? 0 : -150 }} animate={{ y: 0 }}
        transition={lined ? { duration: 0 } : { duration: 1.4, ease: 'easeOut' }}>
        <circle cx={MOON.x} cy={MOON.y} r={MOON.r} fill="#C9CBD3" />
        <circle cx={MOON.x - 4} cy={MOON.y - 4} r="4" fill="#A7AAB5" />
      </motion.g>
      <text x={SUN.x} y={SUN.y + SUN.r + 34} textAnchor="middle" fill="#FFE08A" fontSize="16" fontWeight="800">太陽 Sun</text>
      <text x={MOON.x} y={MOON.y + 46} textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">月亮 Moon</text>
      <text x={EARTH.x} y={EARTH.y + EARTH.r + 30} textAnchor="middle" fill="#9FD0FF" fontSize="16" fontWeight="800">地球 Earth</text>
    </g>
  )
}

function SkyWindow({ still }: { still: boolean }) {
  // What a person on Earth sees: the Moon slides over the Sun and just covers it.
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
      <rect x="210" y="22" width="220" height="130" rx="18" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="4" />
      <text x="320" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">從地球看 Seen from Earth</text>
      <circle cx="320" cy="98" r="40" fill="#FFF3C4" opacity={0.35} />
      <circle cx="320" cy="98" r="32" fill="#FFB020" />
      <motion.circle cy="98" r="32" fill="#2B2F45"
        initial={{ cx: still ? 320 : 250 }} animate={{ cx: 320 }}
        transition={still ? { duration: 0 } : { duration: 2.2, ease: 'easeOut' }} />
      <text x={SUN.x} y="88" textAnchor="middle" fill="#FFE08A" fontSize="16" fontWeight="800">寬 400 倍</text>
      <text x={SUN.x} y="108" textAnchor="middle" fill="#FFE08A" fontSize="16" fontWeight="800">400× wider</text>
      <path d={`M${SUN.x + SUN.r + 12} 290H${MOON.x - 20}`} stroke="#FFE08A" strokeWidth="3" strokeDasharray="8 6" />
      <text x={(SUN.x + MOON.x) / 2 + 30} y="314" textAnchor="middle" fill="#FFE08A" fontSize="16" fontWeight="800">遠 400 倍 400× farther</text>
    </motion.g>
  )
}

function SafeView({ still }: { still: boolean }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
      <rect width="640" height="420" fill="#8EC5F0" />
      {/* The Sun, partly covered by the Moon, high in the sky. */}
      <circle cx="320" cy="70" r="46" fill="#FFE08A" opacity={0.6} />
      <circle cx="320" cy="70" r="38" fill="#FFB020" />
      <circle cx="346" cy="60" r="36" fill="#5E6A85" />
      <rect y="300" width="640" height="120" fill="#7BC36A" />
      {/* A child in eclipse glasses, looking up. */}
      <g>
        <rect x="430" y="232" width="56" height="76" rx="20" fill="#FF8A5B" />
        <circle cx="458" cy="200" r="34" fill="#F5C9A0" />
        <path d="M424 194c4-26 28-38 50-30c12 4 18 14 18 22c-18-8-46-6-68 8z" fill="#5A3A22" />
        <motion.g animate={still ? { y: 0 } : { y: [0, -3, 0] }}
          transition={still ? { duration: 0 } : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <rect x="430" y="188" width="56" height="18" rx="6" fill="#111111" />
          <path d="M430 196h-10M486 196h10" stroke="#111111" strokeWidth="4" />
        </motion.g>
        <path d="M446 220q12 8 24 0" stroke="#7A3B22" strokeWidth="3" fill="none" />
        <text x="458" y="336" textAnchor="middle" fill="#123B17" fontSize="16" fontWeight="800">日食眼鏡 Eclipse glasses</text>
      </g>
      {/* A pinhole card: light goes through a tiny hole and makes a small Sun picture on paper. */}
      <g>
        <rect x="150" y="170" width="90" height="60" rx="4" fill="#FFFFFF" stroke="#5B6B80" strokeWidth="3" />
        <circle cx="195" cy="200" r="3" fill="#5B6B80" />
        <motion.path d="M290 90L195 200L170 300" stroke="#FFE08A" strokeWidth="4" strokeDasharray="10 8" fill="none"
          animate={still ? { strokeDashoffset: 0 } : { strokeDashoffset: [0, -36] }}
          transition={still ? { duration: 0 } : { duration: 1, repeat: Infinity, ease: 'linear' }} />
        <rect x="120" y="296" width="100" height="22" fill="#FFFFFF" stroke="#5B6B80" strokeWidth="2" />
        <circle cx="170" cy="307" r="8" fill="#FFB020" />
        <circle cx="166" cy="311" r="7" fill="#C9CED8" />
        <text x="170" y="342" textAnchor="middle" fill="#123B17" fontSize="16" fontWeight="800">針孔投影 Pinhole projector</text>
      </g>
    </motion.g>
  )
}

export default function SolarEclipse({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太陽、月亮和地球排成一直線 The Sun, the Moon and Earth in a line">
      <rect width="640" height="420" fill="#0E1638" />
      {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.7} />)}
      {focus === 'safe' ? <SafeView still={still} /> : <Space focus={focus} still={still} />}
      {focus === 'same-size' && <SkyWindow still={still} />}
      {label && <Label text={label} />}
    </svg>
  )
}

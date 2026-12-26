import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Three falling raindrops seen big, under a rain cloud: a small round one, a bigger one flattened
// underneath like the top of a hamburger bun, and a very big one blown open like a parachute that
// breaks into smaller drops. `round` crosses out the teardrop shape people draw, `bun` shows the air
// pushing up under the middle drop, and `break` bursts the big drop. With reduced motion the drops
// stand still and the big one is shown already broken.

const SMALL = { x: 130, y: 250 }
const BUN = { x: 320, y: 250 }
const BIG = { x: 510, y: 250 }
/** The top of a hamburger bun: a round dome with a flat, slightly pushed-in bottom. */
const BUN_PATH = `M${BUN.x - 62} ${BUN.y + 28}C${BUN.x - 60} ${BUN.y - 44} ${BUN.x + 60} ${BUN.y - 44} ${BUN.x + 62} ${BUN.y + 28}C${BUN.x + 30} ${BUN.y + 20} ${BUN.x - 30} ${BUN.y + 20} ${BUN.x - 62} ${BUN.y + 28}Z`
/** A drop too big to hold together: blown open into a bag with a thick rim, like a parachute. */
const BAG_PATH = `M${BIG.x - 66} ${BIG.y + 30}C${BIG.x - 66} ${BIG.y - 60} ${BIG.x + 66} ${BIG.y - 60} ${BIG.x + 66} ${BIG.y + 30}L${BIG.x + 50} ${BIG.y + 30}C${BIG.x + 46} ${BIG.y - 30} ${BIG.x - 46} ${BIG.y - 30} ${BIG.x - 50} ${BIG.y + 30}Z`
const BITS = [[-50, 30, 14], [-14, 46, 18], [26, 40, 12], [56, 22, 15], [0, 4, 10]]
const AIR = [-40, 0, 40]

export default function RaindropShape({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const round = focus === 'round'
  const bun = focus === 'bun'
  const brk = focus === 'break'
  const wobble = (on: boolean) => on && !still
    ? { animate: { scaleX: [1, 1.05, 1], scaleY: [1, 0.94, 1] }, transition: { duration: 0.9, repeat: Infinity, ease: 'easeInOut' as const } }
    : { animate: { scaleX: 1, scaleY: 1 }, transition: { duration: 0.3 } }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="放大的雨滴：小的圓圓的，大的像漢堡麵包，太大的會破掉 Raindrops seen big: small ones are round, bigger ones look like a bun, very big ones break">
      <rect width="640" height="420" fill="#6F8FB0" />
      {/* The rain cloud the drops fall from, and thin rain behind them. */}
      <g fill="#C9D3DE">
        <ellipse cx="320" cy="54" rx="300" ry="40" />
        <circle cx="160" cy="40" r="46" />
        <circle cx="300" cy="22" r="56" />
        <circle cx="470" cy="36" r="48" />
      </g>
      {[60, 180, 250, 400, 450, 590].map((x, i) => (
        <motion.path key={x} d={`M${x} 110l-3 18`} stroke="#DDEBF7" strokeWidth="3" strokeLinecap="round"
          animate={still ? { y: 40 } : { y: [0, 280], opacity: [0.8, 0] }}
          transition={still ? { duration: 0 } : { duration: 1.6, delay: i * 0.3, repeat: Infinity, ease: 'linear' }} />
      ))}
      {/* A small drop: round. */}
      <motion.circle cx={SMALL.x} cy={SMALL.y} fill="#4FA3E8" stroke="#FFFFFF" strokeWidth="4" initial={{ r: 30 }} animate={{ r: round ? 38 : 30 }} transition={{ type: 'spring', stiffness: 160, damping: 12 }} />
      <circle cx={SMALL.x - 10} cy={SMALL.y - 10} r="7" fill="#FFFFFF" opacity="0.7" />
      {/* A bigger drop: flattened underneath by the air, like the top of a hamburger bun. */}
      <motion.g style={{ originX: `${BUN.x}px`, originY: `${BUN.y}px` }} {...wobble(bun)}>
        <path d={BUN_PATH} fill="#4FA3E8" stroke="#FFFFFF" strokeWidth="4" />
        <ellipse cx={BUN.x - 22} cy={BUN.y - 12} rx="12" ry="7" fill="#FFFFFF" opacity="0.7" />
      </motion.g>
      {/* The air pushing up under the falling drop. */}
      {AIR.map((dx, i) => (
        <motion.g key={dx} animate={still ? { y: 0, opacity: bun ? 1 : 0.35 } : { y: [30, 0], opacity: bun ? [0, 1, 0] : [0, 0.35, 0] }}
          transition={still ? { duration: 0 } : { duration: 1.2, delay: i * 0.3, repeat: Infinity, ease: 'easeOut' }}>
          <path d={`M${BUN.x + dx} 336v-34`} stroke="#E8F4FF" strokeWidth="6" strokeLinecap="round" />
          <path d={`M${BUN.x + dx - 10} 306l10-14l10 14z`} fill="#E8F4FF" />
        </motion.g>
      ))}
      {/* A very big drop: blown open like a parachute, then broken into smaller drops. */}
      <motion.path d={BAG_PATH} fill="#4FA3E8" stroke="#FFFFFF" strokeWidth="4" style={{ originX: `${BIG.x}px`, originY: `${BIG.y}px` }}
        animate={brk && !still ? { scale: [0.8, 1.05, 1.05, 0.2], opacity: [1, 1, 1, 0] } : { scale: still && brk ? 0.2 : 1, opacity: still && brk ? 0 : 1 }}
        transition={brk && !still ? { duration: 2.4, times: [0, 0.5, 0.7, 0.78], repeat: Infinity, repeatDelay: 0.6 } : { duration: 0.3 }} />
      {BITS.map(([dx, dy, r], i) => (
        <motion.circle key={i} cx={BIG.x + dx} cy={BIG.y + dy} r={r} fill="#4FA3E8" stroke="#FFFFFF" strokeWidth="3"
          animate={brk && !still ? { opacity: [0, 0, 1, 1], y: [0, 0, 0, 30] } : { opacity: brk ? 1 : 0, y: 0 }}
          transition={brk && !still ? { duration: 2.4, times: [0, 0.72, 0.8, 1], repeat: Infinity, repeatDelay: 0.6 } : { duration: 0.3 }} />
      ))}
      {/* Not a teardrop. */}
      <motion.g animate={{ opacity: round ? 1 : 0 }} transition={{ duration: 0.4 }}>
        <rect x="24" y="300" width="212" height="96" rx="14" fill="#1E3F66" opacity="0.88" />
        <path d="M70 318C82 338 92 352 92 364a22 22 0 0 1-44 0C48 352 58 338 70 318Z" fill="#9FCBEF" />
        <path d="M48 330l44 50M92 330l-44 50" stroke="#E8503A" strokeWidth="6" strokeLinecap="round" />
        <text x="164" y="344" textAnchor="middle" fontSize="18" fontWeight="900" fill="#FFFFFF">不是眼淚形</text>
        <text x="164" y="370" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">Not a teardrop</text>
      </motion.g>
      {round && <text x={SMALL.x + 24} y={190} textAnchor="middle" className="label">小雨滴：圓的 Small: round</text>}
      {bun && <text x={BUN.x} y={380} textAnchor="middle" className="label">空氣往上推 Air pushes up</text>}
      {brk && <text x={BIG.x - 20} y={380} textAnchor="middle" className="label">太大就破掉 Too big: it breaks</text>}
    </svg>
  )
}

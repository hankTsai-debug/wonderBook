import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A sunny coast: the sea on the left, a beach and a field on the right with a flag, a windsock and a
// cup anemometer. Leaves and wind streaks blow from the sea onto the land. `moving-air` brings out the
// flag, the leaves and the spinning cups, `pressure` puts an H over the sea and an L over the land with
// a big arrow between them, and `sea-breeze` warms the land: heat rises over it, and the sea air blows
// in below while the air goes back out up high. With reduced motion nothing moves.

const STREAKS: [number, number][] = [[150, 0], [205, 0.7], [255, 1.4], [120, 2.1]]
const LEAVES = [0, 1, 2, 3, 4]
const HEAT = [360, 450, 540]

export default function Wind({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const air = focus === 'moving-air'
  const pressure = focus === 'pressure'
  const breeze = focus === 'sea-breeze'
  const loop = (duration: number, delay = 0) => still
    ? { duration: 0 }
    : { duration, delay, repeat: Infinity, ease: 'linear' as const }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="海邊的風、旗子、風向袋和風速計 Wind at the seaside, with a flag, a windsock and an anemometer">
      <rect width="640" height="420" fill="#BFE6FA" />
      <circle cx="580" cy="56" r="30" fill="#FFD23F" />
      {/* The sea, the beach and the field. */}
      <path d="M0 300h270v120H0z" fill="#3F8FD2" />
      <path d="M260 300c20-4 40-4 60 0v120h-60z" fill="#F1DFA6" />
      <path d="M310 300h330v120H310z" fill="#7DBF5A" />
      <motion.path d="M310 300h330v120H310z" fill="#F29A3A"
        animate={{ opacity: breeze ? 0.35 : 0 }} transition={{ duration: 0.5 }} />
      {[[40, 330], [120, 360], [200, 340], [70, 392]].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x} ${y}q10-6 20 0t20 0`} stroke="#CFE8FA" strokeWidth="3" fill="none" />
      ))}
      {/* Heat rising off the warm land. */}
      {HEAT.map((x, i) => (
        <motion.path key={x} d={`M${x} 296q-8-14 0-28t0-28`} stroke="#E8503A" strokeWidth="4" fill="none" strokeLinecap="round"
          animate={breeze && !still ? { opacity: [0, 1, 0], y: [0, -30, -50] } : { opacity: breeze ? 1 : 0, y: 0 }}
          transition={breeze ? loop(2, i * 0.5) : { duration: 0.3 }} />
      ))}
      {/* The sea breeze below, and the air going back out to sea up high. */}
      <motion.g animate={{ opacity: breeze ? 1 : 0 }} transition={{ duration: 0.4 }}>
        <path d="M60 280H300" stroke="#1F5FA8" strokeWidth="8" strokeLinecap="round" />
        <path d="M300 280l-22-14v28z" fill="#1F5FA8" />
        <path d="M420 150H140" stroke="#E8503A" strokeWidth="6" strokeLinecap="round" strokeDasharray="14 10" />
        <path d="M130 150l22-12v24z" fill="#E8503A" />
      </motion.g>
      {/* High pressure over the sea, low pressure over the land. */}
      <motion.g animate={{ opacity: pressure ? 1 : 0, scale: pressure ? 1 : 0.8 }} transition={{ duration: 0.4 }}>
        <circle cx="110" cy="110" r="40" fill="#2457C5" />
        <text x="110" y="126" textAnchor="middle" fontSize="44" fontWeight="800" fill="#FFFFFF">H</text>
        <circle cx="480" cy="110" r="40" fill="#E8503A" />
        <text x="480" y="126" textAnchor="middle" fontSize="44" fontWeight="800" fill="#FFFFFF">L</text>
        <motion.path d="M160 110H420" stroke="#3F5873" strokeWidth="10" strokeLinecap="round" strokeDasharray="26 16"
          animate={still ? { strokeDashoffset: 0 } : { strokeDashoffset: [0, -84] }} transition={loop(1)} />
        <path d="M434 110l-26-17v34z" fill="#3F5873" />
      </motion.g>
      {/* Wind streaks blowing in from the sea. */}
      {STREAKS.map(([y, delay]) => (
        <motion.path key={y} d={`M0 ${y}q40-12 80 0t80 0`} stroke="#FFFFFF" strokeWidth={air ? 5 : 3} fill="none" strokeLinecap="round"
          animate={still ? { x: 240, opacity: 0.8 } : { x: [-160, 660], opacity: [0, 1, 1, 0] }}
          transition={loop(pressure ? 2 : 3.2, delay)} />
      ))}
      {/* Leaves blown across the field. */}
      {LEAVES.map((i) => (
        <motion.ellipse key={i} rx="7" ry="4" fill={i % 2 ? '#E2A23A' : '#5E9A35'}
          animate={still
            ? { cx: 360 + i * 50, cy: 250 - (i % 3) * 30, rotate: 0 }
            : { cx: [200, 660], cy: [260 - (i % 3) * 30, 230 - (i % 3) * 30, 270 - (i % 3) * 30], rotate: [0, 360] }}
          transition={loop(air ? 2.4 : 3.6, i * 0.7)} />
      ))}
      {/* The windsock on its pole. */}
      <rect x="338" y="196" width="6" height="106" fill="#6B4A2A" />
      <motion.g style={{ originX: 0, originY: 0.5 }}
        animate={still ? { rotate: 0 } : { rotate: [-4, 4, -4] }} transition={loop(1.2)}>
        <path d="M344 190l70 6v16l-70 6z" fill="#E8503A" />
        <path d="M362 191v26M384 193v22" stroke="#FFFFFF" strokeWidth="7" />
      </motion.g>
      {/* The flag, waving away from the wind. */}
      <rect x="436" y="170" width="6" height="132" fill="#6B4A2A" />
      <motion.path fill="#2457C5" stroke={air ? '#FFD76A' : 'none'} strokeWidth="4"
        animate={still
          ? { d: 'M442 174 Q472 166 502 174 L502 214 Q472 222 442 214 Z' }
          : { d: ['M442 174 Q472 166 502 174 L502 214 Q472 222 442 214 Z', 'M442 174 Q472 182 502 174 L502 214 Q472 206 442 214 Z', 'M442 174 Q472 166 502 174 L502 214 Q472 222 442 214 Z'] }}
        transition={loop(1)} />
      {/* A cup anemometer: the faster the wind, the faster it spins. */}
      <rect x="557" y="206" width="6" height="96" fill="#5A6470" />
      <motion.g style={{ originX: 0.5, originY: 0.5 }}
        animate={still ? { rotate: 0 } : { rotate: 360 }} transition={loop(air ? 0.6 : 1.4)}>
        {/* An invisible ring centred on the hub, so the group turns round the hub. */}
        <circle cx="560" cy="204" r="42" fill="none" />
        {[0, 120, 240].map((a) => (
          <g key={a} transform={`rotate(${a} 560 204)`}>
            <path d="M560 204h28" stroke="#5A6470" strokeWidth="4" />
            <circle cx="592" cy="204" r="8" fill="#E8503A" />
          </g>
        ))}
      </motion.g>
      {air && <text x={330} y={350} textAnchor="middle" className="label">看不見，但吹得動 Invisible, but it pushes</text>}
      {pressure && <text x={295} y={186} textAnchor="middle" className="label">高氣壓 → 低氣壓 High → low pressure</text>}
      {breeze && <text x={180} y={390} textAnchor="middle" className="label">海風 Sea breeze</text>}
    </svg>
  )
}

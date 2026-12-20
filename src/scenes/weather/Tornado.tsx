import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A thunderstorm over a field, with a tornado reaching down from the cloud to the ground, and a house
// cut open on the right. `funnel` outlines the spinning column from cloud to ground, `wind` speeds up
// the rings of wind round it, and `safety` lights up the small inside room with no windows, where a
// child crouches and covers their head. With reduced motion nothing turns.

// The funnel: wide under the cloud, narrow where it touches the ground.
const FUNNEL = 'M150 120C176 190 196 260 212 344h26C250 260 270 190 300 120z'
// Rings of wind round the funnel, from the top down: centre y, half width.
const RINGS: [number, number][] = [[140, 78], [185, 58], [230, 42], [275, 30], [318, 22]]
const DUST = [0, 1, 2, 3, 4, 5]

export default function Tornado({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const funnel = focus === 'funnel'
  const wind = focus === 'wind'
  const safe = focus === 'safety'
  const turn = (i: number) => still
    ? { duration: 0 }
    : { duration: wind ? 0.9 : 2.2, delay: i * 0.12, repeat: Infinity, ease: 'linear' as const }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="雷雨雲下的龍捲風，和剖開的房子 A tornado under a thunderstorm, and a house cut open">
      <rect width="640" height="420" fill="#7E8C8A" />
      <path d="M0 340c140-10 280-6 420 0s160 6 220 0v80H0z" fill="#5E8A4A" />
      {/* The thunderstorm cloud the tornado hangs from. */}
      <g fill="#4A5162">
        <ellipse cx="240" cy="96" rx="230" ry="42" />
        <circle cx="130" cy="70" r="46" />
        <circle cx="230" cy="54" r="58" />
        <circle cx="340" cy="70" r="48" />
        <circle cx="430" cy="84" r="36" />
      </g>
      {/* The spinning column of air, made of dust and cloud. */}
      <path d={FUNNEL} fill="#9AA3A8" opacity={0.92} />
      <motion.path d={FUNNEL} fill="none" stroke="#FFD76A" strokeLinejoin="round"
        animate={{ strokeWidth: funnel ? 6 : 0, opacity: funnel ? 1 : 0 }} transition={{ duration: 0.4 }} />
      {RINGS.map(([y, w], i) => (
        <motion.ellipse key={y} cx={225} cy={y} rx={w + 10} ry={8 + w * 0.08} fill="none"
          stroke={wind ? '#FFFFFF' : '#D6DCE0'} strokeWidth={wind ? 5 : 3} strokeLinecap="round" strokeDasharray="40 30"
          animate={still ? { strokeDashoffset: 0 } : { strokeDashoffset: [0, -140] }} transition={turn(i)} />
      ))}
      {/* Dust and bits whirled round where it touches the ground. */}
      {DUST.map((i) => (
        <motion.circle key={i} r={5} fill="#8A6A4A"
          animate={still
            ? { cx: 225 + Math.cos(i) * 40, cy: 338 - (i % 3) * 8 }
            : { cx: [225 - 46, 225 + 46, 225 - 46], cy: [338 - (i % 3) * 10, 330 - (i % 3) * 10, 338 - (i % 3) * 10] }}
          transition={still ? { duration: 0 } : { duration: wind ? 0.8 : 1.6, delay: i * 0.25, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
      <ellipse cx={225} cy={346} rx={60} ry={10} fill="#8A6A4A" opacity={0.6} />
      {/* The house, cut open: rooms with windows on the outside, and a small room in the middle with none. */}
      <path d="M430 230l80-60l80 60z" fill="#8A3B2B" />
      <rect x="440" y="230" width="140" height="120" fill="#E8D2B0" />
      <rect x="440" y="230" width="140" height="120" fill="none" stroke="#6B4A2A" strokeWidth="4" />
      <rect x="452" y="250" width="26" height="30" fill="#8FD0F5" stroke="#6B4A2A" strokeWidth="3" />
      <rect x="542" y="250" width="26" height="30" fill="#8FD0F5" stroke="#6B4A2A" strokeWidth="3" />
      <motion.rect x="488" y="290" width="44" height="60" stroke="#6B4A2A" strokeWidth="3"
        animate={{ fill: safe ? '#FFD76A' : '#D9BF98' }} transition={{ duration: 0.5 }} />
      {/* A child crouching in the inside room, hands over their head. */}
      {safe && (
        <motion.g initial={{ opacity: still ? 1 : 0, y: still ? 0 : -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: still ? 0 : 0.6 }}>
          <ellipse cx="510" cy="336" rx="14" ry="11" fill="#E8503A" />
          <circle cx="510" cy="322" r="8" fill="#F2C9A0" />
          <path d="M500 318q10-12 20 0" stroke="#F2C9A0" strokeWidth="5" fill="none" strokeLinecap="round" />
        </motion.g>
      )}
      {funnel && <text x={225} y={392} textAnchor="middle" className="label">碰到地面 It touches the ground</text>}
      {wind && <text x={470} y={176} textAnchor="middle" className="label">轉得很快 It spins very fast</text>}
      {safe && <text x={420} y={398} textAnchor="middle" className="label">沒有窗戶的房間 A room with no windows</text>}
    </svg>
  )
}

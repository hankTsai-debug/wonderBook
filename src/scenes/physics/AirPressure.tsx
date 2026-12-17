import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from './Label.tsx'

// Three cards. `push` shows tiny air bits around a child, with arrows pushing in from every side,
// `mountain` shows more air dots at the foot of a mountain than at the top, where a closed bottle
// swells a little, and `typhoon` shows a simple weather map with a high (H) and a spinning typhoon
// low (L). With reduced motion the arrows, the bottle and the swirl stay still.

const CARDS: Record<string, { x: number; fill: string }> = {
  push: { x: 20, fill: '#FFFFFF' },
  mountain: { x: 225, fill: '#DDF1FF' },
  typhoon: { x: 430, fill: '#E6F4EA' },
}
const LABELS: Record<string, string> = {
  push: '空氣從四面八方推 Air pushes from every side',
  mountain: '高山上氣壓比較小 Lower air pressure up high',
  typhoon: '颱風是很強的低氣壓 A typhoon is a strong low',
}
// Eight arrows around the child, pointing in.
const ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]
const AIR = [[40, 60], [70, 90], [180, 70], [150, 50], [45, 200], [190, 180], [60, 300], [185, 310], [110, 55], [35, 130], [195, 250], [120, 335]]
// Air dots on the mountain card: many near the ground, few near the top.
const MOUNTAIN_AIR = [
  [245, 330], [262, 315], [280, 335], [300, 318], [345, 330], [372, 316], [392, 334], [250, 290], [395, 292], [268, 270],
  [380, 262], [250, 230], [400, 215], [260, 160], [398, 140], [255, 80],
]

function Bottle({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 5} y={y - 34} width={10} height={6} rx={2} fill="#2457C5" />
      <path d={`M${x - 4} ${y - 28}h8l8 10v28h-24v-28z`} fill="#BFE6FF" stroke="#5A8FB8" strokeWidth="2" />
    </g>
  )
}

export default function AirPressure({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const push = focus === 'push'
  const mountain = focus === 'mountain'
  const typhoon = focus === 'typhoon'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="被空氣從四面八方推的小孩、高山和山頂的瓶子、有高氣壓和颱風的天氣圖 A child pushed by air from every side, a mountain with a bottle on top, and a weather map with a high and a typhoon">
      <rect width="640" height="420" fill="#FCEFD6" />
      {Object.entries(CARDS).map(([key, c]) => (
        <motion.rect key={key} x={c.x} y={30} width={190} height={330} rx={22} fill={c.fill}
          stroke="#E8A33A" animate={{ strokeWidth: focus === key ? 6 : 0 }} transition={{ duration: still ? 0 : 0.5 }} />
      ))}

      {/* Card 1: tiny air bits everywhere, and arrows pushing on the child from every side. */}
      {AIR.map(([x, y], i) => (
        <motion.circle key={`${x}-${y}`} cx={x} cy={y} r={4} fill="#7CC4F0"
          animate={push && !still ? { x: [0, i % 2 ? 5 : -5, 0], y: [0, i % 3 ? -5 : 5, 0] } : { x: 0, y: 0 }}
          transition={push && !still ? { duration: 1.2 + (i % 4) * 0.3, repeat: Infinity } : { duration: 0 }} />
      ))}
      <circle cx={115} cy={150} r={20} fill="#F2C9A0" />
      <path d="M100 140q15-18 30 0" fill="#5A3A22" />
      <rect x={97} y={172} width={36} height={52} rx={12} fill="#E0463A" />
      <rect x={100} y={222} width={12} height={36} rx={5} fill="#2B3A67" />
      <rect x={118} y={222} width={12} height={36} rx={5} fill="#2B3A67" />
      {ANGLES.map((a) => (
        <g key={a} transform={`rotate(${a} 115 195)`}>
          <motion.path d="M115 110v24m-8-10l8 11l8-11" fill="none" stroke="#9A5B00" strokeWidth="4"
            strokeLinecap="round" strokeLinejoin="round"
            animate={push && !still ? { y: [-6, 4, -6], opacity: 1 } : { y: 0, opacity: push ? 1 : 0.45 }}
            transition={push && !still ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' } : { duration: still ? 0 : 0.5 }} />
        </g>
      ))}

      {/* Card 2: a mountain. Lots of air near the bottom, little air at the top, where the bottle swells. */}
      <path d="M232 340l88-230l90 230z" fill="#8CCB6A" />
      <path d="M298 167l22-57l22 57l-11-6l-11 8l-11-8z" fill="#FFFFFF" />
      {MOUNTAIN_AIR.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={4} fill="#3FA0FF" opacity={0.75} />)}
      <Bottle x={252} y={328} />
      <motion.g
        animate={mountain && !still ? { scaleX: [1, 1.15, 1.15, 1] } : { scaleX: mountain ? 1.15 : 1 }}
        transition={mountain && !still ? { duration: 3, times: [0, 0.4, 0.8, 1], repeat: Infinity } : { duration: still ? 0 : 0.5 }}>
        <Bottle x={320} y={100} />
      </motion.g>
      {mountain && (
        <g stroke="#9A5B00" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M300 88h-14m4-5l-5 5l5 5" />
          <path d="M340 88h14m-4-5l5 5l-5 5" />
        </g>
      )}

      {/* Card 3: a weather map with a high (H) and a typhoon low (L) that spins. */}
      <path d="M450 70q40 30 80 0t80 10M445 140q50 25 100 0t70 6" fill="none" stroke="#B9DCC4" strokeWidth="3" />
      <circle cx={490} cy={110} r={34} fill="none" stroke="#2457C5" strokeWidth="3" strokeDasharray="6 6" />
      <text x={490} y={122} textAnchor="middle" fontSize="34" fontWeight="700" fill="#2457C5">H</text>
      <motion.g
        animate={typhoon && !still ? { rotate: -360 } : { rotate: 0 }}
        transition={typhoon && !still ? { duration: 6, repeat: Infinity, ease: 'linear' } : { duration: 0 }}>
        <path d="M545 255m-12 0a12 12 0 1 1 24 0q0 34-40 42M545 255m12 0a12 12 0 1 1-24 0q0-34 40-42"
          fill="none" stroke="#9AA7B8" strokeWidth="12" strokeLinecap="round" />
        <path d="M545 255m0 -12a12 12 0 1 1 0 24q-34 0-42-40M545 255m0 12a12 12 0 1 1 0-24q34 0 42 40"
          fill="none" stroke="#C5CDD8" strokeWidth="9" strokeLinecap="round" />
      </motion.g>
      <circle cx={545} cy={255} r={9} fill="#FFFFFF" />
      <text x={588} y={340} textAnchor="middle" fontSize="34" fontWeight="700" fill="#D2342B">L</text>
      <path d="M560 300l16 18" stroke="#D2342B" strokeWidth="3" strokeLinecap="round" />
      {typhoon && (
        <path d="M500 150q-10 50 25 80" fill="none" stroke="#9A5B00" strokeWidth="4" strokeDasharray="6 8" strokeLinecap="round" />
      )}

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}

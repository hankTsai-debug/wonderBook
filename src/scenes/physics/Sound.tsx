import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from './Label.tsx'

// Three cards. `vibration` makes a drum skin shake and send out sound waves, `travel` sends waves
// through air, water and rock, and `space` rings a bell in dark space where no waves come out.
// With reduced motion the waves sit still where they would be.

const CARDS: Record<string, { x: number; fill: string }> = {
  vibration: { x: 20, fill: '#FFFFFF' },
  travel: { x: 225, fill: '#FFFFFF' },
  space: { x: 430, fill: '#1B2550' },
}
const BANDS = [
  { y: 50, fill: '#DDF1FF' },
  { y: 150, fill: '#4FA3E0' },
  { y: 250, fill: '#B98A5E' },
]
const STARS = [[455, 60], [600, 80], [470, 320], [590, 300], [520, 50], [610, 200], [450, 190]]
const LABELS: Record<string, string> = {
  vibration: '震動 Vibration',
  travel: '空氣、水和固體 Air, water and solids',
  space: '太空沒有聲音 No sound in space',
}

function Waves({ x, y, on, still, color }: { x: number; y: number; on: boolean; still: boolean; color: string }) {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <motion.path key={i} d={`M${x} ${y - 22}q16 22 0 44`} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
          animate={!on ? { opacity: 0.25, x: i * 30 } : still ? { opacity: 1, x: i * 30 } : { opacity: [0, 1, 0], x: [0, 90] }}
          transition={on && !still ? { duration: 1.8, delay: i * 0.6, repeat: Infinity, ease: 'linear' } : { duration: still ? 0 : 0.4 }} />
      ))}
    </>
  )
}

export default function Sound({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const shake = focus === 'vibration'
  const space = focus === 'space'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一個鼓、空氣水和岩石裡的聲波、太空裡的鈴鐺 A drum, sound waves in air, water and rock, and a bell in space">
      <rect width="640" height="420" fill="#FCEFD6" />
      {Object.entries(CARDS).map(([key, c]) => (
        <motion.rect key={key} x={c.x} y={30} width={190} height={330} rx={22} fill={c.fill}
          stroke="#E8A33A" animate={{ strokeWidth: focus === key ? 6 : 0 }} transition={{ duration: still ? 0 : 0.5 }} />
      ))}

      {/* Card 1: a drum skin shakes and sends sound waves up. */}
      {[0, 1, 2].map((i) => (
        <motion.path key={i} d={`M${75 - i * 15} ${172 - i * 30}q${40 + i * 15} ${-24 - i * 6} ${80 + i * 30} 0`} fill="none"
          stroke="#E8A33A" strokeWidth="5" strokeLinecap="round"
          animate={!shake ? { opacity: 0.25 } : still ? { opacity: 1 } : { opacity: [0.2, 1, 0.2] }}
          transition={shake && !still ? { duration: 1.2, delay: i * 0.3, repeat: Infinity } : { duration: still ? 0 : 0.4 }} />
      ))}
      <rect x={55} y={210} width={120} height={84} rx={8} fill="#E0463A" />
      <path d="M55 230l30 50l30-50l30 50l30-50" fill="none" stroke="#FFD76A" strokeWidth="4" />
      <ellipse cx={115} cy={294} rx={60} ry={14} fill="#B8352B" />
      <motion.ellipse cx={115} cy={210} rx={60} ry={16} fill="#FFF3DE" stroke="#B8352B" strokeWidth="4"
        animate={shake && !still ? { ry: [16, 9, 16] } : { ry: 16 }}
        transition={shake && !still ? { duration: 0.18, repeat: Infinity } : { duration: 0 }} />

      {/* Card 2: waves travel through air, water and rock. */}
      {BANDS.map((b) => (
        <g key={b.y}>
          <rect x={240} y={b.y} width={160} height={90} rx={12} fill={b.fill} />
          <circle cx={258} cy={b.y + 45} r={9} fill="#E8A33A" />
          <Waves x={276} y={b.y + 45} on={focus === 'travel'} still={still} color={b.y === 50 ? '#9A5B00' : '#FFFFFF'} />
        </g>
      ))}
      <path d="M300 330h36M350 324h30" stroke="#8C6440" strokeWidth="4" strokeLinecap="round" />

      {/* Card 3: in space, a bell shakes but no waves come out. */}
      {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2.5} fill="#FFFFFF" opacity={0.8} />)}
      <motion.g style={{ transformOrigin: '50% 0%' }}
        animate={space && !still ? { rotate: [0, -14, 14, 0] } : { rotate: 0 }}
        transition={space && !still ? { duration: 0.8, repeat: Infinity, repeatDelay: 0.6 } : { duration: 0 }}>
        <rect x={519} y={140} width={12} height={14} rx={3} fill="#C9CBD3" />
        <path d="M485 240c0-60 12-86 40-86s40 26 40 86z" fill="#FFC93C" />
        <rect x={478} y={236} width={94} height={12} rx={6} fill="#E8A33A" />
        <circle cx={525} cy={256} r={9} fill="#E8A33A" />
      </motion.g>
      <motion.g animate={{ opacity: space ? 1 : 0.35 }} transition={{ duration: still ? 0 : 0.5 }}
        stroke="#8A93B8" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M585 186q14 22 0 44" strokeDasharray="4 8" />
        <path d="M465 186q-14 22 0 44" strokeDasharray="4 8" />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}

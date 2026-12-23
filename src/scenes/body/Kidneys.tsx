import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A child's body seen from the front, with two bean-shaped kidneys, two thin tubes down to the bladder,
// and a blood vessel beside them. `filter` sends red blood in and yellow waste out of each kidney,
// `bladder` fills and stretches the bladder and sends a "time to go" message up to the head, and
// `water` pours a glass of water while the pee in the bladder turns from dark to pale yellow.

const BLOOD = [0, 1, 2]
const KIDNEYS = [{ x: 250, flip: 1 }, { x: 390, flip: -1 }]

export default function Kidneys({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const filter = focus === 'filter'
  const bladder = focus === 'bladder'
  const water = focus === 'water'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  const pee = water ? (still ? '#FFF3B0' : ['#F2B705', '#FFF3B0', '#FFF3B0', '#F2B705']) : '#F7C948'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="身體裡的腎臟和膀胱 The kidneys and bladder inside the body">
      <rect width="640" height="420" fill="#2E4A6B" />

      {/* the body */}
      <circle cx="320" cy="50" r="46" fill="#F6C9A8" />
      <rect x="200" y="100" width="240" height="320" rx="80" fill="#F6C9A8" />
      <path d="M228 150 Q320 130 412 150 M224 176 Q320 156 416 176" stroke="#E7B190" strokeWidth="8" fill="none" strokeLinecap="round" />
      {/* the big blood vessel, and the two tubes down to the bladder */}
      <rect x="314" y="110" width="12" height="260" rx="6" fill="#E0483E" />
      <path d="M262 252 Q280 320 308 350 M378 252 Q360 320 332 350" stroke="#F7C948" strokeWidth="6" fill="none" strokeLinecap="round" />

      {KIDNEYS.map(({ x, flip }) => (
        <motion.path key={x} initial={false}
          d={`M${x} 190 c${-34 * flip} 0 ${-44 * flip} 30 ${-40 * flip} 50 c${4 * flip} 30 ${34 * flip} 36 ${44 * flip} 14 c${6 * flip} -12 ${-10 * flip} -18 ${-4 * flip} -32 c${6 * flip} -14 ${16 * flip} -20 0 -32z`}
          animate={{ fill: filter ? '#D2453B' : '#B5473F', stroke: filter ? '#FFD23F' : '#7E2B25', strokeWidth: filter ? 6 : 3 }} transition={{ duration: 0.4 }} />
      ))}
      {filter && BLOOD.map((i) => (
        <g key={i}>
          <motion.circle r="6" fill="#FF6B6B" stroke="#FFFFFF" strokeWidth="2" initial={{ cx: 314, cy: 230, opacity: 0 }}
            animate={still ? { cx: 270, cy: 230 } : { cx: [314, 250], opacity: [0, 1, 0] }} transition={loop(1.8, i * 0.6)} />
          <motion.circle r="6" fill="#FF6B6B" stroke="#FFFFFF" strokeWidth="2" initial={{ cx: 326, cy: 230, opacity: 0 }}
            animate={still ? { cx: 370, cy: 230 } : { cx: [326, 390], opacity: [0, 1, 0] }} transition={loop(1.8, i * 0.6)} />
          <motion.circle r="5" fill="#FFE066" initial={{ cx: 264, cy: 256, opacity: 0 }}
            animate={still ? { cx: 280, cy: 310 } : { cx: [264, 300], cy: [256, 345], opacity: [0, 1, 0] }} transition={loop(1.8, 0.9 + i * 0.6)} />
          <motion.circle r="5" fill="#FFE066" initial={{ cx: 376, cy: 256, opacity: 0 }}
            animate={still ? { cx: 360, cy: 310 } : { cx: [376, 340], cy: [256, 345], opacity: [0, 1, 0] }} transition={loop(1.8, 0.9 + i * 0.6)} />
        </g>
      ))}

      {/* the bladder */}
      <motion.g initial={{ scale: 1 }} style={{ transformBox: 'view-box', originX: '320px', originY: '372px' }}
        animate={bladder ? { scale: still ? 1.3 : [1, 1.35, 1.35, 1] } : { scale: 1 }} transition={loop(4)}>
        <ellipse cx="320" cy="372" rx="34" ry="26" fill="#FFFFFF" stroke={bladder ? '#FFD23F' : '#D9B26B'} strokeWidth={bladder ? 5 : 3} />
        <motion.ellipse cx="320" cy="378" rx="28" ry="18" initial={{ fill: '#F7C948' }} animate={{ fill: pee }} transition={water ? loop(4) : { duration: 0.4 }} />
      </motion.g>
      {bladder && (
        <motion.path d="M352 360 Q470 220 370 70" stroke="#FFD23F" strokeWidth="4" fill="none" strokeDasharray="10 10" initial={{ pathLength: 0 }}
          animate={still ? { pathLength: 1 } : { pathLength: [0, 0, 1, 1] }} transition={loop(4)} />
      )}

      {water && (
        <>
          <path d="M490 220 H550 L542 320 H498z" fill="#FFFFFF" fillOpacity="0.35" stroke="#FFFFFF" strokeWidth="4" />
          <motion.path d="M494 250 H546 L542 320 H498z" fill="#5EB8F2" initial={{ y: 0 }} animate={still ? { y: 0 } : { y: [0, -6, 0] }} transition={loop(2)} />
          <text x="450" y="370" className="label">多喝水</text>
          <text x="450" y="398" className="label">Drink water</text>
        </>
      )}
      {filter && (
        <>
          <text x="20" y="200" className="label">腎臟 Kidneys</text>
          <text x="20" y="300" className="label">廢物 Waste</text>
        </>
      )}
      {bladder && (
        <>
          <text x="440" y="300" className="label">膀胱 Bladder</text>
          <text x="440" y="100" className="label">該去廁所了！</text>
          <text x="440" y="128" className="label">Time to pee!</text>
        </>
      )}
    </svg>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// The sea from the side, with a beach on the right. `wind` blows over the water and the waves grow
// taller. `energy` shows a floating ball that only goes round in a small circle as the waves pass it,
// while an arrow shows the wave moving on. `break` shows a wave near the beach: the sea floor gets shallow, the
// wave grows tall and steep, tips over and turns to white foam. The deeper fact (大 only) shows long, low
// swells running on far from the windy place. Nothing moves on its own when the
// device asks for reduced motion. Not to scale.

const SEA = 190
const LONG = 160
const LABELS: Record<string, string> = {
  wind: '風吹出海浪 Wind makes waves',
  energy: '球只轉小圈 The ball goes round in a small circle',
  break: '浪到岸邊會倒下 Waves break near the beach',
}

/** A wavy sea top from x = -LONG to 800, so it can slide right by one wave and loop. */
const surface = (amp: number) => {
  let d = `M${-LONG} ${SEA}`
  for (let x = -LONG; x < 800; x += LONG) d += `q${LONG / 4} ${-amp * 2} ${LONG / 2} 0t${LONG / 2} 0`
  return d
}
const water = (amp: number) => `${surface(amp)}V420H${-LONG}z`

export default function Waves({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? '湧浪跑得很遠 Swells travel far' : LABELS[focus]
  const wind = focus === 'wind' && !deeper
  const energy = focus === 'energy' && !deeper
  const breaking = focus === 'break' && !deeper
  const amp = wind ? 22 : deeper ? 7 : 12
  const slide = still ? { x: 0 } : { x: [-LONG, 0] }
  const slideT = still ? { duration: 0 } : { duration: 3, repeat: Infinity, ease: 'linear' as const }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="海上的風、海浪、漂浮的球和沙灘 Wind, waves, a floating ball and a beach">
      <rect width="640" height="420" fill="#BFE6FF" />
      <circle cx="560" cy="60" r="30" fill="#FFD54A" />

      {/* the sea: a wavy top that slides right by one wave and loops, so the waves travel towards the beach */}
      <g>
        <motion.path d={water(amp)} fill="#2F7FD0" animate={{ ...slide, d: water(amp) }}
          transition={{ x: slideT, d: { duration: still ? 0 : 1.2 } }} />
        <motion.path d={surface(amp)} fill="none" stroke="#9FD6FF" strokeWidth={3} animate={{ ...slide, d: surface(amp) }}
          transition={{ x: slideT, d: { duration: still ? 0 : 1.2 } }} />
      </g>

      {/* the beach: the sea floor rises and comes out of the water near the right edge, drawn over the sea */}
      <path d="M380 420L640 150V420z" fill="#E9CF8F" />
      <path d="M380 420L640 150" stroke="#CDB06B" strokeWidth={4} />

      {wind && [0, 1, 2].map((i) => (
        <motion.path key={i} d={`M20 ${80 + i * 34}h90l-12 -8M110 ${80 + i * 34}l-12 8`} fill="none" stroke="#FFFFFF"
          strokeWidth={5} strokeLinecap="round"
          animate={still ? { x: 0, opacity: 1 } : { x: [0, 200], opacity: [0, 1, 0] }}
          transition={still ? { duration: 0 } : { duration: 1.8, delay: i * 0.4, repeat: Infinity, ease: 'easeOut' }} />
      ))}

      {/* a red-and-white ball floats on the water: it goes round in a small circle and stays where it is */}
      <motion.g animate={still ? { x: 0, y: 0 } : { x: [0, amp * 0.6, 0, -amp * 0.6, 0], y: [-amp, 0, amp, 0, -amp] }}
        transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, ease: 'linear' }}>
        <circle cx="200" cy={SEA - 12} r={16} fill="#FFFFFF" stroke={energy ? '#FFE08A' : 'none'} strokeWidth={4} />
        <path d={`M184 ${SEA - 12}a16 16 0 0 1 32 0z`} fill="#E6261F" />
      </motion.g>
      {energy && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.5 }}>
          <ellipse cx="200" cy={SEA - 12} rx={amp * 0.6 + 22} ry={amp + 22} fill="none" stroke="#FFE08A" strokeWidth={3} strokeDasharray="6 6" />
          <path d="M70 300h220l-16 -12M290 300l-16 12" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
          <text x="180" y="336" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800">浪往前走 The wave moves on</text>
        </motion.g>
      )}

      {/* `break`: a tall wave near the beach tips over into white foam, again and again */}
      {breaking && (
        <motion.g style={{ originX: '470px', originY: `${SEA + 10}px` }}
          animate={still ? { scale: 1, opacity: 1 } : { scale: [0.4, 1, 1, 0.4], opacity: [0, 1, 1, 0] }}
          transition={still ? { duration: 0 } : { duration: 3, times: [0, 0.45, 0.8, 1], repeat: Infinity }}>
          <path d={`M400 ${SEA + 20}C430 ${SEA + 10} 450 ${SEA - 70} 495 ${SEA - 75}C520 ${SEA - 76} 532 ${SEA - 56} 520 ${SEA - 40}C510 ${SEA - 50} 498 ${SEA - 50} 492 ${SEA - 36}C486 ${SEA - 20} 500 ${SEA + 5} 520 ${SEA + 20}z`}
            fill="#2F7FD0" stroke="#9FD6FF" strokeWidth={3} />
          {[[505, SEA - 70, 8], [520, SEA - 58, 7], [492, SEA - 76, 6], [528, SEA - 44, 6], [515, SEA - 30, 9], [530, SEA - 16, 8]].map(([x, y, r]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="#FFFFFF" />
          ))}
        </motion.g>
      )}
      {breaking && (
        <text x="420" y="290" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">變淺了 Shallow</text>
      )}

      {deeper && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }}>
          <path d="M60 300h300l-16 -12M360 300l-16 12" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
          <text x="210" y="336" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800">好幾千公里 Thousands of km</text>
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}

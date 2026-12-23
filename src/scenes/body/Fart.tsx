import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A tummy seen from the front with the gut inside: the food pipe, the stomach, the coiled small intestine and
// the large intestine around it. Left: a fizzy drink, beans and broccoli. `air` sends swallowed air bubbles
// down the food pipe into the gut. `bacteria` wakes friendly bacteria in the large intestine, which blow gas
// bubbles. `normal` lets one soft puff out at the bottom, with "8–14 times a day".

const AIR = [0, 1, 2, 3]
const BUGS = [[300, 170], [470, 220], [455, 330], [330, 345], [290, 260]]
const COIL = 'M340 230 C360 205 420 205 430 230 C440 255 360 255 370 280 C380 305 440 300 430 320 C420 340 360 340 350 320'

export default function Fart({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const air = focus === 'air'
  const bacteria = focus === 'bacteria'
  const normal = focus === 'normal'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="肚子裡的腸子和氣泡 The gut inside a tummy, with gas bubbles">
      <rect width="640" height="420" fill="#2E4A6B" />
      {/* the tummy */}
      <rect x="250" y="20" width="280" height="370" rx="110" fill="#F2B8A0" />
      {/* food pipe and stomach */}
      <path d="M380 20 V100" stroke="#E98B8B" strokeWidth="14" strokeLinecap="round" />
      <path d="M380 100 C440 90 480 120 460 160 C440 190 380 180 360 150 C350 130 360 105 380 100z" fill="#F48FB1" stroke="#C2577E" strokeWidth="3" />
      {/* large intestine: a frame around the small intestine */}
      <path d="M300 340 V180 H480 V350 H330" stroke={bacteria ? '#C77A2E' : '#D99A5B'} strokeWidth="30" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={COIL} stroke="#F7A8A8" strokeWidth="16" fill="none" strokeLinecap="round" />

      {/* food on the left */}
      <rect x="40" y="60" width="60" height="90" rx="8" fill="#BFE4FF" fillOpacity="0.6" stroke="#FFFFFF" strokeWidth="3" />
      {[0, 1, 2].map((i) => <circle key={i} cx={58 + i * 12} cy={130 - i * 22} r="4" fill="#FFFFFF" />)}
      {[0, 1, 2].map((i) => <ellipse key={i} cx={60 + i * 26} cy="250" rx="12" ry="8" fill="#B5543B" />)}
      <circle cx="150" cy="320" r="26" fill="#4CAF50" />
      <rect x="143" y="335" width="14" height="40" rx="5" fill="#8BC34A" />

      {air && AIR.map((i) => (
        <motion.circle key={i} r="9" fill="#FFFFFF" fillOpacity="0.7" stroke="#FFFFFF" strokeWidth="2"
          initial={{ cx: 380, cy: 0 }} transition={loop(3.2, i * 0.8)}
          animate={still ? { cx: 400 + i * 10, cy: 130 } : { cx: [380, 380, 410, 310, 310], cy: [0, 100, 140, 200, 330], opacity: [1, 1, 1, 1, 0] }} />
      ))}
      {bacteria && BUGS.map(([x, y], i) => (
        <motion.g key={i} initial={{ y: 0 }} animate={still ? { y: 0 } : { y: [0, -6, 0] }} transition={loop(1.4, i * 0.2)}>
          <rect x={x - 12} y={y - 7} width="24" height="14" rx="7" fill="#8E6CCF" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx={x - 4} cy={y - 1} r="2" fill="#FFFFFF" />
          <circle cx={x + 4} cy={y - 1} r="2" fill="#FFFFFF" />
        </motion.g>
      ))}
      {bacteria && BUGS.map(([x, y], i) => (
        <motion.circle key={`b${i}`} r="6" fill="#FFF3B0" initial={{ cx: x, cy: y - 12, opacity: 0 }} transition={loop(1.8, i * 0.3)}
          animate={still ? { cy: y - 22, opacity: 1 } : { cy: [y - 12, y - 36], opacity: [0, 1, 0] }} />
      ))}
      {normal && (
        <motion.g initial={{ scale: 0.6, opacity: 0 }} style={{ transformBox: 'view-box', originX: '390px', originY: '395px' }} transition={loop(2.4)}
          animate={still ? { scale: 1, opacity: 1 } : { scale: [0.6, 1.1, 1.2], opacity: [0, 1, 0] }}>
          <circle cx="370" cy="400" r="16" fill="#D9E3EC" />
          <circle cx="392" cy="394" r="20" fill="#D9E3EC" />
          <circle cx="414" cy="402" r="15" fill="#D9E3EC" />
        </motion.g>
      )}

      {air && <text x="20" y="40" className="label">吞下的空氣 Swallowed air</text>}
      {bacteria && (
        <>
          <text x="20" y="40" className="label">大腸裡的細菌 Gut bacteria</text>
          <text x="20" y="215" className="label">豆子 Beans</text>
        </>
      )}
      {normal && (
        <>
          <text x="20" y="40" className="label">放屁很正常 Farting is normal</text>
          <text x="20" y="395" className="label">一天 8–14 次 8–14 a day</text>
        </>
      )}
    </svg>
  )
}

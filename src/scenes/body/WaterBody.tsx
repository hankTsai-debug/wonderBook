import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A child drawn like a glass jar, filled more than half way with blue water.
// `body` makes the water wave and names it, `lose` sends water out as sweat drops from the forehead,
// puffs of breath from the mouth and a pee drop falling between the legs, and `drink` pours a glass of water
// into the mouth while the water level rises a little.

const SWEAT = [[268, 62], [372, 70], [252, 150]]
const BREATH = [0, 1, 2]
const SIP = [0, 1, 2, 3]

export default function WaterBody({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const body = focus === 'body'
  const lose = focus === 'lose'
  const drink = focus === 'drink'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  const level = drink ? 170 : 196
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="身體裡的水 A body filled with water">
      <rect width="640" height="420" fill="#2E4A6B" />
      <defs>
        <clipPath id="wb-body">
          <circle cx="320" cy="90" r="56" />
          <rect x="250" y="140" width="140" height="190" rx="50" />
          <rect x="262" y="300" width="44" height="90" rx="20" />
          <rect x="334" y="300" width="44" height="90" rx="20" />
        </clipPath>
      </defs>

      {/* the child, see-through like a jar */}
      <g clipPath="url(#wb-body)">
        <rect width="640" height="420" fill="#F6E3D4" />
        <motion.path fill={body ? '#3FA9F5' : '#5EB8F2'} initial={{ d: `M200 ${level} Q260 ${level - 10} 320 ${level} T440 ${level} V420 H200z` }}
          animate={still || !body
            ? { d: `M200 ${level} Q260 ${level - 10} 320 ${level} T440 ${level} V420 H200z` }
            : { d: [`M200 ${level} Q260 ${level - 12} 320 ${level} T440 ${level} V420 H200z`, `M200 ${level} Q260 ${level + 12} 320 ${level} T440 ${level} V420 H200z`, `M200 ${level} Q260 ${level - 12} 320 ${level} T440 ${level} V420 H200z`] }}
          transition={loop(2.4)} />
      </g>
      <circle cx="320" cy="90" r="56" fill="none" stroke="#FFFFFF" strokeWidth="4" />
      <rect x="250" y="140" width="140" height="190" rx="50" fill="none" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M262 326 V370 A20 20 0 0 0 306 370 V326 M334 326 V370 A20 20 0 0 0 378 370 V326" fill="none" stroke="#FFFFFF" strokeWidth="4" />
      <circle cx="300" cy="80" r="6" fill="#3B2A20" />
      <circle cx="340" cy="80" r="6" fill="#3B2A20" />
      <path d="M302 108 Q320 120 338 108" stroke="#3B2A20" strokeWidth="5" fill="none" strokeLinecap="round" />

      {lose && SWEAT.map(([x, y], i) => (
        <motion.path key={i} d={`M${x} ${y} q-8 12 0 16 q8 -4 0 -16z`} fill="#8FD3FF" stroke="#FFFFFF" strokeWidth="2"
          initial={{ x: 0, y: 0, opacity: 1 }} animate={still ? { x: i === 1 ? 14 : -14, y: 10 } : { x: [0, i === 1 ? 40 : -40], y: [0, 30], opacity: [1, 0] }}
          transition={loop(2, i * 0.5)} />
      ))}
      {lose && BREATH.map((i) => (
        <motion.circle key={i} r={8 + i * 3} fill="#FFFFFF" fillOpacity="0.5" initial={{ cx: 360, cy: 112, opacity: 0 }}
          animate={still ? { cx: 400 + i * 26, cy: 104, opacity: 1 } : { cx: [360, 470], cy: [112, 96], opacity: [0, 1, 0] }} transition={loop(2.4, i * 0.7)} />
      ))}
      {lose && (
        <>
          <motion.path d="M320 330 q-8 12 0 16 q8 -4 0 -16z" fill="#FFE066" stroke="#FFFFFF" strokeWidth="2" initial={{ y: 0, opacity: 1 }}
            animate={still ? { y: 30 } : { y: [0, 50], opacity: [1, 0] }} transition={loop(1.8)} />
          <text x="420" y="62" className="label">流汗 Sweat</text>
          <text x="440" y="142" className="label">呼氣 Breath</text>
          <text x="400" y="386" className="label">尿尿 Pee</text>
        </>
      )}

      {drink && (
        <>
          <motion.g initial={{ rotate: 0 }} animate={still ? { rotate: -20 } : { rotate: [0, -24, -24, 0] }} style={{ transformBox: 'view-box', originX: '470px', originY: '150px' }} transition={loop(3.6)}>
            <path d="M440 110 H500 L492 190 H448z" fill="#FFFFFF" fillOpacity="0.35" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M444 140 H496 L492 190 H448z" fill="#5EB8F2" />
          </motion.g>
          {SIP.map((i) => (
            <motion.circle key={i} r="6" fill="#8FD3FF" initial={{ cx: 440, cy: 116, opacity: 0 }}
              animate={still ? { cx: 380 - i * 8, cy: 114 } : { cx: [440, 346], cy: [116, 114], opacity: [0, 1, 0] }} transition={loop(1.6, i * 0.4)} />
          ))}
          <text x="420" y="240" className="label">口渴就喝水</text>
          <text x="420" y="268" className="label">Thirsty? Drink water</text>
        </>
      )}
      {body && (
        <>
          {/* on the left of the body, where the long English line fits */}
          <text x="232" y="230" textAnchor="end" className="label">一半以上是水</text>
          <text x="232" y="258" textAnchor="end" className="label">More than half is water</text>
          <path d="M238 236 L254 236" stroke="#FFFFFF" strokeWidth="3" />
        </>
      )}
    </svg>
  )
}

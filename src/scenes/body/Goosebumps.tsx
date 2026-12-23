import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Left: skin seen up close from the side, with three little hairs, each with a tiny muscle beside its root.
// Right: a fluffy round bird. `muscle` lights up the tiny muscles as they squeeze, so the hairs stand
// up and the skin bumps, `cold` drops snowflakes and a music note so the hairs stand up, and `fur`
// puffs out the bird's feathers with a warm layer of air around it.

const HAIRS = [80, 170, 260]
const SNOW = [0, 1, 2, 3, 4]

export default function Goosebumps({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const muscle = focus === 'muscle'
  const cold = focus === 'cold'
  const fur = focus === 'fur'
  const up = muscle || cold
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  // Hairs lie flat, then stand up while the muscle squeezes (held up if motion is reduced).
  const rise = <T,>(flat: T, high: T) => (still ? high : [flat, high, high, flat])
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="起雞皮疙瘩的皮膚和一隻蓬蓬的小鳥 Skin with goosebumps and a fluffy bird">
      <rect width="640" height="420" fill={cold ? '#2E5C7A' : '#2E4A6B'} />

      {/* the skin, close up */}
      <rect x="20" y="230" width="320" height="170" fill="#EFA98E" />
      {HAIRS.map((x, i) => (
        <g key={x}>
          <motion.path initial={false} fill="#F7C9B4"
            animate={up ? { d: rise(`M${x - 40} 230 Q${x} 230 ${x + 40} 230 V240 H${x - 40}z`, `M${x - 40} 230 Q${x} 196 ${x + 40} 230 V240 H${x - 40}z`) } : { d: `M${x - 40} 230 Q${x} 230 ${x + 40} 230 V240 H${x - 40}z` }}
            transition={loop(3, i * 0.2)} />
          <ellipse cx={x} cy="290" rx="10" ry="18" fill="#C9775C" />
          <motion.line x1={x} y1="290" stroke="#5A3A2A" strokeWidth="5" strokeLinecap="round" initial={false}
            animate={up ? { x2: rise(x + 70, x + 8), y2: rise(200, 150) } : { x2: x + 70, y2: 200 }} transition={loop(3, i * 0.2)} />
          <motion.path d={`M${x - 4} 298 L${x - 40} 246`} strokeLinecap="round" initial={false}
            animate={{ stroke: muscle ? '#FFD23F' : '#D9785B', strokeWidth: muscle ? 9 : 6 }} transition={{ duration: 0.4 }} />
        </g>
      ))}

      {cold && SNOW.map((i) => (
        <motion.text key={i} x={40 + i * 60} fontSize="28" fill="#FFFFFF" initial={{ y: 20, opacity: 1 }}
          animate={still ? { y: 80 + (i % 2) * 30 } : { y: [20, 190], opacity: [1, 1, 0] }} transition={loop(3, i * 0.5)}>❄</motion.text>
      ))}
      {cold && (
        <motion.text x="300" fontSize="40" fill="#FFD23F" initial={{ y: 100 }} animate={still ? { y: 100 } : { y: [100, 80, 100] }} transition={loop(1.6)}>♪</motion.text>
      )}

      {/* a fluffy bird */}
      {fur && (
        <motion.circle cx="500" cy="230" fill="#FFB26B" fillOpacity="0.35" initial={{ r: 110 }}
          animate={still ? { r: 120 } : { r: [100, 125, 125, 100] }} transition={loop(3)} />
      )}
      <motion.circle cx="500" cy="230" fill="#C8B8A6" stroke="#FFFFFF" strokeWidth="3" initial={{ r: 80 }}
        animate={fur ? { r: rise(80, 100) } : { r: 80 }} transition={loop(3)} />
      <circle cx="476" cy="210" r="8" fill="#3B2A20" />
      <circle cx="524" cy="210" r="8" fill="#3B2A20" />
      <path d="M490 232 L510 232 L500 248z" fill="#FFB238" />
      <path d="M480 312 V340 M520 312 V340" stroke="#FFB238" strokeWidth="6" strokeLinecap="round" />

      {muscle && (
        <>
          <text x="30" y="60" className="label">小肌肉把汗毛拉起來</text>
          <text x="30" y="88" className="label">Tiny muscles pull hairs up</text>
          <text x="30" y="380" className="label dark">小肌肉 Tiny muscle</text>
        </>
      )}
      {cold && <text x="30" y="380" className="label dark">冷的時候 When it is cold</text>}
      {fur && (
        <>
          <text x="380" y="60" className="label">蓬起來，好保暖</text>
          <text x="380" y="88" className="label">Fluffed up to stay warm</text>
        </>
      )}
      {!muscle && !cold && <text x="30" y="380" className="label dark">皮膚 Skin</text>}
    </svg>
  )
}

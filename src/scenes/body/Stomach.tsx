import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A child with the food path drawn inside: mouth, food pipe, stomach and a coiled gut. `chew` makes
// the jaw chomp an apple bite, `churn` makes the stomach squeeze and swirl the food, and `gut` sends
// food dots along the small intestine and into a red blood vessel.

const GUT = 'M270 300h100q22 0 22 18t-22 18h-100q-22 0-22 18t22 18h100'
const PIPE = { x: [320, 320, 322, 330], y: [118, 170, 210, 236] }
const SWIRL = [0, 1, 2, 3, 4]

export default function Stomach({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const chew = focus === 'chew'
  const churn = focus === 'churn'
  const gut = focus === 'gut'
  const loop = (duration: number, delay = 0) =>
    still ? { duration: 0 } : { duration, repeat: Infinity, ease: 'easeInOut' as const, delay }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="身體裡的胃和腸子 The stomach and gut inside the body">
      <rect width="640" height="420" fill="#3F6E3A" />
      {/* the child */}
      <rect x="215" y="150" width="210" height="300" rx="80" fill="#F6C9A8" />
      <circle cx="320" cy="78" r="56" fill="#F6C9A8" />
      <circle cx="300" cy="68" r="5" fill="#4A2F00" />
      <circle cx="340" cy="68" r="5" fill="#4A2F00" />
      {/* the mouth: it chomps for `chew` */}
      <motion.ellipse cx="320" cy="102" rx="16" fill="#9E3B3B" initial={{ ry: 4 }}
        animate={chew && !still ? { ry: [3, 10, 3] } : { ry: chew ? 8 : 4 }} transition={chew ? loop(0.6) : { duration: 0.3 }} />
      {chew && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <circle cx="410" cy="96" r="26" fill="#E8323A" />
          <path d="M410 70q4-12 12-14" stroke="#5B3A1A" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M386 92q10 8 0 18" fill="#3F6E3A" />
          {[0, 1, 2].map((i) => (
            <motion.circle key={i} r="4" fill="#FFF1C9" initial={{ cx: 336, cy: 104 }}
              animate={still ? { cx: 350, cy: 110 } : { cx: [336, 356 + i * 8], cy: [104, 126 + i * 6], opacity: [1, 0] }}
              transition={loop(0.9, i * 0.3)} />
          ))}
        </motion.g>
      )}
      {/* the food pipe */}
      <path d="M320 118V230" stroke="#E7A07A" strokeWidth="12" strokeLinecap="round" />
      {/* the stomach: it squeezes for `churn` */}
      <g transform="translate(345 255)">
        <motion.g initial={{ scale: 1, rotate: 0 }} animate={churn && !still ? { scale: [1, 0.9, 1.05, 1], rotate: [0, -4, 3, 0] } : { scale: churn ? 1.15 : 1 }}
          transition={churn ? loop(1.6) : { duration: 0.3 }}>
          <path d="M-25 -22C-5 -30 40 -26 42 6C44 34 6 44 -22 34C-38 28 -20 10 -32 -4C-38 -12 -34 -18 -25 -22Z"
            fill={churn ? '#FF8FA3' : '#F49AA8'} stroke="#C2185B" strokeWidth="3" />
          {churn && SWIRL.map((i) => (
            <motion.circle key={i} r="4" fill="#FFE08A"
              initial={{ cx: Math.cos(i * 1.3) * 16, cy: Math.sin(i * 1.3) * 12 }}
              animate={still ? {} : {
                cx: [0, 1, 2, 3, 0].map((k) => Math.cos(i * 1.3 + k * 1.6) * 18),
                cy: [0, 1, 2, 3, 0].map((k) => Math.sin(i * 1.3 + k * 1.6) * 12),
              }}
              transition={loop(2, i * 0.15)} />
          ))}
        </motion.g>
      </g>
      {/* the coiled small intestine and a blood vessel beside it */}
      <path d={GUT} fill="none" stroke={gut ? '#FFB36B' : '#E9A77A'} strokeWidth={gut ? 16 : 13} strokeLinecap="round" />
      <path d="M372 270q10 10 0 30" stroke="#E9A77A" strokeWidth="10" fill="none" />
      {gut && <path d="M240 290V402" stroke="#E8223A" strokeWidth="8" strokeLinecap="round" />}
      {gut && [0, 1, 2, 3].map((i) => (
        <motion.circle key={i} r="5" fill="#FFE08A" stroke="#8A5A00" strokeWidth="1.5"
          initial={{ cx: 270, cy: 300 }}
          animate={still ? { cx: 330, cy: 336 } : { cx: [270, 370, 370, 270, 270, 370], cy: [300, 300, 336, 336, 372, 372] }}
          transition={still ? { duration: 0 } : { duration: 4, repeat: Infinity, ease: 'linear', delay: i }} />
      ))}
      {gut && [0, 1, 2].map((i) => (
        <motion.circle key={`b${i}`} r="4" fill="#FFE08A" initial={{ cx: 240, cy: 400 }}
          animate={still ? { cx: 240, cy: 340 } : { cy: [400, 290] }}
          transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, ease: 'linear', delay: i * 0.8 }} />
      ))}
      {chew && <text x="190" y="110" textAnchor="middle" className="label">嘴巴 Mouth</text>}
      {churn && <text x="500" y="250" textAnchor="middle" className="label">胃 Stomach</text>}
      {gut && (
        <>
          <text x="510" y="345" textAnchor="middle" className="label">小腸 Small intestine</text>
          <text x="120" y="345" textAnchor="middle" className="label">血液 Blood</text>
        </>
      )}
      {/* the food pipe dot that falls when chewing is done */}
      {chew && !still && (
        <motion.circle r="5" fill="#FFF1C9" initial={{ cx: 320, cy: 118 }} animate={{ cx: PIPE.x, cy: PIPE.y }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeIn', delay: 0.8 }} />
      )}
    </svg>
  )
}

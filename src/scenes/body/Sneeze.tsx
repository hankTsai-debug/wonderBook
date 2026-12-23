import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Left: the inside of a nose, cut open from the side, with a sticky green lining and little hairs at the
// nostril. Right: a child with an arm at the side. `mucus` floats dust into the nose, where the lining holds it.
// `sneeze` blasts the dust back out of the nostril, fast. `elbow` bends the child's arm so a sneeze lands
// in the elbow.

const DUST = [0, 1, 2, 3, 4]
const HAIRS = [0, 1, 2, 3, 4]
const SPRAY = [0, 1, 2, 3]

export default function Sneeze({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const mucus = focus === 'mucus'
  const sneeze = focus === 'sneeze'
  const elbow = focus === 'elbow'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="打噴嚏的小朋友和鼻子裡面 A child sneezing, and the inside of a nose">
      <rect width="640" height="420" fill="#2E4A6B" />
      {/* the nose, cut open: a tube from the nostril (bottom left) up and back to the throat */}
      <path d="M40 330 C40 250 120 120 220 90 H340 V160 H250 C190 180 140 260 130 330z" fill="#F2B8A0" />
      <path d="M70 330 C75 260 140 150 225 118 H340 V138 H240 C180 160 120 250 110 330z"
        fill={mucus ? '#B9E27A' : '#D7EFA8'} stroke={mucus ? '#FFFFFF' : 'none'} strokeWidth="3" />
      {HAIRS.map((i) => <line key={i} x1={74 + i * 8} y1="330" x2={70 + i * 8} y2="300" stroke="#7A4E2D" strokeWidth="3" strokeLinecap="round" />)}

      {mucus && DUST.map((i) => (
        <motion.circle key={i} r="6" fill="#9AA5B1" initial={{ cx: 60 + i * 12, cy: 410 }} transition={still ? { duration: 0 } : { duration: 2.5, delay: i * 0.4, repeat: Infinity, repeatDelay: 1 }}
          animate={still ? { cx: 110 + i * 22, cy: 250 - i * 30 } : { cx: [60 + i * 12, 110 + i * 22], cy: [410, 250 - i * 30] }} />
      ))}
      {sneeze && DUST.map((i) => (
        <motion.circle key={i} r="6" fill="#9AA5B1" initial={{ cx: 120, cy: 260 }} transition={loop(1, i * 0.15)}
          animate={still ? { cx: 40 + i * 20, cy: 390 } : { cx: [140 - i * 5, 20 + i * 18], cy: [230, 410], opacity: [1, 0] }} />
      ))}
      {sneeze && [0, 1, 2].map((k) => (
        <motion.line key={k} x1={50 - k * 12} y1={350 + k * 10} x2={20 - k * 12} y2={390 + k * 10} stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"
          initial={{ opacity: 0.3 }} animate={still ? { opacity: 1 } : { opacity: [0.3, 1, 0.3] }} transition={loop(0.6, k * 0.1)} />
      ))}

      {/* the child: head, body and an arm that bends so the elbow covers the nose */}
      <rect x="440" y="230" width="110" height="150" rx="40" fill="#4F8BD6" />
      <circle cx="495" cy="170" r="62" fill="#F2B8A0" />
      <path d="M440 140 C450 100 540 100 550 140" stroke="#5B3A1E" strokeWidth="18" fill="none" strokeLinecap="round" />
      <circle cx="475" cy="165" r="6" fill="#2E2050" />
      <circle cx="515" cy="165" r="6" fill="#2E2050" />
      <ellipse cx="495" cy="185" rx="10" ry="8" fill="#E39A82" />
      {/* a magnifier ring on the child's nose, joined to the big cut-open nose on the left */}
      <circle cx="495" cy="185" r="24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="7 6" />
      <path d="M472 176 L344 92 M474 196 L344 158" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="7 6" opacity="0.7" />
      <text x="140" y="62" className="label">鼻子裡面 Inside the nose</text>
      {!elbow && <rect x="428" y="250" width="34" height="110" rx="17" fill="#3F78C4" />}
      {elbow && (
        <motion.path d="M452 262 L505 210 L455 145" stroke="#3F78C4" strokeWidth="32" fill="none" strokeLinecap="round" strokeLinejoin="round"
          initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }} />
      )}
      {elbow && SPRAY.map((i) => (
        <motion.circle key={i} r="4" fill="#BFE4FF" initial={{ cx: 495, cy: 188 }} transition={loop(1.2, i * 0.2)}
          animate={still ? { cx: 490 + i * 5, cy: 198 } : { cx: [495, 488 + i * 6], cy: [188, 200], opacity: [1, 0] }} />
      ))}

      {mucus && (
        <>
          <text x="170" y="250" className="label">鼻涕 Snot</text>
          <text x="150" y="400" className="label">灰塵被黏住 Dust gets stuck</text>
        </>
      )}
      {sneeze && <text x="180" y="300" className="label">哈啾！Achoo!</text>}
      {elbow && <text x="300" y="400" className="label">用手肘擋 Sneeze into your elbow</text>}
    </svg>
  )
}

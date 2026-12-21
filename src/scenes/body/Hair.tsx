import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Left: a hair in its follicle under the skin, with new cells at the bottom pushing the hair up.
// Right: an eye with its brow and lashes. `root` shows the cells rising, `cut` snips the tip with
// scissors (no nerves, so no pain), and `guard` bounces dust off the lashes and brow.

const CELLS = [0, 1, 2, 3]
const DUST = [0, 1, 2, 3, 4]

export default function Hair({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const root = focus === 'root'
  const cut = focus === 'cut'
  const guard = focus === 'guard'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="毛囊裡的頭髮，和有睫毛的眼睛 A hair in its follicle, and an eye with lashes">
      <rect width="640" height="420" fill="#2E4A6B" />
      {/* skin and the follicle */}
      <rect x="0" y="200" width="330" height="220" fill="#F5B9A6" />
      <rect x="0" y="200" width="330" height="18" fill="#EFA88F" />
      <path d="M140 205 C128 270 130 330 150 370 C170 392 200 392 210 370 C226 330 224 270 214 205z" fill="#E48C7A" />
      <ellipse cx="180" cy="372" rx="26" ry="18" fill="#C0485A" />
      <path d="M180 410 L180 388" stroke="#D7263D" strokeWidth="6" />
      {/* the hair shaft */}
      <path d="M180 365 L180 60" stroke="#3A2A20" strokeWidth="16" strokeLinecap="round" />
      {cut && (
        <motion.rect x="172" y="42" width="16" height="40" rx="6" fill="#3A2A20" initial={{ y: 0, rotate: 0, opacity: 1 }}
          animate={still ? { y: 0 } : { y: [0, 0, 150], rotate: [0, 0, 50], opacity: [1, 1, 0] }} transition={loop(2.6)} />
      )}
      {cut && (
        <motion.g initial={{ rotate: 0 }} animate={still ? { rotate: 0 } : { rotate: [0, -18, 0] }}
          style={{ originX: '230px', originY: '92px' }} transition={loop(1.3)}>
          <path d="M228 90 L150 70 L152 80z" fill="#9AA5B1" />
          <path d="M228 94 L150 114 L152 104z" fill="#7C8794" />
          <circle cx="250" cy="76" r="14" fill="none" stroke="#E2554F" strokeWidth="6" />
          <circle cx="250" cy="108" r="14" fill="none" stroke="#E2554F" strokeWidth="6" />
        </motion.g>
      )}
      {root && CELLS.map((i) => (
        <motion.circle key={i} r="7" fill="#FFD23F" stroke="#B07D00" strokeWidth="2" initial={{ cx: 180, cy: 368 }}
          animate={still ? { cx: 180, cy: 300 } : { cy: [368, 220] , opacity: [1, 0] }} transition={loop(2.4, i * 0.6)} />
      ))}
      {/* the eye, brow and lashes */}
      <path d="M400 150 Q490 110 590 150" stroke="#3A2A20" strokeWidth="16" fill="none" strokeLinecap="round" />
      <ellipse cx="495" cy="230" rx="95" ry="52" fill="#FFFFFF" stroke="#C98F7A" strokeWidth="4" />
      <circle cx="495" cy="230" r="34" fill="#5B8C3A" />
      <circle cx="495" cy="230" r="16" fill="#1B1B1B" />
      <circle cx="505" cy="220" r="6" fill="#FFFFFF" />
      {[-70, -45, -20, 5, 30, 55, 75].map((dx) => (
        <line key={dx} x1={495 + dx} y1={230 - Math.sqrt(Math.max(0, 1 - (dx / 95) ** 2)) * 52}
          x2={495 + dx * 1.15} y2={230 - Math.sqrt(Math.max(0, 1 - (dx / 95) ** 2)) * 52 - 22} stroke="#3A2A20" strokeWidth="5" strokeLinecap="round" />
      ))}
      {guard && DUST.map((i) => (
        <motion.circle key={i} r="6" fill="#B8A27A" initial={{ cx: 430 + i * 30, cy: 40 }}
          animate={still ? { cx: 430 + i * 30, cy: 110 } : { cy: [40, i % 2 ? 130 : 160, 60], cx: [430 + i * 30, 420 + i * 34, 380 + i * 40] }}
          transition={loop(2.4, i * 0.4)} />
      ))}
      {root && (
        <>
          <text x="345" y="330" className="label">毛囊 Follicle</text>
          <path d="M340 324 L222 300" stroke="#FFFFFF" strokeWidth="3" />
          <text x="345" y="392" className="label">新細胞 New cells</text>
          <path d="M340 386 L210 372" stroke="#FFFFFF" strokeWidth="3" />
        </>
      )}
      {cut && (
        <>
          <text x="345" y="340" className="label">沒有神經 No nerves</text>
          <text x="345" y="372" className="label">不會痛 No pain</text>
        </>
      )}
      {guard && (
        <>
          <text x="495" y="330" textAnchor="middle" className="label">睫毛 Eyelashes</text>
          <text x="495" y="100" textAnchor="middle" className="label">眉毛 Eyebrow</text>
        </>
      )}
    </svg>
  )
}

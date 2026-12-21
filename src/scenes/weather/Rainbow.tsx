import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A rainbow after rain, with the Sun behind a child. `colors` draws the seven bands, `drops` shows
// sunlight bending and bouncing inside one big raindrop, and `double` adds a fainter second bow
// above, with its colors the other way round.

const COLORS = ['#E8503A', '#F28C28', '#F5CE3A', '#4CB050', '#3F8CE0', '#4B4FB0', '#8E5AC8']
const CX = 380
const CY = 420
const arc = (r: number) => `M${CX - r} ${CY}A${r} ${r} 0 0 1 ${CX + r} ${CY}`
const RAIN = [[520, 120], [560, 150], [600, 110], [540, 200], [590, 230], [620, 180]]

export default function Rainbow({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const drops = focus === 'drops'
  const double = focus === 'double'
  const colors = focus === 'colors'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="雨後的彩虹 A rainbow after the rain">
      <rect width="640" height="420" fill="#3C7BC4" />
      <motion.circle cx={70} cy={70} r={38} fill="#FFB020"
        animate={{ scale: colors ? 1.2 : 1 }} transition={{ type: 'spring', stiffness: 160, damping: 12 }} />
      {/* Rain falls from a cloud on the far side of the sky. */}
      {RAIN.map(([x, y], i) => (
        <motion.line key={i} x1={x} x2={x - 6} y1={y} y2={y + 18} stroke="#CFE3F7" strokeWidth="3" strokeLinecap="round"
          animate={still ? { opacity: 0.8 } : { opacity: [0, 0.9, 0], y: [0, 30, 60] }}
          transition={still ? { duration: 0 } : { duration: 1.4, delay: i * 0.2, repeat: Infinity, ease: 'linear' }} />
      ))}
      <g fill="#DDE6F2">
        <ellipse cx="570" cy="80" rx="90" ry="28" />
        <circle cx="540" cy="62" r="30" />
        <circle cx="590" cy="54" r="34" />
      </g>
      {/* The second bow: fainter, red on the inside. */}
      {double && [...COLORS].reverse().map((c, i) => (
        <motion.path key={c} d={arc(330 - i * 9)} stroke={c} strokeWidth="9" fill="none"
          initial={{ pathLength: still ? 1 : 0, opacity: 0.45 }} animate={{ pathLength: 1, opacity: 0.45 }}
          transition={still ? { duration: 0 } : { duration: 1.2, delay: i * 0.05 }} />
      ))}
      {/* The main bow: red on the outside. */}
      {COLORS.map((c, i) => (
        <motion.path key={c} d={arc(250 - i * 13)} stroke={c} fill="none"
          initial={{ pathLength: still ? 1 : 0 }}
          animate={{ pathLength: 1, strokeWidth: colors ? 15 : 13, opacity: drops ? 0.4 : 1 }}
          transition={still ? { duration: 0 } : { duration: 1.4, delay: i * 0.08 }} />
      ))}
      <path d="M0 380c100-20 200-10 320 0s220 10 320-6v46H0z" fill="#3D7A2E" />
      {/* A child stands with the Sun behind and looks at the bow. */}
      <g>
        <circle cx="120" cy="330" r="12" fill="#F2C9A0" />
        <rect x="110" y="344" width="20" height="30" rx="6" fill="#5B4BB0" />
        <rect x="111" y="372" width="7" height="16" rx="3" fill="#33291F" />
        <rect x="122" y="372" width="7" height="16" rx="3" fill="#33291F" />
      </g>
      {/* One raindrop, drawn big, with the light path inside. */}
      {drops && (
        <motion.g initial={{ opacity: 0, scale: still ? 1 : 0.6 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: still ? 0 : 0.6 }}>
          <circle cx="470" cy="220" r="90" fill="#BFE3FF" opacity={0.85} stroke="#FFFFFF" strokeWidth="4" />
          <motion.path d="M240 160L404 176L520 296L390 262" stroke="#FFFFFF" strokeWidth="6" fill="none"
            strokeLinejoin="round" strokeLinecap="round"
            initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }}
            transition={still ? { duration: 0 } : { duration: 1.6, delay: 0.4 }} />
          {COLORS.map((c, i) => (
            <motion.line key={c} x1={390} y1={262} x2={280} y2={290 + i * 10} stroke={c} strokeWidth="5" strokeLinecap="round"
              initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }}
              transition={still ? { duration: 0 } : { duration: 0.4, delay: 2 }} />
          ))}
        </motion.g>
      )}
      {colors && <text x={380} y={140} textAnchor="middle" className="label">七種顏色 Seven colours</text>}
      {drops && <text x={470} y={350} textAnchor="middle" className="label">雨滴 Raindrop</text>}
      {double && <text x={300} y={60} textAnchor="middle" className="label">第二道彩虹 Second rainbow</text>}
    </svg>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A child seen from the side, sitting on the floor with one foot tucked under the bottom, and a yellow
// nerve from the foot up the leg and the back to the brain. `squeeze` presses down on the foot, so the
// little messages from the toes stop at the squeeze and the brain wonders "?". `tingle` stands the child
// up: the messages rush all the way to the brain again and the foot sparkles with prickles. `move` shows
// the child stretching the arms up and wiggling the foot.

const NERVE = '#FFD23F'
const SKIN = '#F2B8A0'
const DOTS = [0, 1, 2]
const SPARKS = [[-26, -14], [-6, -24], [18, -16], [30, 2], [-30, 8]]

export default function Numb({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const tingle = focus === 'tingle'
  const move = focus === 'move'
  const sitting = !tingle && !move
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="坐在腳上的小朋友和腳裡的神經 A child sitting on one foot, with the nerve in the leg">
      <rect width="640" height="420" fill="#2E4A6B" />
      <rect y="360" width="640" height="60" fill="#8A6A4A" />

      {sitting && (
        <>
          {/* the child sits with the right foot tucked under the bottom */}
          <path d="M262 304 L378 312" stroke="#4F8BD6" strokeWidth="32" strokeLinecap="round" />
          <path d="M378 330 L244 342" stroke={SKIN} strokeWidth="26" strokeLinecap="round" />
          <ellipse cx="222" cy="345" rx="26" ry="12" fill={SKIN} />
          <rect x="216" y="180" width="70" height="128" rx="30" fill="#E86A5C" />
          <path d="M262 206 L360 294" stroke={SKIN} strokeWidth="18" strokeLinecap="round" />
          <circle cx="252" cy="138" r="42" fill={SKIN} />
          <circle cx="270" cy="132" r="5" fill="#2E2E2E" />
          <path d="M262 156 Q272 162 282 154" stroke="#2E2E2E" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* the nerve: brain, back, thigh, shin, foot */}
          <path d="M246 124 L242 296 L372 312 L246 338 L206 346" stroke={NERVE} strokeWidth="6" fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="246" cy="124" r="10" fill="#FF8FB1" stroke="#D9668A" strokeWidth="3" />
          {/* the squeeze: the body's weight presses on the foot */}
          <motion.circle cx="238" cy="342" r="20" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="6 5"
            initial={{ opacity: 1 }} animate={still ? { opacity: 1 } : { opacity: [1, 0.3, 1] }} transition={loop(1.4)} />
          {DOTS.map((i) => (
            <motion.circle key={i} r="6" fill="#FFFFFF" stroke="#B07D00" strokeWidth="2" initial={{ cx: 200, cy: 347, opacity: 1 }}
              animate={still ? { cx: 222, cy: 344 } : { cx: [200, 230], cy: [347, 343], opacity: [1, 1, 0] }} transition={loop(1.8, i * 0.6)} />
          ))}
          <circle cx="306" cy="78" r="22" fill="#FFFFFF" />
          <text x="306" y="88" textAnchor="middle" fontSize="28" fontWeight="700" fill="#2E4A6B">?</text>
          {focus === 'squeeze' && (
            <>
              <path d="M300 382 L254 352" stroke="#FFFFFF" strokeWidth="3" />
              <text x="300" y="400" className="label">神經被壓住 Nerve squeezed</text>
              <text x="330" y="64" className="label">訊息傳不到 No messages</text>
            </>
          )}
        </>
      )}

      {!sitting && (
        <>
          {/* the child stands up; `move` lifts the arms and wiggles the right foot */}
          <rect x="290" y="128" width="64" height="130" rx="28" fill="#E86A5C" />
          <path d="M306 254 L302 366 M338 254 L344 366" stroke="#4F8BD6" strokeWidth="24" strokeLinecap="round" />
          <ellipse cx="290" cy="372" rx="22" ry="10" fill={SKIN} />
          <motion.g initial={{ rotate: 0 }} animate={move && !still ? { rotate: [0, -16, 10, 0] } : { rotate: 0 }} transition={loop(1.2)}
            style={{ transformBox: 'view-box', originX: '344px', originY: '366px' }}>
            <ellipse cx="358" cy="372" rx="22" ry="10" fill={SKIN} />
          </motion.g>
          <path d={move ? 'M296 146 L262 60 M348 146 L382 60' : 'M296 146 L270 236 M348 146 L374 236'} stroke={SKIN} strokeWidth="16" strokeLinecap="round" />
          <circle cx="322" cy="88" r="42" fill={SKIN} />
          <circle cx="308" cy="84" r="5" fill="#2E2E2E" />
          <circle cx="336" cy="84" r="5" fill="#2E2E2E" />
          <path d="M306 104 Q322 118 338 104" stroke="#2E2E2E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M322 62 L322 250 L344 366" stroke={NERVE} strokeWidth="6" fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="322" cy="62" r="10" fill="#FF8FB1" stroke="#D9668A" strokeWidth="3" />
          {tingle && DOTS.map((i) => (
            <motion.circle key={i} r="6" fill="#FFFFFF" stroke="#B07D00" strokeWidth="2" initial={{ cx: 344, cy: 366, opacity: 1 }}
              animate={still ? { cx: 322, cy: 200 } : { cx: [344, 322, 322], cy: [366, 250, 62], opacity: [1, 1, 0] }} transition={loop(1.5, i * 0.5)} />
          ))}
          {tingle && SPARKS.map(([dx, dy], i) => (
            <motion.path key={i} d={`M${358 + dx} ${372 + dy} l-5 0 m5 -5 l0 10 m0 -5 l5 0`} stroke={NERVE} strokeWidth="3" strokeLinecap="round"
              initial={{ opacity: 1 }} animate={still ? { opacity: 1 } : { opacity: [0, 1, 0] }} transition={loop(0.9, i * 0.18)} />
          ))}
          {tingle && <text x="400" y="330" className="label">刺刺麻麻 Tingly</text>}
          {move && (
            <>
              <text x="410" y="200" className="label">伸一伸 Stretch</text>
              <text x="410" y="330" className="label">動一動 Wiggle</text>
            </>
          )}
        </>
      )}
      <text x="40" y="400" className="label">神經 Nerve</text>
      <rect x="150" y="390" width="40" height="6" rx="3" fill={NERVE} />
    </svg>
  )
}

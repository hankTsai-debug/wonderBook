import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A sleepy child's face, with a friend who joins in for `catch`. `stretch` opens the mouth wide while a long breath
// goes in, then lets it out; `catch` has the friend yawn a moment after the child does; `why` brings
// out the night sky and two thought bubbles with ideas scientists are still testing.

const BREATH = [0, 1, 2, 3]
const STARS = [[430, 40], [520, 70], [600, 30], [470, 110]]

function Face({ cx, cy, r, open, delay, still }: { cx: number; cy: number; r: number; open: boolean; delay: number; still: boolean }) {
  const mouth = still ? { ry: open ? r * 0.36 : r * 0.06 } : open ? { ry: [r * 0.06, r * 0.06, r * 0.4, r * 0.4, r * 0.06] } : { ry: r * 0.06 }
  const time = still || !open ? { duration: 0.3 } : { duration: 4, repeat: Infinity, delay, times: [0, 0.1, 0.35, 0.75, 1] }
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#F6C9A8" />
      <path d={`M${cx - r} ${cy - r * 0.2} Q${cx - r} ${cy - r * 1.1} ${cx} ${cy - r} Q${cx + r} ${cy - r * 1.1} ${cx + r} ${cy - r * 0.2} Q${cx} ${cy - r * 0.8} ${cx - r} ${cy - r * 0.2}z`} fill="#4A2F00" />
      {[-1, 1].map((s) => (
        <path key={s} d={`M${cx + s * r * 0.38 - r * 0.16} ${cy - r * 0.12} Q${cx + s * r * 0.38} ${cy - r * 0.02} ${cx + s * r * 0.38 + r * 0.16} ${cy - r * 0.12}`}
          stroke="#4A2F00" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" />
      ))}
      <motion.ellipse cx={cx} cy={cy + r * 0.42} rx={r * 0.24} fill="#7A1E2E" initial={{ ry: r * 0.06 }} animate={mouth} transition={time} />
    </g>
  )
}

export default function Yawn({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const stretch = focus === 'stretch'
  const catching = focus === 'catch'
  const why = focus === 'why'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一個想睡的小朋友和朋友在打哈欠 A sleepy child and a friend yawning">
      <rect width="640" height="420" fill={why ? '#1B2A4A' : '#2E4A6B'} />
      {why && (
        <>
          <path d="M560 60 A34 34 0 1 1 520 100 A26 26 0 1 0 560 60z" fill="#FFE29A" />
          {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#FFFFFF" />)}
        </>
      )}

      <Face cx={220} cy={230} r={130} open={stretch || catching || why} delay={0} still={still} />
      {catching && <Face cx={500} cy={280} r={80} open delay={1.2} still={still} />}

      {stretch && BREATH.map((i) => (
        <motion.circle key={i} r="7" fill="#FFFFFF" fillOpacity="0.8" initial={{ cx: 60, cy: 120, opacity: 0 }}
          animate={still ? { cx: 120 + i * 20, cy: 200 + i * 20, opacity: 1 } : { cx: [60, 150, 210], cy: [120, 220, 285], opacity: [0, 1, 0] }}
          transition={loop(4, i * 0.3)} />
      ))}
      {stretch && (
        <>
          {[-1, 1].map((s) => (
            <motion.path key={s} d={`M${220 + s * 150} 300 l${s * 30} -40`} stroke="#FFD23F" strokeWidth="6" strokeLinecap="round" initial={{ opacity: 0 }}
              animate={still ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0] }} transition={{ ...loop(4), times: [0, 0.2, 0.35, 0.75, 1] }} />
          ))}
          <text x="20" y="40" className="label">吸一口長長的氣 A long, deep breath</text>
          <text x="400" y="400" className="label">4–7 秒 seconds</text>
        </>
      )}
      {catching && (
        <>
          <path d="M360 200 Q400 170 440 200" stroke="#FFD23F" strokeWidth="5" fill="none" strokeDasharray="8 6" />
          <path d="M432 190 L442 202 L428 206" stroke="#FFD23F" strokeWidth="5" fill="none" strokeLinecap="round" />
          <text x="20" y="40" className="label">哈欠會傳染 Yawns are catching</text>
        </>
      )}
      {why && (
        <>
          <circle cx="372" cy="150" r="8" fill="#FFFFFF" />
          <circle cx="392" cy="128" r="12" fill="#FFFFFF" />
          <rect x="380" y="150" width="250" height="56" rx="26" fill="#FFFFFF" />
          <text x="396" y="186" className="label dark">保持清醒？ Stay awake?</text>
          <rect x="380" y="220" width="250" height="56" rx="26" fill="#FFFFFF" />
          <text x="390" y="256" className="label dark">大腦降溫？ Cool the brain?</text>
          <text x="20" y="40" className="label">累了、無聊 Tired or bored</text>
          <text x="300" y="404" className="label">科學家還在研究 Still finding out</text>
        </>
      )}
    </svg>
  )
}

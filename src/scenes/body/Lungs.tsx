import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Two lungs in a chest that fill and empty while the diaphragm under them moves down and up.
// `oxygen` sends oxygen in and carbon dioxide out, `diaphragm` lights up the breathing muscle, and
// `alveoli` shows the branching tubes and a close-up of the tiny air sacs.

const BREATH = 4
const IN = [{ x: [320, 320, 265], y: [70, 175, 240] }, { x: [320, 320, 375], y: [70, 175, 240] }]
const OUT = [{ x: [265, 320, 320], y: [250, 175, 70] }, { x: [375, 320, 320], y: [250, 175, 70] }]
const SACS = [[520, 290], [545, 278], [568, 292], [530, 316], [556, 318], [542, 340], [580, 316]]

export default function Lungs({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const oxygen = focus === 'oxygen'
  const muscle = focus === 'diaphragm'
  const sacs = focus === 'alveoli'
  const breathe = still ? { duration: 0 } : { duration: BREATH, repeat: Infinity, ease: 'easeInOut' as const }
  const flow = (delay: number) => (still ? { duration: 0 } : { duration: 2, repeat: Infinity, ease: 'linear' as const, delay })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="胸口裡的兩個肺 Two lungs inside the chest">
      <rect width="640" height="420" fill="#1F5F7A" />
      <circle cx="320" cy="30" r="50" fill="#F6C9A8" />
      <rect x="210" y="90" width="220" height="360" rx="80" fill="#F6C9A8" />
      <rect x="312" y="60" width="16" height="115" rx="6" fill="#F7A8B8" stroke="#C2185B" strokeWidth="2" />
      <motion.g animate={still ? { scale: 1 } : { scale: [1, 1.1, 1] }} transition={breathe}>
        <path d="M300 175Q240 165 225 230Q215 300 250 315Q290 320 300 300Z" fill="#FF9DB5" />
        <path d="M340 175Q400 165 415 230Q425 300 390 315Q350 320 340 300Z" fill="#FF9DB5" />
        <motion.path d="M320 172L292 196L268 230L250 266M268 230L284 276M292 196L300 240M320 172L348 196L372 230L390 266M372 230L356 276M348 196L340 240"
          fill="none" strokeLinecap="round" strokeLinejoin="round" initial={false}
          animate={{ stroke: sacs ? '#FFD23F' : '#C2185B', strokeWidth: sacs ? 6 : 4 }} transition={{ duration: 0.4 }} />
      </motion.g>
      <motion.g animate={still ? { y: 0 } : { y: [0, 16, 0] }} transition={breathe}>
        <motion.path d="M215 330Q320 290 425 330" fill="none" strokeLinecap="round" initial={false}
          animate={{ stroke: muscle ? '#FFD23F' : '#C2185B', strokeWidth: muscle ? 16 : 10 }} transition={{ duration: 0.4 }} />
      </motion.g>
      {oxygen && IN.map((p, i) => (
        <motion.circle key={`in-${i}`} r="8" fill="#5EC8FF" stroke="#FFFFFF" strokeWidth="2"
          initial={{ cx: p.x[1], cy: p.y[1] }}
          animate={still ? { cx: p.x[2], cy: p.y[2] - 30 } : { cx: p.x, cy: p.y }} transition={flow(i * 0.5)} />
      ))}
      {oxygen && OUT.map((p, i) => (
        <motion.circle key={`out-${i}`} r="8" fill="#B9A6D9" stroke="#FFFFFF" strokeWidth="2"
          initial={{ cx: p.x[1], cy: p.y[1] }}
          animate={still ? { cx: p.x[0], cy: p.y[0] + 20 } : { cx: p.x, cy: p.y }} transition={flow(1 + i * 0.5)} />
      ))}
      {oxygen && (
        <>
          <circle cx="140" cy="60" r="9" fill="#5EC8FF" stroke="#FFFFFF" strokeWidth="2" />
          <text x="255" y="34" textAnchor="end" className="label">氧氣 Oxygen</text>
          <circle cx="500" cy="60" r="9" fill="#B9A6D9" stroke="#FFFFFF" strokeWidth="2" />
          <text x="385" y="34" className="label">二氧化碳 Carbon dioxide</text>
        </>
      )}
      {muscle && <text x="320" y="390" textAnchor="middle" className="label dark">橫膈膜 Diaphragm</text>}
      {sacs && (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
          <path d="M392 262L476 300" stroke="#FFD23F" strokeWidth="3" strokeDasharray="6 6" />
          <circle cx="545" cy="305" r="72" fill="#FFE3EA" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M545 236V270M545 270L520 290M545 270L568 292" stroke="#C2185B" strokeWidth="5" strokeLinecap="round" fill="none" />
          <motion.g animate={still ? { scale: 1 } : { scale: [1, 1.08, 1] }} transition={breathe}>
            {SACS.map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} r="13" fill="#FF9DB5" stroke="#E8223A" strokeWidth="2" />
                <path d={`M${x - 9} ${y + 4}q9 6 18 0`} stroke="#E8223A" strokeWidth="1.5" fill="none" />
              </g>
            ))}
          </motion.g>
          <text x="545" y="406" textAnchor="middle" className="label">肺泡 Alveoli</text>
        </motion.g>
      )}
    </svg>
  )
}

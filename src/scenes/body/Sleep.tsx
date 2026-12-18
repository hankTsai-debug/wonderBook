import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from '../physics/Label.tsx'

// A child asleep in bed at night. `hours` lights up the clock and turns its hand, `memory` sends
// little ideas into the child's head, and `grow` makes the child a little longer next to a ruler.

const STARS = [[420, 50], [500, 90], [610, 40], [380, 110], [590, 130]]
const IDEAS = [
  { x: 250, text: 'ABC' },
  { x: 330, text: '★' },
  { x: 410, text: '123' },
]

export default function Sleep({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const hours = focus === 'hours'
  const memory = focus === 'memory'
  const grow = focus === 'grow'
  const loop = (duration: number, delay = 0) =>
    still ? { duration: 0 } : { duration, repeat: Infinity, ease: 'easeInOut' as const, delay }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="晚上在床上睡覺的小朋友 A child asleep in bed at night">
      <rect width="640" height="420" fill="#1E2A5A" />
      <circle cx="540" cy="70" r="34" fill="#FFF3B0" />
      <circle cx="556" cy="60" r="30" fill="#1E2A5A" />
      {STARS.map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r="3" fill="#FFF3B0"
          animate={still ? { opacity: 1 } : { opacity: [0.4, 1, 0.4] }} transition={loop(2.4, i * 0.4)} />
      ))}

      {/* Clock */}
      <motion.circle cx="110" cy="100" r="58" fill="#FFFFFF" initial={false}
        animate={{ stroke: hours ? '#FFD23F' : '#9FB0E0', strokeWidth: hours ? 10 : 5 }} transition={{ duration: 0.4 }} />
      {[0, 90, 180, 270].map((a) => (
        <rect key={a} x="108" y="48" width="4" height="10" fill="#1E2A5A" transform={`rotate(${a} 110 100)`} />
      ))}
      <motion.path d="M110 100V70" stroke="#1E2A5A" strokeWidth="5" strokeLinecap="round"
        style={{ originX: 0.5, originY: 1 }}
        animate={hours && !still ? { rotate: 360 } : { rotate: 0 }}
        transition={hours && !still ? { duration: 4, repeat: Infinity, ease: 'linear' } : { duration: 0.3 }} />
      <path d="M110 100H132" stroke="#E8223A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="110" cy="100" r="5" fill="#1E2A5A" />

      {/* Ruler */}
      <motion.rect x="580" y="150" width="34" height="190" rx="4" initial={false}
        animate={{ fill: grow ? '#FFD23F' : '#C9A66B' }} transition={{ duration: 0.4 }} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <path key={i} d={`M580 ${160 + i * 20}h${i % 2 ? 10 : 18}`} stroke="#5A3E10" strokeWidth="3" />
      ))}

      {/* Bed */}
      <rect x="70" y="250" width="40" height="110" rx="8" fill="#8A5A3B" />
      <rect x="530" y="290" width="30" height="70" rx="8" fill="#8A5A3B" />
      <rect x="90" y="285" width="460" height="45" rx="10" fill="#B07850" />
      <ellipse cx="160" cy="272" rx="58" ry="22" fill="#FFFFFF" />

      {/* Child */}
      <motion.g initial={false} animate={{ x: grow ? 22 : 0 }} transition={{ duration: 0.8 }}>
        <ellipse cx="518" cy="262" rx="14" ry="18" fill="#F6C9A8" />
      </motion.g>
      <motion.rect x="200" y="238" height="50" rx="25" fill="#5EC8FF" initial={false}
        animate={{ width: grow ? 342 : 320 }} transition={{ duration: 0.8 }} />
      <path d="M215 250h90" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
      <circle cx="170" cy="240" r="38" fill="#F6C9A8" />
      <path d="M135 220q30-40 70-10" fill="#4A2F00" />
      <path d="M150 244q8 6 16 0M176 244q8 6 16 0" stroke="#4A2F00" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M164 260q6 3 12 0" stroke="#4A2F00" strokeWidth="3" fill="none" strokeLinecap="round" />
      <motion.circle cx="170" cy="225" r="20" initial={false}
        animate={{ fill: '#FFD23F', opacity: memory ? (still ? 0.6 : [0.3, 0.8, 0.3]) : 0 }}
        transition={memory && !still ? { duration: 2, repeat: Infinity } : { duration: 0.3 }} />

      {/* Zzz */}
      {['Z', 'z', 'z'].map((z, i) => (
        <motion.text key={i} x={220 + i * 22} y={190 - i * 26} className="label"
          animate={still ? { opacity: 0.8 } : { opacity: [0, 1, 0], y: [0, -10, -20] }} transition={loop(3, i * 0.6)}>
          {z}
        </motion.text>
      ))}

      {memory && IDEAS.map((idea, i) => (
        <motion.text key={idea.text} className="label" textAnchor="middle"
          initial={{ x: idea.x, y: 170, opacity: 0 }}
          animate={still ? { x: idea.x, y: 170, opacity: 1 } : { x: [idea.x, 170], y: [170, 225], opacity: [0, 1, 0] }}
          transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, ease: 'easeIn', delay: i * 0.8 }}>
          {idea.text}
        </motion.text>
      ))}
      {grow && (
        <motion.path d="M597 330V180M585 194l12-14 12 14" stroke="#E8223A" strokeWidth="5" fill="none"
          strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: still ? 0 : 1 }} />
      )}

      {hours && <Label text="每天睡 9–12 小時 9–12 hours a day" />}
      {memory && <Label text="記住學過的東西 Saving what you learned" />}
      {grow && <Label text="深層睡眠：長大 Deep sleep helps you grow" />}
    </svg>
  )
}

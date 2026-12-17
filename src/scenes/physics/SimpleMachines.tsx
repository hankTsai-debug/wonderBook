import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from './Label.tsx'

// Three cards. `lever` rocks a seesaw on its fulcrum, `pulley` raises a flag as a child pulls the
// rope down, and `ramp` slides a box up a gentle slope. With reduced motion the seesaw is level,
// the flag is at the top and the box is at the top of the ramp.

const CARDS: Record<string, number> = { lever: 20, pulley: 225, ramp: 430 }
// The ramp runs from (450, 330) up to (600, 200).
const along = (t: number) => ({ x: 450 + 150 * t, y: 330 - 130 * t })
const LOW = along(0.15)
const HIGH = along(0.85)
const LABELS: Record<string, string> = {
  lever: '槓桿 A lever',
  pulley: '滑輪 A pulley',
  ramp: '斜坡 A ramp',
}

function Kid({ x, y, shirt }: { x: number; y: number; shirt: string }) {
  return (
    <g>
      <rect x={x - 10} y={y - 30} width={20} height={30} rx={8} fill={shirt} />
      <circle cx={x} cy={y - 40} r={11} fill="#F2C9A0" />
    </g>
  )
}

export default function SimpleMachines({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const lever = focus === 'lever'
  const pulley = focus === 'pulley'
  const ramp = focus === 'ramp'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="蹺蹺板、有滑輪的旗桿和斜坡 A seesaw, a flagpole with a pulley, and a ramp">
      <rect width="640" height="420" fill="#FCEFD6" />
      {Object.entries(CARDS).map(([key, x]) => (
        <motion.rect key={key} x={x} y={30} width={190} height={330} rx={22} fill="#DDF1FF"
          stroke="#E8A33A" animate={{ strokeWidth: focus === key ? 6 : 0 }} transition={{ duration: still ? 0 : 0.5 }} />
      ))}
      {[20, 225, 430].map((x) => (
        <path key={x} d={`M${x} 330h190v8a22 22 0 0 1-22 22H${x + 22}a22 22 0 0 1-22-22z`} fill="#8CCB6A" />
      ))}

      {/* Card 1: a seesaw is a lever resting on a fulcrum. */}
      <motion.g style={{ transformOrigin: '50% 92%' }}
        animate={lever && !still ? { rotate: [-10, 10, -10] } : { rotate: 0 }}
        transition={lever && !still ? { duration: 4, repeat: Infinity, ease: 'easeInOut' } : { duration: still ? 0 : 0.5 }}>
        <Kid x={52} y={282} shirt="#E0463A" />
        <Kid x={178} y={282} shirt="#2F6FD6" />
        <rect x={35} y={282} width={160} height={10} rx={5} fill="#A86F37" />
      </motion.g>
      <motion.path d="M115 288l26 42h-52z" fill="#6B7785" animate={{ fill: lever ? '#E8A33A' : '#6B7785' }} transition={{ duration: still ? 0 : 0.5 }} />

      {/* Card 2: pulling the rope down over the pulley raises the flag. */}
      <rect x={316} y={70} width={8} height={260} fill="#9AA3AD" />
      <motion.g animate={pulley && !still ? { rotate: 360 } : { rotate: 0 }}
        transition={pulley && !still ? { duration: 2, ease: 'linear' } : { duration: 0 }}>
        <circle cx={320} cy={64} r={13} fill="#F4F1EA" stroke="#6B7785" strokeWidth="4" />
        <path d="M312 64h16M320 56v16" stroke="#6B7785" strokeWidth="3" />
      </motion.g>
      <line x1={307} y1={64} x2={307} y2={276} stroke="#8A5A33" strokeWidth="3" />
      <line x1={333} y1={64} x2={333} y2={300} stroke="#8A5A33" strokeWidth="3" />
      <motion.g initial={false} animate={{ y: pulley ? 0 : 170 }}
        transition={pulley && !still ? { duration: 2, ease: 'easeInOut' } : { duration: still ? 0 : 0.5 }}>
        <rect x={333} y={78} width={60} height={40} fill="#E0463A" />
        <circle cx={363} cy={98} r={10} fill="#FFFFFF" />
      </motion.g>
      <Kid x={287} y={330} shirt="#5BC06B" />
      <rect x={292} y={270} width={18} height={8} rx={4} fill="#F2C9A0" />
      {pulley && (
        <path d="M262 214v36m-8-10l8 12l8-12" fill="none" stroke="#9A5B00" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      )}

      {/* Card 3: a box slides up a gentle ramp. */}
      <path d="M450 330L600 330L600 200z" fill="#C98A4B" />
      <motion.g initial={false}
        animate={ramp && !still ? { x: [LOW.x, HIGH.x, HIGH.x], y: [LOW.y, HIGH.y, HIGH.y] } : ramp ? { x: HIGH.x, y: HIGH.y } : { x: LOW.x, y: LOW.y }}
        transition={ramp && !still ? { duration: 3.6, times: [0, 0.75, 1], repeat: Infinity, ease: 'easeInOut' } : { duration: still ? 0 : 0.5 }}>
        <g transform="rotate(-41)">
          <rect x={-18} y={-34} width={36} height={34} rx={4} fill="#E8A33A" stroke="#9A5B00" strokeWidth="3" />
        </g>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}

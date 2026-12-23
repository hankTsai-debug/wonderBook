import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Left: a child beside a height ruler. Middle: a long leg bone with a growth plate near each end.
// Right: a window and three friends. `plates` makes the plates glow and the bone grow longer,
// `hormone` turns the window to night, the child sleeps and a tiny gland under the brain sends
// sparkles down to the bone, and `pace` makes three friends grow, each at their own speed.

const SPARKS = [0, 1, 2, 3]
const FRIENDS = [
  { x: 470, h: 120, color: '#E8573F', speed: 2.2 },
  { x: 530, h: 96, color: '#5FBF5A', speed: 3.4 },
  { x: 590, h: 136, color: '#B07CD8', speed: 2.8 },
]

export default function Growing({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const plates = focus === 'plates'
  const hormone = focus === 'hormone'
  const pace = focus === 'pace'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  const plate = plates || hormone ? '#FFD23F' : '#CFEAF7'
  const grow = (dy: number) => (plates && !still ? { y: [0, dy, 0] } : { y: 0 })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="量身高的小朋友和腿骨裡的生長板 A child measuring height, and the growth plates in a leg bone">
      <rect width="640" height="420" fill={hormone ? '#1E2A5A' : '#2E4A6B'} />

      {/* the height ruler and the child */}
      <rect x="30" y="70" width="28" height="320" rx="4" fill="#FFE9A8" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <line key={k} x1="30" x2={k % 2 ? 42 : 50} y1={90 + k * 40} y2={90 + k * 40} stroke="#B07D00" strokeWidth="3" />)}
      <rect x="108" y="300" width="18" height="86" rx="8" fill="#3F5873" />
      <rect x="134" y="300" width="18" height="86" rx="8" fill="#3F5873" />
      <rect x="100" y="180" width="60" height="126" rx="22" fill="#4F8BD6" />
      <circle cx="130" cy="146" r="36" fill="#F2B8A0" />
      {hormone ? (
        <>
          <path d="M112 146 q6 6 12 0 M136 146 q6 6 12 0" stroke="#4a2f00" strokeWidth="3" fill="none" />
          <text x="170" y="120" className="label">Zzz</text>
        </>
      ) : (
        <>
          <circle cx="118" cy="144" r="4" fill="#4a2f00" />
          <circle cx="142" cy="144" r="4" fill="#4a2f00" />
        </>
      )}
      {hormone && (
        <>
          <ellipse cx="130" cy="124" rx="24" ry="12" fill="#F7A8BE" stroke="#D9668A" strokeWidth="2" />
          <motion.circle cx="130" cy="136" r="5" fill="#FFD23F" stroke="#FFFFFF" strokeWidth="2" initial={{ opacity: 1 }}
            animate={still ? { opacity: 1 } : { opacity: [1, 0.4, 1] }} transition={loop(1.2)} />
        </>
      )}
      {hormone && SPARKS.map((i) => (
        <motion.circle key={i} r="6" fill="#FFD23F" initial={{ cx: 130, cy: 136, opacity: 0 }} transition={loop(2.4, i * 0.6)}
          animate={still ? { cx: 300, cy: 118, opacity: 1 } : { cx: [130, 230, 300], cy: [136, 100, i % 2 ? 118 : 322], opacity: [0, 1, 0] }} />
      ))}

      {/* the long leg bone: a shaft, and an end with a growth plate at each side */}
      <motion.rect x="310" y="120" width="40" height="190" fill="#F4EBD8" stroke="#D8C7A4" strokeWidth="3" initial={{ scaleY: 1 }}
        style={{ originX: 0.5, originY: 0.5 }} animate={plates && !still ? { scaleY: [1, 1.12, 1] } : { scaleY: 1 }} transition={loop(3)} />
      <motion.g initial={{ y: 0 }} animate={grow(-12)} transition={loop(3)}>
        <ellipse cx="330" cy="90" rx="44" ry="28" fill="#F4EBD8" stroke="#D8C7A4" strokeWidth="3" />
        <rect x="306" y="110" width="48" height="12" rx="5" fill={plate} />
      </motion.g>
      <motion.g initial={{ y: 0 }} animate={grow(12)} transition={loop(3)}>
        <rect x="306" y="308" width="48" height="12" rx="5" fill={plate} />
        <ellipse cx="330" cy="342" rx="44" ry="28" fill="#F4EBD8" stroke="#D8C7A4" strokeWidth="3" />
      </motion.g>

      {/* the window: day, or night with the moon */}
      <rect x="440" y="40" width="170" height="130" rx="8" fill={hormone ? '#0E1638' : '#9ED8F5'} stroke="#FFFFFF" strokeWidth="6" />
      {hormone ? (
        <>
          <circle cx="560" cy="86" r="22" fill="#FFF4C2" />
          <circle cx="570" cy="80" r="20" fill="#0E1638" />
          {[[470, 70], [500, 120], [530, 60], [590, 140]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#FFFFFF" />)}
        </>
      ) : <circle cx="570" cy="80" r="20" fill="#FFC93C" />}

      {pace && FRIENDS.map((f) => (
        <motion.g key={f.x} initial={{ scaleY: 1 }} style={{ originX: 0.5, originY: 1 }} transition={loop(f.speed)}
          animate={still ? { scaleY: 1 } : { scaleY: [0.85, 1.05, 0.85] }}>
          <rect x={f.x - 16} y={390 - f.h + 30} width="32" height={f.h - 30} rx="12" fill={f.color} />
          <circle cx={f.x} cy={390 - f.h + 14} r="16" fill="#F2B8A0" />
        </motion.g>
      ))}

      {plates && (
        <>
          <text x="370" y="226" className="label">生長板 Growth plates</text>
          <path d="M392 208 L356 118 M392 240 L356 312" stroke="#FFFFFF" strokeWidth="3" />
        </>
      )}
      {hormone && <text x="380" y="226" className="label">生長激素 Growth hormone</text>}
      {pace && <text x="370" y="226" className="label">各有各的速度 Own speed</text>}
    </svg>
  )
}

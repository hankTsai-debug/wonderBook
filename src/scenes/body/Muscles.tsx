import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// An arm lifting a ball. `pull` bends and straightens the elbow while the biceps and the triceps
// take turns to tighten, `tendon` lights up the cords that tie the muscles to the bones, and `kinds`
// shows the three kinds of muscle: arm, stomach and heart.

const LIFT = 2.4

export default function Muscles({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const pull = focus === 'pull'
  const tendon = focus === 'tendon'
  const kinds = focus === 'kinds'
  const lift = still ? { duration: 0 } : { duration: LIFT, repeat: Infinity, ease: 'easeInOut' as const }
  const bend = still ? { rotate: -70 } : { rotate: [0, -95, -95, 0, 0] }
  const times = [0, 0.35, 0.55, 0.9, 1]
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一隻手臂舉起一顆球 An arm lifting a ball">
      <rect width="640" height="420" fill="#2E4A7A" />
      <motion.g initial={false} animate={{ x: kinds ? -60 : 0, scale: kinds ? 0.8 : 1 }} transition={{ duration: 0.5 }}>
        {/* the shoulder and the upper arm */}
        <circle cx="150" cy="250" r="46" fill="#F6C9A8" />
        <rect x="150" y="224" width="200" height="52" rx="26" fill="#F6C9A8" />
        <rect x="160" y="245" width="180" height="10" rx="5" fill="#FFF7E8" />
        {/* the triceps under the bone: it tightens when the arm straightens */}
        <motion.ellipse cx="250" cy="266" rx="70" fill="#D9534F" initial={{ ry: 16 }}
          animate={still ? { ry: 10 } : { ry: [16, 9, 9, 16, 16] }}
          transition={{ ...lift, times }} opacity={pull ? 1 : 0.7} />
        {/* the biceps on top: it bulges when the arm bends */}
        <motion.ellipse cx="250" cy="232" rx="68" fill="#E8323A" initial={{ ry: 10 }}
          animate={still ? { ry: 22 } : { ry: [10, 26, 26, 10, 10] }}
          transition={{ ...lift, times }} stroke={pull ? '#FFD23F' : 'none'} strokeWidth="4" />
        {/* the tendons: white cords from the muscle ends to the bones */}
        <motion.g initial={false} animate={{ opacity: tendon ? 1 : 0.6 }} stroke={tendon ? '#FFD23F' : '#FFFFFF'}
          strokeWidth={tendon ? 6 : 3} strokeLinecap="round">
          <path d="M182 232L160 246" />
          <path d="M318 232L346 246" />
        </motion.g>
        {/* the forearm and the ball turn round the elbow */}
        <g transform="translate(346 250)">
          <motion.g initial={{ rotate: 0 }} animate={bend} transition={{ ...lift, times }} style={{ originX: 0, originY: 0.5 }}>
            <rect x="0" y="-22" width="170" height="44" rx="22" fill="#F6C9A8" />
            <rect x="8" y="-5" width="150" height="10" rx="5" fill="#FFF7E8" />
            <circle cx="186" cy="0" r="30" fill="#FFB04A" stroke="#C96A00" strokeWidth="4" />
            <path d="M160 0h52M186 -26v52" stroke="#C96A00" strokeWidth="3" />
          </motion.g>
        </g>
        <circle cx="346" cy="250" r="14" fill="#F2B99A" />
      </motion.g>
      {pull && (
        <>
          <text x="200" y="170" textAnchor="middle" className="label">二頭肌 Biceps</text>
          <text x="250" y="330" textAnchor="middle" className="label">三頭肌 Triceps</text>
        </>
      )}
      {tendon && <text x="200" y="170" textAnchor="middle" className="label">肌腱 Tendons</text>}
      {kinds && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <rect x="440" y="80" width="170" height="300" rx="24" fill="#FFFFFF" opacity="0.15" />
          <g transform="translate(525 160)">
            <path d="M-22 -16C-6 -22 26 -18 28 4C30 24 4 30 -16 24C-28 20 -14 8 -24 -2C-28 -8 -28 -13 -22 -16Z"
              fill="#F49AA8" stroke="#C2185B" strokeWidth="3" />
          </g>
          <text x="525" y="222" textAnchor="middle" className="label">平滑肌 Smooth</text>
          <g transform="translate(525 280)">
            <motion.path d="M0 26C-48 -4 -34 -48 0 -24C34 -48 48 -4 0 26Z" fill="#E8223A" stroke="#FFFFFF" strokeWidth="3"
              animate={still ? { scale: 1 } : { scale: [1, 1.15, 1] }}
              transition={still ? { duration: 0 } : { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }} />
          </g>
          <text x="525" y="345" textAnchor="middle" className="label">心肌 Cardiac</text>
          <text x="190" y="370" textAnchor="middle" className="label">骨骼肌 Skeletal</text>
        </motion.g>
      )}
    </svg>
  )
}

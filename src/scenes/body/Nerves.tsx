import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A child seen from the front, with the brain in the head, the spinal cord down the back and yellow
// nerves out to an arm and a leg. `messages` sends signals up to the brain and back down, `reflex`
// sends a "hot!" signal from the hand only to the spinal cord and back, so the arm jerks away from a
// hot cup, and `knee` taps below the knee so the lower leg kicks.
// Each moving part has an unfilled circle centred on its joint, so its box centre is the pivot.

const NERVE = '#FFD23F'

export default function Nerves({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const messages = focus === 'messages'
  const reflex = focus === 'reflex'
  const knee = focus === 'knee'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  const pivot = { originX: 0.5, originY: 0.5 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="全身的神經和脊髓 Nerves and the spinal cord all through the body">
      <rect width="640" height="420" fill="#2E4A6B" />

      {/* head and brain */}
      <circle cx="250" cy="78" r="50" fill="#F2B8A0" />
      <ellipse cx="250" cy="66" rx="34" ry="24" fill={messages ? '#FF8FB1' : '#F7A8BE'} stroke="#D9668A" strokeWidth="3" />
      {/* body, the spinal cord, and the left arm and leg */}
      <rect x="200" y="132" width="100" height="140" rx="30" fill="#4F8BD6" />
      <line x1="250" y1="90" x2="250" y2="262" stroke={NERVE} strokeWidth={reflex ? 11 : 8} strokeLinecap="round" />
      <path d="M204 150 L150 230" stroke="#F2B8A0" strokeWidth="22" strokeLinecap="round" />
      <path d="M228 272 L222 396" stroke="#F2B8A0" strokeWidth="24" strokeLinecap="round" />

      {/* right arm: pivots at the shoulder (296,150) */}
      <motion.g style={pivot} initial={{ rotate: 0 }} transition={loop(2.4)}
        animate={reflex ? (still ? { rotate: -35 } : { rotate: [0, 0, -35, -35, 0] }) : { rotate: 0 }}>
        <circle cx="296" cy="150" r="130" fill="none" />
        <path d="M296 150 L380 205" stroke="#F2B8A0" strokeWidth="22" strokeLinecap="round" />
        <circle cx="392" cy="212" r="16" fill="#F2B8A0" />
        <path d="M296 150 L390 210" stroke={NERVE} strokeWidth="4" fill="none" />
      </motion.g>
      <path d="M250 160 L296 150" stroke={NERVE} strokeWidth="4" />

      {/* right leg: thigh fixed, lower leg pivots at the knee (278,330) */}
      <path d="M272 268 L278 330" stroke="#F2B8A0" strokeWidth="24" strokeLinecap="round" />
      <motion.g style={pivot} initial={{ rotate: 0 }} transition={loop(1.6)}
        animate={knee ? (still ? { rotate: -40 } : { rotate: [0, 0, -40, 0, 0] }) : { rotate: 0 }}>
        <circle cx="278" cy="330" r="80" fill="none" />
        <path d="M278 330 L278 396" stroke="#F2B8A0" strokeWidth="24" strokeLinecap="round" />
        <path d="M278 330 L278 392" stroke={NERVE} strokeWidth="4" />
      </motion.g>
      <path d="M250 250 L272 268 L278 330" stroke={NERVE} strokeWidth="4" fill="none" />
      <circle cx="278" cy="330" r={knee ? 15 : 13} fill="#F2B8A0" stroke={knee ? '#FFFFFF' : 'none'} strokeWidth="3" />

      {messages && [0, 1].map((i) => (
        <motion.circle key={i} r="9" fill={i ? '#7FE0FF' : '#FFFFFF'} transition={loop(3, i * 1.5)}
          initial={{ cx: 390, cy: 210 }}
          animate={still ? { cx: 296, cy: 150 } : i
            ? { cx: [250, 250, 296, 390], cy: [70, 160, 150, 210] }
            : { cx: [390, 296, 250, 250], cy: [210, 150, 160, 70] }} />
      ))}
      {reflex && (
        <>
          <rect x="420" y="214" width="56" height="54" rx="8" fill="#E8573F" />
          <path d="M476 228 C496 228 496 254 476 254" stroke="#E8573F" strokeWidth="8" fill="none" />
          {[434, 448, 462].map((x, i) => (
            <motion.path key={x} d={`M${x} 204 C${x - 8} 192 ${x + 8} 184 ${x} 170`} stroke="#FFFFFF" strokeWidth="4" fill="none"
              initial={{ opacity: 1 }} animate={still ? { opacity: 1 } : { opacity: [0.2, 1, 0.2] }} transition={loop(1.4, i * 0.3)} />
          ))}
          <motion.circle r="9" fill="#FF5A36" stroke="#FFFFFF" strokeWidth="2" initial={{ cx: 390, cy: 210 }} transition={loop(2.4)}
            animate={still ? { cx: 250, cy: 160 } : { cx: [390, 296, 250, 296, 390], cy: [210, 150, 160, 150, 210] }} />
          <text x="420" y="300" className="label">好燙！ Hot!</text>
          <text x="16" y="124" className="label">脊髓 Spinal cord</text>
          <path d="M120 134 L244 190" stroke="#FFFFFF" strokeWidth="3" />
        </>
      )}
      {knee && (
        <motion.g initial={{ rotate: 0 }} style={{ originX: 1, originY: 0.5 }} transition={loop(1.6)}
          animate={still ? { rotate: 0 } : { rotate: [0, 25, 0, 0, 0] }}>
          <rect x="300" y="336" width="80" height="8" rx="4" fill="#9AA5B1" />
          <rect x="300" y="326" width="22" height="28" rx="6" fill="#E8573F" />
        </motion.g>
      )}

      {messages && <text x="330" y="70" className="label">大腦 Brain</text>}
      {messages && <text x="380" y="130" className="label">神經 Nerves</text>}
      {knee && <text x="400" y="360" className="label">膝蓋 Knee</text>}
    </svg>
  )
}

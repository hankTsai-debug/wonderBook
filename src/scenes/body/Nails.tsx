import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Left: a fingertip cut open from the side: skin, the bone inside, and the nail on top with its root
// under the skin fold. Right: the same fingertip from above, with the pale half-moon.
// `plate` taps the hard nail with a pebble, `grow` sends new cells from the root and slides the nail
// forward, and `care` scrubs germs out from under the nail tip. The deeper fact (大 only, about nail polish)
// paints the nail pink, from the side and from above, with a bottle of polish beside it.

const CELLS = [0, 1, 2, 3]
const GERMS = [0, 1, 2, 3, 4]
const BUBBLES = [0, 1, 2, 3, 4, 5]

export default function Nails({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const plate = focus === 'plate'
  const grow = focus === 'grow'
  const care = focus === 'care' && !deeper
  const polish = deeper
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="切開的手指尖和指甲 A fingertip cut open to show the nail">
      <rect width="640" height="420" fill="#2E4A6B" />

      {/* side view: the finger, cut open */}
      <path d="M20 150 H330 C400 150 440 190 440 240 C440 290 400 330 330 330 H20z" fill="#F2B8A0" />
      <path d="M20 168 H325 C385 168 420 200 420 240 C420 280 385 312 325 312 H20z" fill="#F7C9B4" />
      {/* the fingertip bone */}
      <rect x="40" y="214" width="290" height="52" rx="26" fill="#F4EBD8" stroke="#D8C7A4" strokeWidth="3" />
      {/* the nail root under the skin fold, and the cuticle */}
      <rect x="150" y="150" width="56" height="20" rx="8" fill={grow ? '#FFD23F' : '#E9A9A0'} />
      <path d="M196 150 C206 140 218 138 226 144" stroke="#D98C78" strokeWidth="8" fill="none" strokeLinecap="round" />
      {/* the nail plate: layers of keratin; it slides forward while it grows */}
      <motion.g initial={{ x: 0 }} animate={grow && !still ? { x: [0, 18, 18, 0] } : { x: 0 }} transition={loop(4)}>
        <path d="M206 136 H340 C380 136 410 146 428 168 L414 174 C400 158 376 150 340 150 H206z"
          fill={polish ? '#E8457A' : plate ? '#FFE3E8' : '#F9D3D8'} stroke={plate ? '#FFFFFF' : polish ? '#B8285A' : '#E7AEB7'} strokeWidth={plate ? 4 : 2} />
        {[140, 144, 148].map((y) => <line key={y} x1="214" x2="340" y1={y} y2={y} stroke="#E7AEB7" strokeWidth="1.5" />)}
      </motion.g>
      {grow && CELLS.map((i) => (
        <motion.circle key={i} r="6" fill="#FFD23F" stroke="#B07D00" strokeWidth="2" initial={{ cx: 178, cy: 160, opacity: 1 }}
          animate={still ? { cx: 260, cy: 143 } : { cx: [178, 300], cy: [160, 143], opacity: [1, 0] }} transition={loop(2.4, i * 0.6)} />
      ))}
      {plate && (
        <motion.circle r="13" fill="#9AA5B1" initial={{ cx: 330, cy: 40 }}
          animate={still ? { cx: 330, cy: 110 } : { cy: [40, 120, 60, 120], cx: [330, 330, 360, 380] }} transition={loop(2.2)} />
      )}
      {care && GERMS.map((i) => (
        <motion.g key={i} initial={{ opacity: 1, x: 0 }} animate={still ? { opacity: 1 } : { opacity: [1, 1, 0, 0, 1], x: [0, 0, 30, 30, 0] }} transition={loop(3.2, i * 0.15)}>
          <circle cx={392 + (i % 3) * 10} cy={164 + (i % 2) * 7} r="5" fill="#6BBF3A" />
          <circle cx={392 + (i % 3) * 10 - 5} cy={164 + (i % 2) * 7 - 4} r="2" fill="#6BBF3A" />
        </motion.g>
      ))}
      {care && BUBBLES.map((i) => (
        <motion.circle key={i} r={5 + (i % 3) * 3} fill="#FFFFFF" fillOpacity="0.35" stroke="#FFFFFF" strokeWidth="2"
          initial={{ cx: 370 + i * 12, cy: 190, opacity: 0 }}
          animate={still ? { cy: 110, opacity: 1 } : { cy: [190, 70], opacity: [0, 1, 0] }} transition={loop(2.4, i * 0.35)} />
      ))}
      {care && (
        <motion.g initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -14, 0] }} transition={loop(0.8)}>
          <rect x="430" y="164" width="60" height="14" rx="6" fill="#4F8BD6" />
          {[434, 444, 454, 464].map((x) => <line key={x} x1={x} x2={x} y1="178" y2="190" stroke="#FFFFFF" strokeWidth="3" />)}
        </motion.g>
      )}

      {/* top view: the fingertip from above, with the half-moon */}
      <rect x="520" y="60" width="96" height="250" rx="48" fill="#F2B8A0" />
      <rect x="538" y="78" width="60" height="110" rx="28" fill={polish ? '#E8457A' : '#F9D3D8'} stroke={polish ? '#B8285A' : '#E7AEB7'} strokeWidth="2" />
      {!polish && <path d="M546 182 C552 156 584 156 590 182z" fill={grow ? '#FFFFFF' : '#FBEDEE'} />}
      {grow && (
        <motion.path d="M546 182 C552 156 584 156 590 182z" fill="none" stroke="#FFD23F" strokeWidth="4"
          initial={{ opacity: 1 }} animate={still ? { opacity: 1 } : { opacity: [1, 0.2, 1] }} transition={loop(1.6)} />
      )}

      {plate && (
        <>
          <text x="214" y="112" className="label">角蛋白 Keratin</text>
          <text x="60" y="380" className="label">指甲保護手指尖 Nails protect fingertips</text>
        </>
      )}
      {grow && (
        <>
          <text x="40" y="128" className="label">指甲根 Root</text>
          <path d="M120 134 L160 152" stroke="#FFFFFF" strokeWidth="3" />
          <text x="300" y="380" className="label">甲半月 Half-moon</text>
          <path d="M470 372 L548 184" stroke="#FFFFFF" strokeWidth="3" />
        </>
      )}
      {care && (
        <>
          <text x="350" y="112" className="label">病菌 Germs</text>
          <text x="40" y="380" className="label">用肥皂刷指甲縫 Scrub under nails</text>
        </>
      )}
      {polish && (
        <>
          {/* a small bottle of polish: pink glass and a black cap */}
          <rect x="452" y="40" width="22" height="34" rx="4" fill="#2A2A2A" />
          <rect x="440" y="72" width="46" height="56" rx="10" fill="#E8457A" stroke="#FFFFFF" strokeWidth="3" />
          <text x="60" y="380" className="label">指甲油 Nail polish</text>
        </>
      )}
      <text x="60" y="247" className="label dark">骨頭 Bone</text>
    </svg>
  )
}

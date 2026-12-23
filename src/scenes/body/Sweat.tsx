import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Left: a block of skin cut open, with a coiled sweat gland and its tube up to a tiny hole on top.
// Right: a child running under the sun. `glands` lights up the gland and sends sweat up the tube,
// `cool` turns drops on the skin into rising wisps while the skin turns cool blue, and `drink` hands
// the child a water bottle and pours sips into the mouth.

const DROPS = [0, 1, 2]
const WISPS = [0, 1, 2, 3]
const SIP = [0, 1, 2]

export default function Sweat({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const glands = focus === 'glands'
  const cool = focus === 'cool'
  const drink = focus === 'drink'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="流汗的小朋友和皮膚裡的汗腺 A sweaty child and the sweat glands in skin">
      <rect width="640" height="420" fill={cool ? '#2E5C7A' : '#7A3E1E'} />
      <circle cx="590" cy="50" r="28" fill="#FFC93C" />

      {/* the block of skin: outer layer, middle layer with the gland */}
      <rect x="30" y="150" width="300" height="34" fill={cool ? '#BFE3F7' : '#F7C9B4'} />
      <rect x="30" y="184" width="300" height="170" fill="#EFA98E" />
      <rect x="30" y="354" width="300" height="46" fill="#FFE4A8" />
      <path d="M180 150 V300" stroke={glands ? '#FFD23F' : '#D9785B'} strokeWidth="8" strokeLinecap="round" />
      <motion.path d="M180 300 c-30 0 -30 30 0 30 c30 0 30 -30 0 -30 c-22 4 -22 22 0 22" fill="none" initial={false}
        animate={{ stroke: glands ? '#FFD23F' : '#D9785B', strokeWidth: glands ? 10 : 7 }} transition={{ duration: 0.4 }} />
      <ellipse cx="180" cy="150" rx="7" ry="3" fill="#7A3E1E" />
      {glands && DROPS.map((i) => (
        <motion.circle key={i} r="6" fill="#8FD3FF" stroke="#FFFFFF" strokeWidth="2" initial={{ cx: 180, cy: 300, opacity: 1 }}
          animate={still ? { cx: 180, cy: 220 - i * 40 } : { cy: [300, 140], opacity: [1, 1, 0] }} transition={loop(2.4, i * 0.8)} />
      ))}
      {cool && WISPS.map((i) => (
        <motion.g key={i} initial={{ y: 0, opacity: 1 }} animate={still ? { y: -20, opacity: 0.8 } : { y: [0, -70], opacity: [1, 0] }} transition={loop(2.6, i * 0.6)}>
          <circle cx={70 + i * 70} cy="142" r="7" fill="#8FD3FF" />
          <path d={`M${70 + i * 70} 126 q8 -10 0 -20 q-8 -10 0 -20`} stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
        </motion.g>
      ))}

      {/* the child, running */}
      <circle cx="480" cy="140" r="40" fill="#F6C9A8" />
      <circle cx="466" cy="134" r="5" fill="#3B2A20" />
      <circle cx="494" cy="134" r="5" fill="#3B2A20" />
      <path d="M468 156 Q480 164 492 156" stroke="#3B2A20" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="440" y="182" width="80" height="110" rx="30" fill="#4F8BD6" />
      <path d="M455 290 L430 360 M505 290 L530 360" stroke="#F6C9A8" strokeWidth="18" strokeLinecap="round" />
      <path d="M445 200 L405 250 M515 200 L555 240" stroke="#F6C9A8" strokeWidth="16" strokeLinecap="round" />
      {!drink && [[456, 106], [508, 112]].map(([x, y], i) => (
        <motion.path key={i} d={`M${x} ${y} q-7 10 0 14 q7 -4 0 -14z`} fill="#8FD3FF" initial={{ y: 0, opacity: 1 }}
          animate={still ? { y: 6 } : { y: [0, 24], opacity: [1, 0] }} transition={loop(1.8, i * 0.6)} />
      ))}
      {drink && (
        <>
          <motion.g initial={{ rotate: 0 }} animate={still ? { rotate: -30 } : { rotate: [0, -35, -35, 0] }} style={{ transformBox: 'view-box', originX: '562px', originY: '230px' }} transition={loop(3.2)}>
            <rect x="548" y="170" width="30" height="64" rx="8" fill="#8FD3FF" stroke="#FFFFFF" strokeWidth="3" />
            <rect x="554" y="160" width="18" height="12" rx="3" fill="#FFFFFF" />
          </motion.g>
          {SIP.map((i) => (
            <motion.circle key={i} r="5" fill="#8FD3FF" initial={{ cx: 548, cy: 168, opacity: 0 }}
              animate={still ? { cx: 520 - i * 10, cy: 162 } : { cx: [548, 496], cy: [168, 160], opacity: [0, 1, 0] }} transition={loop(1.4, i * 0.45)} />
          ))}
          <text x="380" y="400" className="label">多喝水 Drink water</text>
        </>
      )}

      {glands && (
        <>
          <text x="190" y="386" className="label dark">汗腺 Sweat gland</text>
          <path d="M210 370 L190 332" stroke="#4a2f00" strokeWidth="3" />
          <text x="40" y="60" className="label">汗從小洞跑出來</text>
          <text x="40" y="88" className="label">Sweat comes out of tiny holes</text>
        </>
      )}
      {cool && (
        <>
          <text x="40" y="376" className="label dark">汗變乾，皮膚變涼</text>
          <text x="40" y="396" className="label dark">Drying sweat cools skin</text>
        </>
      )}
      <text x="40" y="240" className="label dark">皮膚 Skin</text>
    </svg>
  )
}

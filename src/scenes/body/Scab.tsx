import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A block of skin seen from the side, with one small, neat cut in the top. On the right, a tap and a plaster.
// `clot` sends yellow platelets into the cut, where sticky strings join them into a clot. `heal` puts a brown
// scab on top like a lid, bounces germs off it and grows new pink skin underneath. `care` rinses the cut with
// water and slides a plaster over it.

const PLATELETS = [0, 1, 2, 3, 4]
const GERMS = [0, 1, 2]
const DROPS = [0, 1, 2, 3]

export default function Scab({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const clot = focus === 'clot'
  const heal = focus === 'heal'
  const care = focus === 'care'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="皮膚上的小傷口和痂 A small cut and a scab on the skin">
      <rect width="640" height="420" fill="#2E4A6B" />
      {/* the skin block, with a small V-shaped cut in the middle of the top */}
      <path d="M30 180 H215 L240 230 L265 180 H450 V380 H30z" fill="#F3C4A2" />
      <path d="M30 210 H222 L240 246 L258 210 H450 V380 H30z" fill="#F5A9A2" />
      <path d="M30 330 C120 316 200 344 300 326 S420 320 450 332" stroke="#D7263D" strokeWidth="7" fill="none" />

      {/* new skin grows up from the bottom of the cut */}
      {heal && (
        <motion.path d="M225 214 L240 244 L255 214z" fill="#FFC9C9" initial={{ scale: 0.3 }} style={{ transformBox: 'view-box', originX: '240px', originY: '244px' }}
          animate={still ? { scale: 1 } : { scale: [0.3, 1, 1] }} transition={loop(3)} />
      )}

      {clot && PLATELETS.map((i) => (
        <motion.ellipse key={i} rx="7" ry="4" fill="#FFD23F" stroke="#B07D00" strokeWidth="2"
          initial={{ cx: 80 + i * 20, cy: 330 }} transition={loop(2.6, i * 0.4)}
          animate={still ? { cx: 232 + (i % 3) * 8, cy: 205 + (i % 2) * 10 } : { cx: [80 + i * 20, 232 + (i % 3) * 8], cy: [330, 205 + (i % 2) * 10] }} />
      ))}
      {clot && [0, 1, 2].map((k) => (
        <motion.line key={k} x1="222" x2="258" y1={196 + k * 9} y2={204 + k * 7} stroke="#FFFFFF" strokeWidth="2"
          initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={loop(2.6, 0.8)} />
      ))}

      {/* the scab: a dry, brown lid over the cut */}
      {(heal || care) && <path d="M208 182 C220 168 260 168 272 182 L262 190 H218z" fill="#8A4B2A" stroke="#5E3018" strokeWidth="3" />}
      {heal && GERMS.map((i) => (
        <motion.g key={i} initial={{ y: 0 }} transition={loop(2, i * 0.5)} animate={still ? { y: 0 } : { y: [-60, 0, -60] }}>
          <circle cx={222 + i * 18} cy={150} r="8" fill="#6BBF3A" stroke="#3E7F1C" strokeWidth="2" />
        </motion.g>
      ))}

      {/* the tap and the water; the plaster slides over the cut */}
      <path d="M400 20 V60 H252" stroke="#A9C1D6" strokeWidth="14" fill="none" strokeLinecap="round" />
      {care && DROPS.map((i) => (
        <motion.circle key={i} r="7" fill="#7FC8F8" initial={{ cx: 244, cy: 76 }}
          animate={still ? { cy: 150 } : { cy: [76, 176], opacity: [1, 0] }} transition={loop(1.2, i * 0.3)} />
      ))}
      <motion.g initial={{ x: 0, y: 0 }} animate={care ? { x: -300, y: 50 } : { x: 0, y: 0 }} transition={{ duration: still ? 0 : 1.5, delay: still ? 0 : 1.5 }}>
        <rect x="480" y="120" width="120" height="36" rx="16" fill="#F7D9A8" stroke="#D9A85E" strokeWidth="3" />
        <rect x="520" y="124" width="40" height="28" rx="6" fill="#FFF3DC" />
      </motion.g>

      {clot && (
        <>
          <text x="40" y="400" className="label">血小板 Platelets</text>
          <text x="280" y="150" className="label">血塊 Clot</text>
        </>
      )}
      {heal && (
        <>
          <text x="290" y="150" className="label">痂 Scab</text>
          <text x="40" y="400" className="label">新的皮膚在下面長 New skin grows underneath</text>
        </>
      )}
      {care && (
        <>
          <text x="280" y="110" className="label">清水沖 Rinse</text>
          <text x="40" y="400" className="label">告訴大人，貼 OK 繃 Tell a grown-up</text>
        </>
      )}
    </svg>
  )
}

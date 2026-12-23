import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Inside a blood vessel: white blood cells and a few germs, with a thermometer on the right.
// `white-cells` sends a white cell over to swallow a germ. `fever` warms the vessel and fills the
// thermometer to 38 °C while the white cells hurry. `vaccine` shows a B cell a picture of a germ, and the
// B cell sends out Y-shaped antibodies that stick to it.

const RED = [[90, 120], [250, 300], [420, 110], [360, 330], [150, 330]]
const ANTIBODIES = [0, 1, 2]

function WhiteCell({ x, y, r = 34 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#FFFFFF" stroke="#C9B8E8" strokeWidth="4" />
      <path d={`M${x - r / 2} ${y} c0 -${r / 2} ${r / 2} -${r / 2} ${r / 2} 0 s${r / 2} ${r / 2} ${r / 2} 0`} fill="#8E6CCF" />
      <circle cx={x - r / 3} cy={y - r / 2.4} r={r / 10} fill="#2E2050" />
      <circle cx={x + r / 3} cy={y - r / 2.4} r={r / 10} fill="#2E2050" />
    </g>
  )
}

function Germ({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <line key={k} x1={x} y1={y} x2={x + Math.cos(k * 1.05) * 22} y2={y + Math.sin(k * 1.05) * 22} stroke="#3E7F1C" strokeWidth="4" />
      ))}
      <circle cx={x} cy={y} r="15" fill="#6BBF3A" />
    </g>
  )
}

export default function Immune({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const white = focus === 'white-cells'
  const fever = focus === 'fever'
  const vaccine = focus === 'vaccine'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="白血球保衛隊和病菌 White blood cell fighters and germs">
      <rect width="640" height="420" fill="#2E4A6B" />
      {/* the blood vessel */}
      <motion.rect x="20" y="70" width="480" height="290" rx="40" initial={{ fill: '#F7B7B7' }}
        animate={{ fill: fever ? '#FF9A76' : '#F7B7B7' }} transition={{ duration: still ? 0 : 1 }} />
      {RED.map(([x, y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="26" ry="16" fill="#D7263D" stroke="#A81B2E" strokeWidth="3" />)}

      {/* a white cell chases a germ and swallows it */}
      <motion.g initial={{ scale: 1, opacity: 1 }} style={{ transformBox: 'view-box', originX: '330px', originY: '210px' }} transition={loop(3)}
        animate={white && !still ? { scale: [1, 1, 0.2, 0.2, 1], opacity: [1, 1, 0, 0, 1] } : { scale: 1, opacity: 1 }}>
        <Germ x={330} y={210} />
      </motion.g>
      <motion.g initial={{ x: 0 }} transition={loop(3)}
        animate={white && !still ? { x: [0, 150, 160, 160, 0] } : fever && !still ? { x: [0, 40, 0] } : { x: 0 }}>
        <WhiteCell x={160} y={210} r={white ? 44 : 34} />
      </motion.g>
      <Germ x={440} y={300} />

      {vaccine && (
        <g>
          <rect x="300" y="110" width="90" height="70" rx="10" fill="#FFFDF2" stroke="#FFD23F" strokeWidth="4" />
          <circle cx="345" cy="145" r="16" fill="none" stroke="#6BBF3A" strokeWidth="4" strokeDasharray="5 4" />
          <WhiteCell x={110} y={290} r={30} />
          {ANTIBODIES.map((i) => (
            <motion.path key={i} d="M0 12 V0 M0 0 L-8 -10 M0 0 L8 -10" stroke="#FFD23F" strokeWidth="5" fill="none" strokeLinecap="round"
              initial={{ x: 140, y: 280 }} transition={loop(2.6, i * 0.7)}
              animate={still ? { x: 420 + i * 12, y: 285 } : { x: [140, 420 + i * 12], y: [280, 285], opacity: [0, 1, 1] }} />
          ))}
        </g>
      )}

      {/* the thermometer */}
      <rect x="560" y="80" width="30" height="250" rx="15" fill="#FFFFFF" stroke="#C9D6E3" strokeWidth="4" />
      <circle cx="575" cy="345" r="28" fill="#E5484D" />
      <motion.rect x="566" width="18" rx="9" fill="#E5484D" initial={{ y: 260, height: 80 }}
        animate={fever ? { y: 120, height: 220 } : { y: 260, height: 80 }} transition={{ duration: still ? 0 : 1.5 }} />
      {fever && <text x="505" y="115" className="label">38°C</text>}

      {white && (
        <>
          <text x="40" y="50" className="label">白血球 White blood cell</text>
          <text x="300" y="400" className="label">病菌 Germ</text>
        </>
      )}
      {fever && <text x="40" y="50" className="label">發燒幫身體打病菌 A fever helps fight germs</text>}
      {vaccine && (
        <>
          <text x="40" y="50" className="label">疫苗先教身體認識病菌 A vaccine shows a germ</text>
          <text x="40" y="400" className="label">B 細胞做出抗體 B cells make antibodies</text>
        </>
      )}
    </svg>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from './Label.tsx'

// A metal plate and a wooden board on a table, both at room temperature. `flow` sends warm dots
// from two hands into both, `metal` makes the dots run much faster into the metal, and `ice` swaps
// the hands for two ice cubes: the one on the metal melts faster. With reduced motion the dots sit
// still and the ice cubes show how far they have melted.

const PLATES = [
  { key: 'metal', x: 70, fill: '#A9B3BE', fast: true },
  { key: 'wood', x: 350, fill: '#C98A4B', fast: false },
]
const TOP = 290
const LABELS: Record<string, string> = {
  flow: '熱從暖的流向冷的 Heat flows from warm to cool',
  metal: '金屬很快帶走熱 Metal takes heat fast',
  ice: '冰塊融化 Ice melts',
}

function Hand({ x }: { x: number }) {
  return (
    <g fill="#F2C9A0">
      <rect x={x - 26} y={150} width={52} height={90} rx={18} />
      {[-18, -6, 6, 18].map((dx) => <rect key={dx} x={x + dx - 5} y={226} width={10} height={TOP - 226} rx={5} />)}
      <rect x={x - 22} y={110} width={44} height={50} fill="#E8503A" rx={8} />
    </g>
  )
}

export default function Heat({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const ice = focus === 'ice'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="桌上的金屬盤和木板，兩隻手和兩塊冰塊 A metal plate and a wooden board on a table, two hands and two ice cubes">
      <rect width="640" height="420" fill="#FCEFD6" />
      <rect y={316} width="640" height="58" fill="#E3C79E" />
      {PLATES.map((p) => (
        <g key={p.key}>
          <motion.rect x={p.x - 6} y={TOP - 6} width={232} height={38} rx={10} fill="#FFD76A"
            animate={{ opacity: focus === 'metal' && p.fast ? 0.9 : 0 }} transition={{ duration: still ? 0 : 0.5 }} />
          <rect x={p.x} y={TOP} width={220} height={26} rx={6} fill={p.fill} />
          {p.fast
            ? <path d={`M${p.x + 16} ${TOP + 8}h60`} stroke="#E6EBF0" strokeWidth="4" strokeLinecap="round" />
            : <path d={`M${p.x + 16} ${TOP + 9}h80M${p.x + 120} ${TOP + 17}h70`} stroke="#A86F37" strokeWidth="3" strokeLinecap="round" />}
        </g>
      ))}

      {/* Two hands touch the plates; warm dots flow from the hand into the plate. */}
      <motion.g animate={{ opacity: ice ? 0 : 1 }} transition={{ duration: still ? 0 : 0.5 }}>
        {PLATES.map((p) => {
          const x = p.x + 110
          const on = focus === 'flow' || focus === 'metal'
          const fast = focus === 'metal' && p.fast
          const slow = focus === 'metal' && !p.fast
          return (
            <g key={p.key}>
              <Hand x={x} />
              {[-30, 30, 0].map((dx, i) => (
                <motion.circle key={dx} cx={x + dx * 1.6} r={7} fill="#FF8A2A"
                  initial={false}
                  animate={!on ? { cy: 260, opacity: 0 } : still ? { cy: 280, opacity: 1 } : { cy: [262, 300], opacity: [0, 1, 0] }}
                  transition={!on || still ? { duration: 0 } : { duration: fast ? 0.8 : slow ? 2.6 : 1.6, delay: i * (fast ? 0.25 : 0.6), repeat: Infinity, ease: 'linear' }} />
              ))}
            </g>
          )
        })}
      </motion.g>

      {/* Two ice cubes: the one on the metal melts faster. */}
      {ice && PLATES.map((p) => {
        const x = p.x + 110
        const left = p.fast ? 0.35 : 0.8
        return (
          <g key={p.key}>
            <motion.ellipse cx={x} cy={TOP + 1} ry={6} fill="#9AD8E8"
              initial={{ rx: still ? (p.fast ? 70 : 34) : 20 }} animate={{ rx: p.fast ? 70 : 34 }}
              transition={{ duration: still ? 0 : 5, ease: 'easeOut' }} />
            <motion.rect x={x - 34} y={TOP - 68} width={68} height={68} rx={10} fill="#E6F7FF" stroke="#9AD8E8" strokeWidth="4"
              style={{ transformOrigin: '50% 100%' }}
              initial={{ scale: still ? left : 1 }} animate={{ scale: left }}
              transition={{ duration: still ? 0 : 5, ease: 'easeOut' }} />
          </g>
        )
      })}

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}

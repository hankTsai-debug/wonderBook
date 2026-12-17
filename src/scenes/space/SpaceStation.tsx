import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// The International Space Station above the curve of Earth. `orbit` spins Earth fast underneath
// with speed lines, `crew` opens a round window with floating astronauts, and `panels` lights up
// the solar panels in the sunshine. Earth turns slowly unless the device asks for reduced motion.

const EARTH = { x: 320, y: 980, r: 700 }
const LAND = [[-40, 15], [10, 10], [70, 18], [130, 12], [190, 16], [250, 11], [310, 14]]
const PANELS = [150, 190, 410, 450]
const LABELS: Record<string, string> = {
  orbit: '繞地球飛 Flying around Earth',
  crew: '太空人 Astronauts',
  panels: '太陽能板 Solar panels',
}

export default function SpaceStation({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  const fast = focus === 'orbit'
  const lit = focus === 'panels'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="繞著地球飛的國際太空站 The International Space Station above Earth">
      <rect width="640" height="420" fill="#0B1233" />
      {[[40, 40], [600, 60], [90, 200], [560, 220], [250, 30], [470, 120]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.7} />
      ))}
      <motion.circle cx="70" cy="80" r="26" fill="#FFB020"
        animate={{ scale: lit ? 1.4 : 1 }} transition={{ duration: 0.8 }} />
      <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r + 14} fill="#7FC8FF" opacity="0.35" />
      {/* The clear circle makes the group's box centre on Earth, so it turns around Earth's middle. */}
      <motion.g key={fast ? 'fast' : 'slow'}
        animate={still ? { rotate: 0 } : { rotate: -360 }}
        transition={{ repeat: Infinity, ease: 'linear', duration: fast ? 8 : 90 }}>
        <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r + 40} fill="none" />
        <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r} fill="#2F7FD8" />
        {LAND.map(([deg, size]) => {
          const a = ((deg - 90) * Math.PI) / 180
          const x = EARTH.x + Math.cos(a) * (EARTH.r - 60)
          const y = EARTH.y + Math.sin(a) * (EARTH.r - 60)
          return <ellipse key={deg} cx={x} cy={y} rx={size * 4} ry={size * 2} fill="#4DB36A" />
        })}
      </motion.g>
      {fast && [0, 1, 2].map((i) => (
        <motion.line key={i} x1="560" y1={150 + i * 22} x2="620" y2={150 + i * 22}
          stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={still ? { opacity: 0.6 } : { opacity: [0, 0.8, 0], x: [0, -30, -60] }}
          transition={still ? { duration: 0 } : { duration: 0.8, repeat: Infinity, delay: i * 0.2 }} />
      ))}
      <motion.g animate={fast && !still ? { y: [0, -6, 0] } : { y: 0 }}
        transition={fast && !still ? { duration: 1.2, repeat: Infinity } : { duration: 0.4 }}>
        <rect x="140" y="166" width="360" height="10" rx="3" fill="#C9CED8" />
        {PANELS.map((x) => (
          <g key={x}>
            <motion.rect x={x} y="96" width="34" height="66" rx="2"
              animate={{ fill: lit ? '#F5C542' : '#2B4C8C' }} transition={{ duration: 0.6 }} />
            <motion.rect x={x} y="180" width="34" height="66" rx="2"
              animate={{ fill: lit ? '#F5C542' : '#2B4C8C' }} transition={{ duration: 0.6 }} />
            <line x1={x + 17} y1="96" x2={x + 17} y2="246" stroke="#8A93A8" strokeWidth="2" />
          </g>
        ))}
        <rect x="270" y="150" width="100" height="42" rx="14" fill="#E8EBF0" />
        <rect x="300" y="120" width="40" height="104" rx="12" fill="#D4D9E2" />
        <rect x="250" y="160" width="26" height="22" rx="6" fill="#F0F2F5" />
        {[290, 320, 350].map((x) => (
          <motion.circle key={x} cx={x} cy="171" r="5"
            animate={{ fill: focus === 'crew' ? '#FFE08A' : '#6C7A99' }} transition={{ duration: 0.5 }} />
        ))}
      </motion.g>
      {focus === 'crew' && (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
          <line x1="352" y1="160" x2="440" y2="110" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="510" cy="100" r="74" fill="#E8EBF0" />
          <circle cx="510" cy="100" r="64" fill="#1E2A55" />
          {[[480, 90], [530, 76], [520, 126]].map(([x, y], i) => (
            <motion.g key={i} animate={still ? { y: 0 } : { y: [0, -8, 0] }}
              transition={still ? { duration: 0 } : { duration: 2, repeat: Infinity, delay: i * 0.5 }}>
              <rect x={x - 9} y={y + 8} width="18" height="20" rx="6" fill="#4F8BFF" />
              <circle cx={x} cy={y} r="10" fill="#F2C9A0" />
            </motion.g>
          ))}
        </motion.g>
      )}
      {label && <text x="320" y="40" textAnchor="middle" className="label">{label}</text>}
    </svg>
  )
}

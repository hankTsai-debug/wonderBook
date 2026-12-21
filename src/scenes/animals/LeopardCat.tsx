import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A Taiwan leopard cat at the edge of a low hill forest and a farm. `look` rings the black-and-white
// spot behind its ear and the white lines between its eyes, `night` turns the sky to dusk and sends
// a mouse running, and `help` brings a car that slows down on the country road.

const SPOTS = [[-40, -6], [-20, 8], [0, -8], [20, 6], [-54, 10], [38, -4], [-28, -18], [10, 16]]
const STARS = [[60, 40], [150, 80], [520, 50], [600, 90], [330, 30]]

function Cat() {
  return (
    <g>
      <path d="M-70 0q-50 -10 -70 -50" stroke="#C9A066" strokeWidth="12" fill="none" strokeLinecap="round" />
      {[0, 1, 2].map((k) => <path key={k} d={`M${-96 - k * 14} ${-14 - k * 12}l6 -6`} stroke="#2A2118" strokeWidth="10" />)}
      <ellipse cx="-10" cy="0" rx="72" ry="30" fill="#C9A066" />
      {SPOTS.map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="7" ry="5" fill="#3B2A1A" />)}
      {[-56, -30, 26, 50].map((x) => <rect key={x} x={x - 7} y="18" width="14" height="44" rx="6" fill="#C9A066" />)}
      <circle cx="74" cy="-26" r="30" fill="#C9A066" />
      <path d="M54 -46l2 -30l20 22z" fill="#2A2118" />
      <path d="M84 -52l14 -26l8 30z" fill="#2A2118" />
      <circle cx="62" cy="-58" r="5" fill="#FFFFFF" />
      <circle cx="96" cy="-60" r="5" fill="#FFFFFF" />
      <path d="M80 -34v-22M90 -34v-22" stroke="#F4EEE0" strokeWidth="3" strokeLinecap="round" />
      <circle cx="74" cy="-30" r="5" fill="#3D5A1F" />
      <circle cx="96" cy="-30" r="5" fill="#3D5A1F" />
      <circle cx="74" cy="-30" r="2" fill="#111111" />
      <circle cx="96" cy="-30" r="2" fill="#111111" />
      <ellipse cx="88" cy="-16" rx="12" ry="8" fill="#EDE3CF" />
      <path d="M85 -19l3 3l3 -3z" fill="#A0524C" />
    </g>
  )
}

export default function LeopardCat({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = focus === 'look' ? '耳後白斑 White ear spots' : focus === 'night' ? '黃昏 Dusk' : focus === 'help' ? '開慢一點 Slow down' : null
  const dusk = focus === 'night'
  const help = focus === 'help'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="淺山森林和農田邊的石虎 A leopard cat by a hill forest and a farm">
      <motion.rect width="640" height="420" initial={false} animate={{ fill: dusk ? '#4A3F78' : '#BFE3F2' }} transition={{ duration: 0.8 }} />
      <motion.circle cx="560" cy="70" r="26" initial={false} animate={{ fill: dusk ? '#FFF2B0' : '#FFD23F', opacity: dusk ? 1 : 0.9 }} />
      {dusk && STARS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill="#FFFFFF" />)}
      <path d="M0 200q120-90 240-30q110-70 230-10q100-40 170 10v230H0z" fill="#5D9E52" />
      {[60, 150, 250, 360].map((x, i) => (
        <g key={x}>
          <rect x={x - 5} y={170 - (i % 2) * 20} width="10" height="40" fill="#6B4A2E" />
          <circle cx={x} cy={160 - (i % 2) * 20} r="26" fill="#3F7F3A" />
        </g>
      ))}
      <rect y="230" width="640" height="190" fill="#8DBA5A" />
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M400 ${246 + k * 12}h240`} stroke="#6FA048" strokeWidth="4" />)}
      <rect y="350" width="640" height="56" fill="#55565C" />
      <path d="M0 378h640" stroke="#F2E6A0" strokeWidth="4" strokeDasharray="30 22" />
      <g opacity={help ? 1 : 0.35}>
        <rect x="560" y="276" width="6" height="74" fill="#8A8A8A" />
        <path d="M563 236l30 30l-30 30l-30-30z" fill="#F2C230" stroke="#1C1C1E" strokeWidth="3" />
        <text x="563" y="274" textAnchor="middle" fontSize="20" fontWeight="700" fill="#1C1C1E">慢</text>
      </g>
      <motion.g initial={{ x: -220, y: 0 }}
        animate={help ? { x: still ? 120 : [-140, 60, 120, 120], y: 0 } : { x: -220, y: 0 }}
        transition={help && !still ? { duration: 4, times: [0, 0.5, 0.75, 1], repeat: Infinity } : { duration: 0.5 }}>
        <rect x="0" y="334" width="110" height="36" rx="10" fill="#E2574C" />
        <path d="M20 334l14-22h44l14 22z" fill="#E2574C" />
        <path d="M30 332l9-14h16v14zM60 332v-14h14l9 14z" fill="#CFE8F5" />
        <circle cx="26" cy="372" r="12" fill="#222222" />
        <circle cx="86" cy="372" r="12" fill="#222222" />
        <circle cx="108" cy="348" r="5" fill="#FFF2B0" />
      </motion.g>
      <motion.g initial={false} animate={{ x: 300, y: help ? 300 : 250 }} transition={{ duration: 0.6 }}>
        <Cat />
      </motion.g>
      {focus === 'look' && (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: still ? 0 : 0.5 }}>
          <circle cx="379" cy="190" r="34" fill="none" stroke="#FFD23F" strokeWidth="4" strokeDasharray="8 8" />
          <circle cx="390" cy="222" r="20" fill="none" stroke="#FFD23F" strokeWidth="4" strokeDasharray="6 6" />
        </motion.g>
      )}
      {dusk && (
        <motion.g initial={{ x: 560 }} animate={still ? { x: 470 } : { x: [600, 440] }}
          transition={still ? { duration: 0 } : { duration: 2.2, repeat: Infinity, ease: 'linear' }}>
          <ellipse cx="0" cy="300" rx="14" ry="8" fill="#8C8C8C" />
          <circle cx="-12" cy="296" r="5" fill="#8C8C8C" />
          <path d="M14 300q16 4 24 -4" stroke="#8C8C8C" strokeWidth="2" fill="none" />
        </motion.g>
      )}
      {label && <text x="300" y="44" textAnchor="middle" className={dusk ? 'label' : 'label dark'}>{label}</text>}
    </svg>
  )
}

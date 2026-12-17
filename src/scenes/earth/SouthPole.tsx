import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Antarctica cut open: brown land under a thick white ice cap, with the pole marker on top and
// penguins at the coast. `ice-cap` lights the ice and shows how thick it is, `cold` drops a
// thermometer, lets snow fall and lights a small research station, and `bear-penguin` opens a card
// with the north (polar bear) beside the south (penguin), far apart.

const FLAKES = [[180, 60], [250, 40], [330, 70], [420, 50], [480, 80]]
const PENGUINS = [[96, 0], [118, 4], [540, 2]]

function Penguin({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="10" ry="16" fill="#20242E" />
      <ellipse cx="0" cy="3" rx="6.5" ry="11" fill="#FFFFFF" />
      <circle cx="0" cy="-15" r="7" fill="#20242E" />
      <circle cx="-2.5" cy="-16" r="1.6" fill="#FFFFFF" />
      <path d="M2 -14l7 2l-7 2z" fill="#F6B13D" />
      <path d="M-5 16h4M1 16h4" stroke="#F6B13D" strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

function Bear({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0" rx="34" ry="17" fill="#FBFBF5" stroke="#C9C2A8" strokeWidth="2" />
      <circle cx="34" cy="-8" r="12" fill="#FBFBF5" stroke="#C9C2A8" strokeWidth="2" />
      <circle cx="29" cy="-18" r="4" fill="#FBFBF5" stroke="#C9C2A8" strokeWidth="2" />
      <circle cx="39" cy="-10" r="2" fill="#33291F" />
      <circle cx="45" cy="-5" r="2.5" fill="#33291F" />
      {[-24, -9, 8, 22].map((lx) => <rect key={lx} x={lx - 4} y="10" width="9" height="9" rx="3" fill="#FBFBF5" stroke="#C9C2A8" strokeWidth="2" />)}
    </g>
  )
}

export default function SouthPole({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const ice = focus === 'ice-cap'
  const cold = focus === 'cold'
  const meet = focus === 'bear-penguin'
  const ease = { duration: still ? 0 : 0.6 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="切開的南極洲：厚冰下面的陸地，還有企鵝和北極熊 Antarctica cut open: land under thick ice, with penguins and a polar bear">
      <rect width="640" height="420" fill="#BFE6F2" />
      {/* The sea on both sides. */}
      <rect y="250" width="640" height="170" fill="#1B4F7A" />
      {/* The land: brown rock under the ice. */}
      <path d="M70 262L120 250H520L570 262L540 340H100z" fill="#8A6A4A" />
      <path d="M100 340H540L520 380H120z" fill="#6D4C2F" />
      {/* The thick ice cap on the land. */}
      <motion.path d="M80 258C120 160 220 118 320 112C420 118 520 160 560 258z" initial={false}
        animate={{ fill: ice ? '#FFFFFF' : '#EEF7FB', stroke: ice ? '#FFD76A' : '#9FC3D8', strokeWidth: ice ? 6 : 2 }}
        transition={ease} />
      <path d="M150 220C200 170 260 150 320 146C380 150 440 170 490 220" stroke="#D5ECF7" strokeWidth="5" fill="none" />
      {/* The pole marker on top of the ice. */}
      <rect x="317" y="62" width="6" height="52" fill="#E8503A" />
      <rect x="317" y="70" width="6" height="8" fill="#FFFFFF" />
      <rect x="317" y="88" width="6" height="8" fill="#FFFFFF" />
      <circle cx="320" cy="60" r="7" fill="#FFD76A" />
      {/* Penguins live at the coast, not at the pole. */}
      {PENGUINS.map(([x, dy]) => <Penguin key={x} x={x} y={238 + dy} />)}
      {ice && (
        <g>
          {/* How thick the ice is, next to the land below it. */}
          <path d="M320 118V244" stroke="#2E7DBA" strokeWidth="4" strokeDasharray="8 6" />
          <path d="M310 130l10-12l10 12M310 232l10 12l10-12" stroke="#2E7DBA" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={336} y={196} className="label dark">冰 2,700 m Ice</text>
          <text x={320} y={306} textAnchor="middle" className="label">陸地 Land</text>
        </g>
      )}
      {cold && (
        <g>
          {/* A small research station on the ice. */}
          <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={ease}>
            <rect x="388" y="138" width="54" height="26" rx="4" fill="#E8503A" stroke="#6D4C2F" strokeWidth="2" />
            <rect x="396" y="144" width="10" height="8" fill="#FFE08A" />
            <rect x="414" y="144" width="10" height="8" fill="#FFE08A" />
            <path d="M436 138V118M430 122h12" stroke="#6D4C2F" strokeWidth="3" />
          </motion.g>
          {FLAKES.map(([x, y], i) => (
            <motion.circle key={x} cx={x} r="5" fill="#FFFFFF" stroke="#9FC3D8" strokeWidth="1.5"
              initial={{ cy: y, opacity: 1 }}
              animate={still ? { cy: y + 30 } : { cy: [y, y + 70], opacity: [0, 1, 0] }}
              transition={still ? { duration: 0 } : { duration: 3, delay: i * 0.5, repeat: Infinity, ease: 'linear' }} />
          ))}
          <text x={320} y={36} textAnchor="middle" className="label dark">最冷的大洲 −89.2 °C The coldest continent</text>
        </g>
      )}
      {/* A thermometer: the red drops very low when we talk about the cold. */}
      {!meet && (
        <g>
          <rect x="590" y="70" width="22" height="150" rx="11" fill="#FFFFFF" stroke="#6D4C2F" strokeWidth="3" />
          <circle cx="601" cy="226" r="18" fill="#E8503A" stroke="#6D4C2F" strokeWidth="3" />
          <motion.rect x="595" width="12" fill="#E8503A" initial={false}
            animate={{ y: cold ? 206 : 130, height: cold ? 16 : 92 }} transition={{ duration: still ? 0 : 1.2 }} />
        </g>
      )}
      {/* North and south side by side: they are at opposite ends of the Earth. */}
      {meet && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={ease}>
          <rect x="40" y="56" width="560" height="300" rx="16" fill="#FFFFFF" stroke="#6D4C2F" strokeWidth="3" />
          <rect x="56" y="72" width="256" height="268" rx="12" fill="#DCEFF8" />
          <rect x="328" y="72" width="256" height="268" rx="12" fill="#DCEFF8" />
          <text x={184} y={106} textAnchor="middle" className="label dark">北極 Arctic</text>
          <text x={456} y={106} textAnchor="middle" className="label dark">南極洲 Antarctica</text>
          {/* Arctic: sea ice on dark water and a polar bear. */}
          <rect x="56" y="270" width="256" height="70" fill="#1B4F7A" />
          <path d="M76 270L92 256H276L292 270L280 282H88z" fill="#FFFFFF" stroke="#9FC3D8" strokeWidth="2" />
          <motion.g animate={still ? { x: 0 } : { x: [0, 10, 0] }}
            transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
            <Bear x={170} y={237} />
          </motion.g>
          {/* Antarctica: the coast, with penguins by the sea. */}
          <rect x="328" y="270" width="256" height="70" fill="#1B4F7A" />
          <path d="M328 270V180C390 176 470 200 520 270z" fill="#FFFFFF" stroke="#9FC3D8" strokeWidth="2" />
          {[[452, 244], [480, 252], [500, 240]].map(([x, y], i) => (
            <motion.g key={x} animate={still ? { y: 0 } : { y: [0, -6, 0] }}
              transition={still ? { duration: 0 } : { duration: 1.6, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}>
              <Penguin x={x} y={y} s={1.3} />
            </motion.g>
          ))}
          <text x={320} y={400} textAnchor="middle" className="label">牠們不會碰面 They never meet</text>
        </motion.g>
      )}
    </svg>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// The Earth with one quarter cut away to show its layers. `crust` makes the thin outer layer glow,
// `mantle` brightens the mantle and turns a slow arrow in it, like rock that flows very slowly, and
// `core` makes the hot core glow. A line joins each label to its layer.

const C = { x: 270, y: 220 }
const R = 180
// Everything but the top-right quarter: the outside of the globe.
const SURFACE = `M${C.x} ${C.y}L${C.x} ${C.y - R}A${R} ${R} 0 1 0 ${C.x + R} ${C.y}z`
const STARS = [[40, 50], [600, 40], [560, 380], [70, 360], [610, 200], [30, 210]]

export default function InsideEarth({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const crust = focus === 'crust'
  const mantle = focus === 'mantle'
  const core = focus === 'core'
  const ease = { duration: still ? 0 : 0.6 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="切開的地球：地殼、地函和地核 The Earth cut open: crust, mantle and core">
      <rect width="640" height="420" fill="#14213D" />
      {STARS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" fill="#FFFFFF" opacity="0.7" />)}
      {/* The layers, seen in the cut. */}
      <motion.circle cx={C.x} cy={C.y} r={R - 6} initial={false}
        animate={{ fill: mantle ? '#F08A3E' : '#D9693A' }} transition={ease} />
      <circle cx={C.x} cy={C.y} r={100} fill="#F6B13D" />
      <motion.circle cx={C.x} cy={C.y} r={52} fill="#FFE08A" initial={false}
        animate={{ scale: core ? 1.12 : 1 }} transition={ease} />
      {core && (
        <motion.circle cx={C.x} cy={C.y} r={100} fill="#FFF3A8" initial={{ opacity: 0.25 }}
          animate={still ? { opacity: 0.35 } : { opacity: [0.15, 0.45, 0.15] }}
          transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} />
      )}
      {mantle && (
        <motion.g animate={still ? { rotate: 0 } : { rotate: 360 }}
          transition={still ? { duration: 0 } : { duration: 10, repeat: Infinity, ease: 'linear' }}>
          {/* The clear circle centres the group box, so it turns in place. */}
          <circle cx="370" cy="128" r="34" fill="none" />
          <path d="M370 100a28 28 0 1 1 -28 28" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M332 118l10 10l10 -10" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </motion.g>
      )}
      {/* The crust: a thin rocky skin. */}
      <motion.circle cx={C.x} cy={C.y} r={R - 3} fill="none" initial={false}
        animate={{ stroke: crust ? '#FFD76A' : '#8A5C3E', strokeWidth: crust ? 10 : 6 }} transition={ease} />
      {/* The outside of the globe, over three quarters. */}
      <path d={SURFACE} fill="#2E7DBA" />
      <path d="M150 120c30-20 70-10 80 20s-20 50-50 50s-50-40-30-70zM120 260c40-10 80 20 70 60s-50 30-70 10s-20-60 0-70zM260 300c30 0 60 20 50 50s-60 20-70-10s0-40 20-40z" fill="#7DB34F" />
      {/* Labels with a line to their layer. */}
      {crust && (
        <g>
          <path d="M396 94L466 74" stroke="#FFFFFF" strokeWidth="3" />
          <text x={470} y={80} className="label">地殼 Crust</text>
        </g>
      )}
      {mantle && (
        <g>
          <path d="M410 170L466 170" stroke="#FFFFFF" strokeWidth="3" />
          <text x={470} y={177} className="label">地函 Mantle</text>
        </g>
      )}
      {core && (
        <g>
          <path d="M300 200L466 250" stroke="#FFFFFF" strokeWidth="3" />
          <text x={470} y={257} className="label">地核 Core</text>
        </g>
      )}
    </svg>
  )
}

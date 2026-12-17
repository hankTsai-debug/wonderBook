import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// The water cycle: the Sun warms the sea, vapor rises (`evaporation`), the cloud fills with drops
// and grows (`condensation`), and rain falls on the hills and runs back to the sea (`precipitation`).

const VAPOR = [80, 140, 200]
const DROPS = [[400, 110], [430, 96], [458, 116], [484, 100], [512, 114], [446, 132], [490, 132]]
const RAIN = [392, 420, 448, 476, 504, 532]

export default function WaterCycle({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const loop = (duration: number, delay = 0) =>
    still ? { duration: 0 } : { duration, delay, repeat: Infinity, ease: 'easeIn' as const }
  const up = focus === 'evaporation'
  const cloud = focus === 'condensation'
  const rain = focus === 'precipitation'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="水的循環：蒸發、凝結和下雨 The water cycle: evaporation, condensation and rain">
      <rect width="640" height="420" fill="#2F6DB5" />
      {/* Far hills, then near hills, then the sea. */}
      <path d="M240 330c60-70 120-110 200-150c60 30 120 70 200 90v150H240z" fill="#2E6B3A" />
      <path d="M300 420c40-60 120-110 180-130c60 20 120 50 160 70v60z" fill="#3D7A2E" />
      <path d="M0 300c40-10 80 10 120 0s80-10 120 0s60 6 80 10v110H0z" fill="#1A5E9A" />
      <path d="M0 318c40-8 80 8 120 0s80-8 120 0" stroke="#8FD0F5" strokeWidth="4" fill="none" opacity={0.6} />
      {/* A river runs from the hills back to the sea. */}
      <motion.path d="M470 300c-30 30-90 20-130 40s-60 20-90 10" stroke="#8FD0F5" strokeLinecap="round" fill="none"
        animate={{ strokeWidth: rain ? 10 : 5, opacity: rain ? 1 : 0.6 }} transition={{ duration: 0.6 }} />
      <motion.circle cx={80} cy={70} r={36} fill="#FFB020"
        animate={{ scale: up ? 1.2 : 1 }} transition={{ type: 'spring', stiffness: 160, damping: 12 }} />
      {/* Vapor rises from the sea. */}
      {up && VAPOR.map((x, i) => (
        <motion.path key={x} d={`M${x} 290c-10-14 10-26 0-40s10-26 0-40`} stroke="#FFFFFF" strokeWidth="5"
          strokeLinecap="round" fill="none"
          initial={{ opacity: 0, y: 0 }}
          animate={still ? { opacity: 0.8, y: -20 } : { opacity: [0, 0.9, 0], y: [0, -50, -100] }}
          transition={loop(2.4, i * 0.6)} />
      ))}
      {up && <text x={150} y={380} textAnchor="middle" className="label">蒸發 Evaporation</text>}
      {/* The cloud. */}
      <motion.g
        animate={{ scale: cloud ? 1.25 : 1 }} transition={{ type: 'spring', stiffness: 120, damping: 12 }}>
        <ellipse cx="456" cy="126" rx="96" ry="30" fill={rain ? '#9AA6BC' : '#F4F7FB'} />
        <circle cx="414" cy="108" r="34" fill={rain ? '#9AA6BC' : '#F4F7FB'} />
        <circle cx="466" cy="92" r="44" fill={rain ? '#AEB8CB' : '#FFFFFF'} />
        <circle cx="512" cy="112" r="30" fill={rain ? '#9AA6BC' : '#F4F7FB'} />
        {cloud && DROPS.map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r={6} fill="#3FA0FF"
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            transition={still ? { duration: 0 } : { delay: i * 0.12, type: 'spring', stiffness: 220, damping: 10 }} />
        ))}
      </motion.g>
      {cloud && <text x={328} y={104} textAnchor="end" className="label">凝結 Condensation</text>}
      {/* Rain falls on the hills. */}
      {rain && RAIN.map((x, i) => (
        <motion.line key={x} x1={x} x2={x - 8} y1={160} y2={184} stroke="#CFE3F7" strokeWidth="4" strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={still ? { opacity: 1, y: 40 } : { opacity: [0, 1, 1, 0], y: [0, 40, 80, 110] }}
          transition={still ? { duration: 0 } : { duration: 1.2, delay: i * 0.18, repeat: Infinity, ease: 'linear' }} />
      ))}
      {rain && <text x={372} y={230} textAnchor="end" className="label">降雨 Rain</text>}
    </svg>
  )
}

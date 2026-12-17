import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A view across the red ground of Mars, with a huge volcano behind and a rover in front.
// `dust` blows red dust through the sky, `volcano` raises Olympus Mons, and `rover` drives the
// rover forward with its camera flashing.

const DUST = [[80, 150, 60], [260, 110, 80], [430, 170, 70], [600, 130, 60], [180, 220, 50]]
const LABELS: Record<string, string> = {
  dust: '紅色的灰塵 Red dust',
  volcano: '奧林帕斯山 Olympus Mons',
  rover: '探測車 Rover',
}

export default function Mars({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="火星上的火山和探測車 A volcano and a rover on Mars">
      <motion.rect width="640" height="420" animate={{ fill: focus === 'dust' ? '#E39A73' : '#F2C3A0' }} transition={{ duration: 1 }} />
      <circle cx="90" cy="70" r="9" fill="#D9C3B0" />
      <circle cx="150" cy="44" r="5" fill="#D9C3B0" />
      <motion.g animate={{ y: focus === 'volcano' ? -50 : 0 }} transition={{ type: 'spring', stiffness: 50, damping: 12 }}>
        <motion.path d="M250 360C330 220 380 170 450 166C520 170 570 220 650 360Z"
          animate={{ fill: focus === 'volcano' ? '#C4552D' : '#A94A2A' }} transition={{ duration: 0.8 }} />
        <ellipse cx="450" cy="170" rx="34" ry="7" fill="#7A3018" />
      </motion.g>
      <path d="M0 300C80 270 160 290 240 280S420 300 520 290S600 280 640 290V420H0Z" fill="#B9542F" />
      <path d="M0 360C120 340 220 370 340 355S540 345 640 362V420H0Z" fill="#8E3B22" />
      <ellipse cx="520" cy="385" rx="26" ry="8" fill="#6E2C18" />
      <ellipse cx="90" cy="395" rx="18" ry="6" fill="#6E2C18" />
      <motion.g animate={{ x: focus === 'rover' ? 140 : 0 }} transition={{ type: 'spring', stiffness: 40, damping: 14 }}>
        <rect x="70" y="300" width="110" height="34" rx="6" fill="#E8E4DC" />
        <rect x="62" y="294" width="126" height="10" rx="3" fill="#3A3F52" />
        <rect x="150" y="250" width="8" height="46" fill="#CFCAC0" />
        <rect x="140" y="240" width="30" height="18" rx="4" fill="#E8E4DC" />
        <motion.circle cx="164" cy="249" r="5"
          animate={focus === 'rover' && !still ? { fill: ['#2B3A67', '#FFF6A0', '#2B3A67'] } : { fill: '#2B3A67' }}
          transition={focus === 'rover' && !still ? { duration: 1.2, repeat: Infinity } : { duration: 0 }} />
        {[84, 125, 166].map((x) => (
          <g key={x}>
            <circle cx={x} cy="344" r="15" fill="#33291F" />
            <circle cx={x} cy="344" r="6" fill="#8C8577" />
          </g>
        ))}
      </motion.g>
      {focus === 'dust' && DUST.map(([x, y, w], i) => (
        <motion.ellipse key={i} cx={x} cy={y} rx={w} ry={w / 4} fill="#C96B43"
          initial={{ opacity: 0 }}
          animate={still ? { opacity: 0.6 } : { opacity: 0.6, x: [0, 40, 0] }}
          transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }} />
      ))}
      {label && <text x="320" y="40" textAnchor="middle" className="label dark">{label}</text>}
    </svg>
  )
}
